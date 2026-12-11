import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { orderedPublicationPage } from "../src/lib/publication-order.mjs";
const row = (documentId,date,extra={}) => ({documentId,date,kind:"artikel",slug:documentId,title:documentId,...extra});
test("publication ordering precedes pagination and handles mixed date formats",()=>{
 const rows=[row("old","2023-07-02"),row("new","11 Desember 2026"),row("middle","2025-04-18"),row("latest","12 Desember 2026")];
 assert.deepEqual(orderedPublicationPage(rows,0,2),["latest","new"]);
 assert.deepEqual(orderedPublicationPage(rows,2,4),["middle","old"]);
 assert.equal(rows[0].documentId,"old");
});
test("publication precedence, invalid dates, and stable ties",()=>{
 const rows=[row("z","invalid"),row("a","31 Februari 2026"),row("b","2026-01-01"),row("c","2026-01-01"),row("p","2020-01-01",{publishedAt:"2026-02-01",sortDate:"2025-01-01"}),row("s","2020-01-01",{sortDate:"2026-01-02"})];
 assert.deepEqual(orderedPublicationPage(rows,0,6),["p","s","b","c","a","z"]);
 assert.deepEqual(orderedPublicationPage([],0,6),[]);
});
test("content list uses metadata ordering before fetching selected full cards",()=>{
 const source=readFileSync(new URL("../src/sanity/lib/content.ts",import.meta.url),"utf8");
 assert.match(source,/orderedPublicationPage\(rows,bounds.start,bounds.end\)/);
 assert.match(source,/\*\[_id in \$ids\]/);
 assert.match(source,/ids.flatMap/);
});
