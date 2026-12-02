import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseList,pageBounds,listUrl,xmlEscape,safeHttps} from '../src/lib/list-utils.mjs';
test('invalid query params',()=>{assert.deepEqual(parseList({page:'-1',category:'invalid',q:[' test ','other']}),{q:'test',page:1,category:'',size:9})});
test('query length and page limit',()=>{assert.equal(parseList({q:'a'.repeat(200),page:'999999'}).q.length,120);assert.equal(parseList({page:'999999'}).page,10000)});
test('pagination clamps',()=>{assert.deepEqual(pageBounds(99,10,9),{page:2,pages:2,start:9,end:18});assert.equal(pageBounds(3,0,9).page,1)});
test('URL encoding and defaults',()=>{assert.equal(listUrl('/karya','a & b',2,'essay'),'/karya?q=a+%26+b&category=essay&page=2');assert.equal(listUrl('/berita','',1),'/berita')});
test('escape RSS injection',()=>assert.equal(xmlEscape('<a>&"'), '&lt;a&gt;&amp;&quot;'));
test('reject dangerous URLs',()=>{assert.equal(safeHttps('javascript:alert(1)','safe'),'safe');assert.equal(safeHttps('https://a:b@example.com','safe'),'safe');assert.equal(safeHttps('https://example.com','safe'),'https://example.com/')});
test('homepage category links select the corresponding server filter on page one',()=>{
 for(const category of ['artikel','cerpen','essay','puisi']) {
  const url = new URL(listUrl('/karya','',1,category),'https://example.com');
  assert.equal(url.pathname,'/karya');
  assert.equal(url.search,`?category=${category}`);
  assert.deepEqual(parseList(Object.fromEntries(url.searchParams),6),{q:'',page:1,category,size:6});
 }
});
test('all works link clears search and category',()=>{
 assert.equal(listUrl('/karya','',1,''),'/karya');
 assert.deepEqual(parseList({},6),{q:'',page:1,category:'',size:6});
});
test('URL search length matches server search limit',()=>{
 const url = new URL(listUrl('/cari',' '+ 'x'.repeat(200)+' ',1),'https://example.com');
 assert.equal(url.searchParams.get('q').length,120);
});
