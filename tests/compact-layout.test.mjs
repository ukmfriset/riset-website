import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {achievementCategory} from '../src/lib/achievement-category.mjs';
test('achievement filters support old badges and explicit categories',()=>{
 assert.equal(achievementCategory({badge:'🌍 Internasional'}),'Internasional');
 assert.equal(achievementCategory({badge:'🏅 Nasional'}),'Nasional');
 assert.equal(achievementCategory({badge:'🎓 Kampus'}),'Regional');
 assert.equal(achievementCategory({category:'Regional',badge:'🏅 Nasional'}),'Regional');
 assert.equal(achievementCategory({}),'');
});
test('internal page header spacing is responsive and compact',()=>{
 for(const file of ['components/KaryaClient.tsx','components/BeritaClient.tsx','components/PrestasiClient.tsx','components/TentangKamiClient.tsx','components/KontakClient.tsx','app/media-partner/page.tsx']){
  const s=readFileSync(new URL('../src/'+file,import.meta.url),'utf8');
  assert.ok(s.includes('clamp(40px, 4vw, 64px) 20px 32px'));
 }
});
