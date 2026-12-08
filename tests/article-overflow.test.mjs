import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
const css = read('src/components/ui/ArticleLayout.module.css');
test('both publication detail pages use the shared constrained layout',()=>{
  for (const name of ['KaryaDetailClient','NewsDetailClient']) {
    const code = read(`src/components/${name}.tsx`);
    for (const cls of ['page','grid','article','sidebar','author']) assert.match(code,new RegExp(`detailStyles\\.${cls}\\b`));
    assert.doesNotMatch(code,/gridTemplateColumns: mobileView/);
  }
});
test('article columns can shrink on desktop and mobile, retaining the original padding',()=>{
  assert.match(css,/grid-template-columns:\s*minmax\(0, 1fr\) 320px/);
  assert.match(css,/@media \(max-width: 768px\)\s*\{\s*\.grid\s*\{\s*padding-inline: 16px;\s*grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(css,/padding: 0 24px/);
  assert.match(css,/\.article, \.sidebar, \.richText\s*\{\s*min-width: 0;\s*max-width: 100%;\s*overflow-wrap: anywhere;/);
});
test('rich text preserves its original language and constrains oversized media and scrollable blocks',()=>{
  assert.match(read('src/components/ui/ArticleContent.tsx'),/<div lang="id" className=\{styles.richText\}><PortableText/);
  assert.match(css,/\.richText img, \.richText video\s*\{\s*max-width: 100%;\s*height: auto;/);
  for (const tag of ['table','pre']) assert.match(css,new RegExp(`\\.richText ${tag}\\s*\\{[^}]*max-width: 100%;[^}]*overflow-x: auto;`));
});
