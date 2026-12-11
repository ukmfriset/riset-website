import type {StructureResolver} from 'sanity/structure'
const partnerTypes=['partnerEvent','partnerRelease','partnerOrganization'];
export const structure: StructureResolver = (S) => S.list().title('Content').items([
 S.listItem().title('Pengaturan Website').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
 ...S.documentTypeListItems().filter(item=>item.getId()!=='siteSettings'&&!partnerTypes.includes(item.getId()||'')),
 S.listItem().title('Media Partner').child(S.list().title('Media Partner').items([
  S.documentTypeListItem('partnerEvent').title('Info Lomba & Kegiatan'),
  S.documentTypeListItem('partnerRelease').title('Rilis Berita Mitra'),
  S.documentTypeListItem('partnerOrganization').title('Data Organisasi Mitra')
 ]))
]);
