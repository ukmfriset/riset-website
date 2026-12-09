import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const pkg = JSON.parse(read('package.json'));
const lock = JSON.parse(read('package-lock.json')).packages[''];
test('Node target is synchronized across package manifest, lock and nvmrc', () => {
  assert.equal(pkg.engines.node, '26.x');
  assert.equal(lock.engines.node, pkg.engines.node);
  assert.equal(read('.nvmrc').trim(), '26');
});
test('direct dependencies match npm lock root', () => {
  assert.deepEqual(pkg.dependencies, lock.dependencies);
  assert.deepEqual(pkg.devDependencies, lock.devDependencies);
});
test('Next and ESLint config, React and React DOM remain aligned', () => {
  assert.equal(pkg.dependencies.next, pkg.devDependencies['eslint-config-next']);
  assert.equal(pkg.dependencies.react, pkg.dependencies['react-dom']);
});
