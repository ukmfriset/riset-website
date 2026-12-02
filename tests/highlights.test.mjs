import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dateDay,jakartaDay,publicationDay,isRecent,normalizeHighlight,selectHighlights} from '../src/lib/highlight-utils.mjs';
const now=Date.parse('2026-11-28T05:00:00Z');
test('ISO and Indonesian legacy dates are validated strictly',()=>{
 assert.equal(dateDay('28 November 2026'),dateDay('2026-11-28'));
 for(const invalid of ['2026-02-30','31 April 2026','2026-13-01','unknown','1 X 2026',null])assert.equal(dateDay(invalid),null);
 assert.notEqual(dateDay('2024-02-29'),null);
});
test('Jakarta date boundary, seven and thirty day inclusivity',()=>{
 assert.equal(jakartaDay(Date.parse('2026-11-27T17:00:00Z')),dateDay('2026-11-28'));
 for(const [age,seven,thirty] of [[0,true,true],[7,true,true],[8,false,true],[30,false,true],[31,false,false],[-1,false,false]]){
  const day=jakartaDay(now)-age;assert.equal(isRecent(day,now,7),seven);assert.equal(isRecent(day,now,30),thirty);
 }
});
test('publication date takes precedence; edit date never counts',()=>{
 assert.equal(publicationDay({publishedAt:'2026-10-01',sortDate:'2026-11-28',date:'2026-11-28'}),dateDay('2026-10-01'));
 assert.equal(publicationDay({sortDate:'2026-11-20',date:'28 November 2026'}),dateDay('2026-11-20'));
 assert.equal(publicationDay({_updatedAt:'2026-11-28',_createdAt:'2026-11-28'}),null);
});
test('defaults, configurable limits and invalid settings',()=>{
 assert.deepEqual(normalizeHighlight(null),{enabled:true,announcementDays:30,badgeDays:7,limit:5,intervalSeconds:5});
 assert.deepEqual(normalizeHighlight({enabled:false,announcementDays:14,badgeDays:3,limit:7,intervalSeconds:10}),{enabled:false,announcementDays:14,badgeDays:3,limit:7,intervalSeconds:10});
 assert.equal(normalizeHighlight({limit:-1,intervalSeconds:'5'}).limit,5);
});
test('recent publications sorted and linked, invalid or future content excluded',()=>{
 const row=(kind,slug,date)=>({kind,slug,date,title:slug});
 const items=selectHighlights([row('news','old','2026-10-01'),row('news','today','2026-11-28'),row('puisi','poem','21 November 2026'),row('artikel','future','2026-11-29'),row('essay','bad/slug','2026-11-28'),row('prestasi','win','2026-11-28')],now,30);
 assert.deepEqual(items.map(x=>x.link),['/berita/today','/karya/puisi/poem']);
});
