import test from 'node:test';
import assert from 'node:assert/strict';
import {selectTeam,mergeChairpersons,normalizePeriod,DEPARTMENTS} from '../src/lib/leadership.mjs';
import {translate} from '../src/lib/i18n/dictionary.mjs';
import {readFileSync} from 'node:fs';
const member=(nama,periode,divisi='BPH',jabatan='Anggota',isCo=false)=>({nama,periode,divisi,jabatan,isCo,prodi:'Psikologi'});
const legacy={BPH:[member('Lama','2026')]};
test('empty CMS retains 2026 archive; future drafts do not change active roster',()=>{
 assert.deepEqual(selectTeam(legacy,[],'2026').BPH,legacy.BPH);
 assert.deepEqual(selectTeam(legacy,[member('Baru','2027')],'2026').BPH,legacy.BPH);
});
test('active 2027 displays only 2027 and preserves fixed department ordering',()=>{
 const result=selectTeam(legacy,[member('Lama','2026'),member('Baru','2027'),member('Nanti','2028')],'2027');
 assert.deepEqual(result.BPH.map(x=>x.nama),['Baru']);assert.deepEqual(Object.keys(result),DEPARTMENTS);
 assert.equal(selectTeam(legacy,[],'2027').BPH.length,0);
});
test('CMS roster replaces 2026 fallback and repeated renders do not mutate static data',()=>{
 const rows=[member('CMS','2026'),member(' cms ','2026')];
 for(let i=0;i<3;i++)assert.equal(selectTeam(legacy,rows,'2026').BPH.length,1);
 assert.equal(legacy.BPH.length,1);assert.equal(legacy.BPH[0].nama,'Lama');
});
test('leadership order, legacy missing period and invalid data',()=>{
 const rows=[member('Anggota','2027'),member('Wakil','2027','BPH','Wakil Ketua Umum'),member('Ketua','2027','BPH','Ketua Umum'),member('Staff','2027','PR'),member('CO','2027','PR','CO PR',true),member('Invalid','2027','OTHER')];
 const groups=selectTeam(legacy,rows,'2027');assert.deepEqual(groups.BPH.map(x=>x.nama),['Ketua','Wakil','Anggota']);assert.deepEqual(groups.PR.map(x=>x.nama),['CO','Staff']);
 assert.equal(selectTeam(legacy,[member('Legacy',undefined)],'2026').BPH[0].nama,'Legacy');assert.equal(normalizePeriod('invalid'),'2026');
});
test('chairpersons remain chronological and historical years cannot be overwritten',()=>{
 const chair=(tahun,nama)=>({tahun,nama,prodi:'Sosiologi'});
 const old=[chair('2009','A'),chair('2026','B')];
 const result=mergeChairpersons(old,[chair('2028','D'),chair('2027','C'),chair('2027','Duplicate'),chair('2026','Override'),chair('bad','Invalid')]);
 assert.deepEqual(result.map(x=>x.nama),['A','B','C','D']);assert.equal(old.length,2);
});
test('active year appears in all four translations',()=>{
 for(const lang of ['id','en','mad','jv'])for(const key of ['Pengurus {year} →','Yuk kenalan sama pengurus #SemangatBerkarya {year}. Siapa tahu, mereka bakal jadi partner diskusi, mentor, atau bahkan teman seperjuanganmu nanti.']){
  const text=translate(lang,key).replaceAll('{year}','2030');assert.ok(text.includes('2030'));assert.ok(!text.includes('2026'));
 }
});
test('period settings and published roster wiring',()=>{
 const home=readFileSync('src/app/page.tsx','utf8');assert.match(home,/activePeriod=\{settings.activePeriod\}/);assert.match(home,/periode,/);assert.match(home,/== \$period/);assert.match(home,/getTeamData\(settings.activePeriod\)/);
 assert.match(readFileSync('src/lib/settings.ts','utf8'),/normalizePeriod\(s\?\.activePeriod\)/);
 assert.match(readFileSync('src/sanity/client.ts','utf8'),/perspective: "published"/);
});
