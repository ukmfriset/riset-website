import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('partner thumbnail handles missing and failed images and uses the shared recent links',()=>{const s=read('src/components/media-partner/PartnerThumbnail.tsx');assert.match(s,/image\?\.trim\(\)/);assert.match(s,/failedImage!==image/);assert.match(s,/onError=\{\(\)=>setFailedImage\(image\)\}/);assert.match(s,/recentLinks.has\(href\)/);assert.match(s,/placeholderCategory/);assert.match(s,/placeholderDate/);assert.match(s,/placeholderNew/);assert.match(read('src/components/media-partner/PartnerCards.tsx'),/<PartnerThumbnail/);});
test('placeholder follows the existing card gradient and compact height; all card thumbnails have the same compact height',()=>{const css=read('src/components/media-partner/Hub.module.css');assert.match(css,/\.poster\{position:relative;height:200px;flex-shrink:0/);assert.match(css,/linear-gradient\(to bottom,var\(--partner-accent-bg\) 55%,#fff 100%\)/);assert.match(css,/\.poster img\{object-fit:cover;object-position:center top\}/);});
test('local preview includes both no-image examples',()=>{const s=read('src/sanity/lib/partners.ts');assert.match(s,/demo-tanpa-poster/);assert.match(s,/demo-tanpa-foto/);});
