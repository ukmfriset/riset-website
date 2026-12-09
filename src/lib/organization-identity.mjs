// Only organization-owned profiles belong in sameAs, never partner links.
export const officialProfiles = Object.freeze([
  'https://www.instagram.com/ukmfriset',
  'https://www.facebook.com/ukmfriset',
  'https://www.x.com/ukmfriset',
  'https://www.tiktok.com/@ukmfriset',
  'https://www.youtube.com/@ukmfriset',
  'https://www.linkedin.com/company/ukmfriset',
]);
export function buildOrganizationIdentity(siteUrl, settings) {
  const url = new URL('/', siteUrl).href;
  const id = url + '#organization';
  const name = 'UKM-F RISET FISIB UTM';
  const alternateName = ['UKM-F RISET', 'UKMF RISET'];
  // Use the public contact address already maintained in Sanity, without guessing address components.
  const address = typeof settings.address === 'string' ? settings.address.trim() : '';
  const email = typeof settings.email === 'string' ? settings.email.trim() : '';
  const organization = {
    '@type': 'Organization', '@id': id, name, alternateName, url,
    logo: new URL('/Logo-UKMFRiset.png', url).href,
    description: 'Organisasi kemahasiswaan di bidang penelitian dan penalaran FISIB Universitas Trunojoyo Madura.',
    slogan: '#SemangatBerkarya',
    parentOrganization: {
      '@type': 'Organization',
      name: 'Fakultas Ilmu Sosial dan Ilmu Budaya Universitas Trunojoyo Madura',
      url: 'https://fisib.trunojoyo.ac.id/',
      parentOrganization: {'@type': 'CollegeOrUniversity', name: 'Universitas Trunojoyo Madura'},
    },
    sameAs: [...officialProfiles],
    ...(email ? {email} : {}),
    ...(address ? {address} : {}),
  };
  return {'@context': 'https://schema.org', '@graph': [
    {'@type': 'WebSite', '@id': url + '#website', name, alternateName, url, publisher: {'@id': id}},
    organization,
  ]};
}
