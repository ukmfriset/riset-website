import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = (file) => readFileSync(new URL('../src/'+file,import.meta.url),'utf8');
test('decorative header glows fade fully before the clipped bottom edge',()=>{
 for(const name of ['KaryaClient','BeritaClient','PrestasiClient','TentangKamiClient','KaryaDetailClient','NewsDetailClient']){
  const source=read(`components/${name}.tsx`);
  const wrapper=source.match(/<div aria-hidden="true" style=\{\{ position: "absolute", inset: 0, pointerEvents: "none", maskImage: "([^"]+)", WebkitMaskImage: "([^"]+)"/);
  assert.ok(wrapper,name);
  assert.equal(wrapper[1],wrapper[2],name);
  assert.match(wrapper[1],/transparent 90%, transparent 100%\)$/);
  assert.ok(source.indexOf('maskImage:')<source.indexOf('filter: "blur(') || source.indexOf('maskImage:')<source.indexOf("filter: 'blur("),name);
 }
});
