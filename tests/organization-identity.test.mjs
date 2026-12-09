import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildOrganizationIdentity, officialProfiles} from '../src/lib/organization-identity.mjs';
const origin = 'https://ukmfriset.or.id';
const build = (settings = {}) => buildOrganizationIdentity(origin, settings)['@graph'];
test('website identity points to one stable organization identity', () => {
  const [website, org] = build();
  assert.equal(website.publisher['@id'], org['@id']);
  assert.equal(org['@id'], origin + '/#organization');
  assert.equal(website.url, origin + '/');
  assert.equal(website.name, org.name);
});
test('sameAs is restricted to six organization profile links', () => {
  const [,org] = build({instagram:'https://instagram.com/bemfisibutm'});
  assert.deepEqual(org.sameAs, [...officialProfiles]);
  assert.equal(new Set(org.sameAs).size, 6);
  assert.ok(org.sameAs.every(x => new URL(x).pathname.toLowerCase().includes('ukmfriset')));
});
test('address is sourced from public settings and unknown details are omitted', () => {
  const [,org] = build({address:'  Verified public address  ',email:'halo@ukmfriset.or.id'});
  assert.equal(org.address,'Verified public address');
  assert.equal(org.email,'halo@ukmfriset.or.id');
  const [,empty] = build({address:'  '});
  for(const key of ['address','numberOfEmployees','foundingDate']) assert.ok(!(key in empty));
});
test('root layout replaces old identity nodes with one graph', () => {
  const layout=readFileSync(new URL('../src/app/layout.tsx',import.meta.url),'utf8');
  assert.equal((layout.match(/<JsonLd\b/g)||[]).length,1);
  assert.ok(layout.includes('buildOrganizationIdentity(siteUrl, settings)'));
});
