import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const route = readFileSync(new URL("../src/app/api/public/organization/route.ts",import.meta.url),"utf8");
test("shared organization API reuses public data and only exposes GET",()=>{assert.match(route,/getPrestasiData\(\)/);assert.match(route,/listContent\("work"\)/);assert.match(route,/getSettings\(\)/);assert.match(route,/export async function GET\(/);assert.doesNotMatch(route,/export async function (POST|PUT|PATCH|DELETE)|process\.env|token:/);});
