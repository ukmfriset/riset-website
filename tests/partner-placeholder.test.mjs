import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('shared publication card handles missing and failed images and uses recent links',()=>{const s=read('src/components/ui/NewsCard.tsx');assert.match(s,/failedImage !== item.image/);assert.match(s,/setFailedImage\(item.image\)/);assert.match(s,/recentLinks.has\(item.link\)/);assert.match(s,/PlaceholderIcon/);assert.match(s,/t\("BARU"\)/);assert.match(read('src/components/media-partner/PartnerCards.tsx'),/<NewsCard.*variant="partner"/);});
test('placeholder follows the existing card gradient and compact height; all card thumbnails have the same compact height',()=>{const s=read('src/components/ui/NewsCard.tsx');assert.match(s,/height: '200px'/);assert.match(s,/linear-gradient\(to bottom, \$\{cardAccent.bg\} 55%, #ffffff 100%\)/);assert.match(s,/objectPosition: item.poster \? 'center top' : 'center'/);});
test('local preview includes both no-image examples',()=>{const s=read('src/sanity/lib/partners.ts');assert.match(s,/demo-tanpa-poster/);assert.match(s,/demo-tanpa-foto/);});
