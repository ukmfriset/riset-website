import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {translate,normalizeLanguage,dictionary} from '../src/lib/i18n/dictionary.mjs';
test('default language is Indonesian and cookie accepts only supported locale',()=>{for(const input of [undefined,null,'fr','EN','<script>'])assert.equal(normalizeLanguage(input),'id');assert.equal(normalizeLanguage('en'),'en');});
test('English labels and Indonesian originals are provided',()=>{assert.equal(translate('en','Tentang Kami'),'About Us');assert.equal(translate('en','BARU'),'NEW');assert.equal(translate('id','BARU'),'BARU');assert.ok(Object.keys(dictionary).length>200);});
test('unrecognized content stays unchanged',()=>{const title='NASI BORAN KHAS LAMONGAN; KULINER TRADISIONAL YANG MENJADI IDENTITAS DAERAH';assert.equal(translate('en',title),title);assert.equal(translate('en','constructor'),'constructor');});
test('publication title and excerpt are rendered without translation',()=>{for(const file of ['src/components/ui/NewsCard.tsx','src/components/KaryaDetailClient.tsx','src/components/NewsDetailClient.tsx','src/components/layout/AnnouncementBar.tsx','src/app/cari/page.tsx']){const s=readFileSync(file,'utf8');assert.doesNotMatch(s,/\bt\((item|karya|article)\.(title|excerpt|content)\)/);}});
test('language dropdown does not navigate to new URL paths',()=>{const s=readFileSync('src/components/layout/LanguageSwitcher.tsx','utf8');assert.match(s,/<select/);assert.match(s,/value="id"/);assert.match(s,/value="en"/);assert.doesNotMatch(s,/href=/);});
