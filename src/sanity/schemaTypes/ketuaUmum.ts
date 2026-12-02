import type {Rule as SanityRule} from "sanity";
export default {
  name: 'ketuaUmum',
  type: 'document',
  title: 'Daftar Ketua Umum',
  fields: [
    {
      name: 'tahun',
      type: 'string',
      title: 'Tahun Periode',
      description: 'Contoh: 2027',
      validation: (Rule: SanityRule) => Rule.required()
    },
    {
      name: 'nama',
      type: 'string',
      title: 'Nama Lengkap',
      validation: (Rule: SanityRule) => Rule.required()
    },
    {
      name: 'prodi',
      type: 'string',
      title: 'Program Studi',
      description: 'Contoh: Sosiologi, Psikologi, Ilmu Komunikasi, Sastra Inggris',
      validation: (Rule: SanityRule) => Rule.required()
    }
  ]
}