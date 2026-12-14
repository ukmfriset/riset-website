import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {articleTitleTier} from '../src/lib/article-title.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const css=read('src/components/ui/ArticleLayout.module.css');
test('adaptive title thresholds include boundaries, Unicode and whitespace',()=>{
 for(const [n,tier] of [[0,'short'],[40,'short'],[41,'medium'],[80,'medium'],[81,'long'],[120,'long'],[121,'extra-long'],[500,'extra-long']]) assert.equal(articleTitleTier('x'.repeat(n)),tier);
 assert.equal(articleTitleTier('😀'.repeat(40)),'short');
 assert.equal(articleTitleTier('  Rumah\n  Kita  '),'short');
});
test('all detail pages share one complete H1 with CSS-only responsive sizes',()=>{
 for(const name of ['NewsDetailClient','KaryaDetailClient','media-partner/PartnerDetail']){
  const s=read('src/components/'+name+'.tsx');assert.match(s,/<ArticleTitle title=\{(?:article|karya|row)\.title\}/);assert.match(s,/detailStyles\.hero\b/);assert.match(s,/detailStyles\.heroMedia\b/);
 }
 const title=read('src/components/ui/ArticleTitle.tsx');assert.match(title,/<h1 lang="id"[^>]*>\{title\}<\/h1>/);assert.doesNotMatch(css,/\.title[^{}]*\{[^}]*line-clamp/);
 for(const size of [64,52,44,36,48,40,34,30,32,28,25,22]) assert.match(css,new RegExp(`font-size: ${size}px`));
});
test('news, works and partner releases use one photo frame while events retain uncropped posters',()=>{
 for(const name of ['NewsDetailClient','KaryaDetailClient']) assert.match(read('src/components/'+name+'.tsx'),/className=\{detailStyles\.photoFrame\}/);
 const s=read('src/components/media-partner/PartnerDetailInteractions.tsx');assert.match(s,/events \? `\$\{styles\.detailImage\} \$\{styles\.detailPoster\}` : detailStyles\.photoFrame/);assert.match(css,/\.photoFrame img \{[^}]*height: 450px; object-fit: cover/);assert.match(css,/\.photoFrame img \{ height: 250px; \}/);assert.match(read('src/components/media-partner/Hub.module.css'),/\.detailPoster img\{max-height:850px;object-fit:contain\}/);
});
test('partner release breadcrumb omits repeated category while event retains category',()=>{
 const s=read('src/components/media-partner/PartnerDetail.tsx');assert.match(s,/\{events&&<><span aria-hidden="true">\/<\/span><span>\{t\(category\)\}<\/span><\/>\}/);
});
