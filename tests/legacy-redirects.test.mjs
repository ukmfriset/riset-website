import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const rules = JSON.parse(read('src/data/legacy-redirects.json'));
test('legacy rules are explicit permanent redirects without duplicate sources', () => {
  assert.equal(rules.length, 60);
  assert.equal(new Set(rules.map(r => r.source)).size, rules.length);
  for (const r of rules) {
    assert.match(r.source, /^\/(?:\d{4}\/\d{2}\/\d{2}\/)?[a-z0-9-]+$/);
    assert.match(r.destination, /^\/karya\/(artikel|essay)\/[a-z0-9-]+$/);
    assert.equal(r.permanent, true);
  }
});
test('36 distinct targets and no redirect chains within registry or held works', () => {
  const sources = new Set(rules.map(r => r.source));
  assert.equal(new Set(rules.map(r => r.destination)).size, 36);
  for (const r of rules) {
    assert.ok(!sources.has(r.destination));
    assert.ok(!r.destination.includes('kemerdekaan-perempuan-untuk-mencapai'));
    assert.ok(!r.destination.includes('kerap-menjadi-perbincangan-publik-sosok-ning'));
  }
});
test('Next configuration uses the registry and retains security headers', () => {
  const config = read('next.config.ts');
  assert.match(config, /import legacyRedirects from/);
  assert.match(config, /async redirects\(\)\s*\{\s*return legacyRedirects;/);
  assert.match(config, /Content-Security-Policy-Report-Only/);
  assert.match(config, /Strict-Transport-Security/);
});
