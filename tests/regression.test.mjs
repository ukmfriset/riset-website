import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('homepage section order stays unchanged',()=>{
 const names = [...read('src/app/page.tsx').matchAll(/<(Hero|AboutSection|AchievementSection|KaryaSection|NewsSection|BenefitSection|TeamSection|CtaSection)\b/g)].map(m=>m[1]);
 assert.deepEqual(names,['Hero','AboutSection','AchievementSection','KaryaSection','NewsSection','BenefitSection','TeamSection','CtaSection']);
});
test('work and homepage news cards reuse shared implementation',()=>{
 assert.match(read('src/components/ui/KaryaCard.tsx'),/<NewsCard .*variant="work"/);
 assert.match(read('src/components/sections/NewsSection.tsx'),/variant="home"/);
});
test('homepage and other card accent offsets are preserved',()=>{
 assert.match(read('src/components/ui/NewsCard.tsx'),/getAccentColor\(index, variant === "home" \? 0 : 1\)/);
});
test('highlight is attached to header and mobile overlay uses matching offset',()=>{
 const nav=read('src/components/layout/Navbar.tsx');
 assert.match(nav,/height: headerHeight, width/);assert.match(nav,/top: headerHeight/);assert.match(nav,/<AnnouncementBar/);assert.equal([...nav.matchAll(/<NewDot\s*\/>/g)].length,6);assert.equal([...nav.matchAll(/hasPartner && <NewDot\s*\/>/g)].length,2);
});
test('hero change only overrides primary button text and shared card contains highlight',()=>{
 assert.match(read('src/components/sections/Hero.tsx'),/className="hero-cta hero-cta-primary" style=\{\{color:"#FFFFFF"\}\}/);
 assert.match(read('src/components/ui/NewsCard.tsx'),/recentLinks\.has\(item\.link\)/);
});
