import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('partner details reuse editorial layout and category gradient without changing publication metadata',()=>{const s=read('src/components/media-partner/PartnerDetail.tsx');assert.match(s,/ArticleLayout.module.css/);assert.match(s,/getAccentColorByString\(category\)/);assert.match(s,/detailStyles.grid/);assert.match(s,/canIndexPartner\(row\)/);assert.match(s,/sponsored nofollow noopener noreferrer/);assert.match(s,/row.preview/);});
test('detail image contains full posters, falls back on failure and retains sharing interactions',()=>{const s=read('src/components/media-partner/PartnerDetailInteractions.tsx');assert.match(s,/onError=\{\(\)=>setFailed\(image\)\}/);assert.match(s,/useArticleInteractions\(title/);assert.match(s,/copyLink/);const css=read('src/components/media-partner/Hub.module.css');assert.match(css,/\.detailImage img\{display:block;width:100%;height:auto;object-fit:contain\}/);assert.match(css,/\.detailSidebar\{position:sticky/);assert.match(css,/\.detailSidebar\{position:static\}/);});
