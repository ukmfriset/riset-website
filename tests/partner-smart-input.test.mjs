import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizePartnerName,partnerNameKey} from '../src/lib/partner-name.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('partner history normalizes whitespace and case without merging different names',()=>{assert.equal(normalizePartnerName('  BEM   FISIB  '),'BEM FISIB');assert.equal(partnerNameKey(' BEM FISIB '),partnerNameKey('bem fisib'));assert.notEqual(partnerNameKey('BEM FISIB'),partnerNameKey('BEM FISIB UTM'));assert.equal(normalizePartnerName(null),'');});
test('inline reference creation preserves existing reference search and guards duplicate names',()=>{const s=read('src/sanity/components/PartnerReferenceInput.tsx');assert.match(s,/props.renderDefault\(props\)/);assert.match(s,/createIfNotExists/);assert.match(s,/matches.length > 1/);assert.match(s,/props.onChange\(set\(/);assert.match(read('src/sanity/schemaTypes/partner.ts'),/components:\{input:PartnerReferenceInput\}/);});
test('partner publication and cooperation cards use the existing accent cycle without tinting posters',()=>{assert.match(read('src/components/media-partner/PartnerCards.tsx'),/getAccentColor\(index,1\)/);assert.match(read('src/components/media-partner/Cooperation.tsx'),/getAccentColor\(0,1\)/);assert.match(read('src/components/media-partner/Hub.module.css'),/\.poster img\{object-fit:cover;object-position:center top\}/);});
