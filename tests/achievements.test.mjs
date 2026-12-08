import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mergeAchievements,STATIC_ACHIEVEMENTS,achievementKey} from '../src/lib/achievements.mjs';
import {achievementCategory} from '../src/lib/achievement-category.mjs';
const row=(title,date,_createdAt='2027-01-01T00:00:00Z',_id=title)=>({title,name:'Anggota',badge:'🏅 Nasional',info:'UKM-F Riset FISIB UTM',date,_createdAt,_id});
test('all twelve legacy records survive empty CMS and retain original order',()=>{
 assert.equal(STATIC_ACHIEVEMENTS.length,12);assert.deepEqual(mergeAchievements(),STATIC_ACHIEVEMENTS);
});
test('new records precede archives and order by achievement date rather than creation date',()=>{
 const items=mergeAchievements([row('Old','2026-01-01','2028-01-01'),row('New','2027-01-01')]);
 assert.deepEqual(items.slice(0,2).map(x=>x.title),['New','Old']);assert.equal(items.length,14);
});
test('same date uses creation timestamp and id for deterministic ordering; undated CMS stays before archive',()=>{
 const items=mergeAchievements([row('B','2027-01-01','2027-02-01','b'),row('A','2027-01-01','2027-02-01','a'),row('C','2027-01-01','2027-03-01'),row('Undated',null)]);
 assert.deepEqual(items.slice(0,4).map(x=>x.title),['C','A','B','Undated']);
});
test('duplicates ignore casing and whitespace and retain newest CMS copy; archive remains immutable',()=>{
 const original=STATIC_ACHIEVEMENTS[0]; const duplicate={...original,title:original.title.toUpperCase(),name:' '+original.name+' ',date:'2027-01-01',_id:'cms'};
 assert.equal(achievementKey(original),achievementKey(duplicate));
 const items=mergeAchievements([duplicate,row('X','2026-01-01'),row(' x ','2027-01-01')]);
 assert.equal(items.length,13);assert.equal(items.filter(x=>achievementKey(x)===achievementKey(original)).length,1);assert.equal(items.find(x=>achievementKey(x)===achievementKey(original))._id,'cms');assert.equal(STATIC_ACHIEVEMENTS[0],original);
});
test('draft, release version and incomplete record are excluded',()=>{
 assert.equal(mergeAchievements([row('Draft',null,undefined,'drafts.a'),row('Version',null,undefined,'versions.a.b'),{title:'Missing'}]).length,12);
});
test('homepage and Hall of Fame use same source, limits and categories',()=>{
 const data=mergeAchievements(Array.from({length:15},(_,i)=>row('Award '+i,'2027-01-01')));
 assert.equal(data.slice(0,8).length,8);assert.equal(Math.ceil(data.length/9),3);assert.equal(data.filter(x=>achievementCategory(x)==='Internasional').length,3);
 for(const path of ['src/app/page.tsx','src/app/prestasi/page.tsx']) assert.match(readFileSync(path,'utf8'),/import \{getPrestasiData\} from "@\/sanity\/lib\/achievements"/);
 assert.match(readFileSync('src/components/sections/AchievementSection.tsx','utf8'),/slice\(0, 8\)/);
 assert.match(readFileSync('src/components/PrestasiClient.tsx','utf8'),/itemsPerPage = 9/);
 assert.match(readFileSync('src/sanity/lib/achievements.ts','utf8'),/return mergeAchievements\(\);/);
});
