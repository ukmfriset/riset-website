import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('partner filters retain GET field names and use custom disclosure buttons',()=>{const list=read('src/components/media-partner/PartnerList.tsx');const filter=read('src/components/media-partner/PartnerFilter.tsx');assert.doesNotMatch(list,/<select/);assert.match(list,/name="category"/);assert.match(list,/name="archive"/);assert.match(filter,/type="hidden" name=\{name\}/);assert.match(filter,/aria-expanded=\{open\}/);assert.match(filter,/pointerdown/);assert.match(filter,/Escape/);assert.match(filter,/type="button"/);});
test('partner mobile layout has scoped compact styles and dropdown panel',()=>{const css=read('src/components/media-partner/Hub.module.css');assert.match(css,/\.filterPanel\[hidden\]\{display:none\}/);assert.match(css,/@media\(max-width:560px\)\{\s*\.header\{padding:24px/);assert.match(css,/\.form \.submit\{grid-column:1\/-1\}/);});
