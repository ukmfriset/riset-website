import {defineType, type Rule as SanityRule} from "sanity";
import {normalizePeriod} from "@/lib/leadership.mjs";
export default defineType({
  name: 'team',
  type: 'document',
  title: 'Pengurus (Team)',
  initialValue: async (_params, context) => {
    const client = context.getClient({apiVersion:'2024-11-01'}).withConfig({useCdn:false,perspective:'published'});
    try {
      const period = await client.fetch(`*[_type == "siteSettings" && _id == "siteSettings"][0].activePeriod`);
      return {periode:normalizePeriod(period),isCo:false};
    } catch { return {periode:'2026',isCo:false}; }
  },
  orderings:[{title:'Periode terbaru',name:'periodDesc',by:[{field:'periode',direction:'desc'},{field:'divisi',direction:'asc'},{field:'nama',direction:'asc'}]}],
  preview:{select:{title:'nama',jabatan:'jabatan',periode:'periode',divisi:'divisi'},prepare({title,jabatan,periode,divisi}){return {title,subtitle:`${periode || '2026'} · ${divisi || ''} · ${jabatan || ''}`};}},
  validation: Rule => Rule.custom(async (_value, context) => {
    const doc = context.document;
    if (!doc || typeof doc.nama !== 'string' || typeof doc.divisi !== 'string' || typeof doc.periode !== 'string') return true;
    const id = (doc._id || '').replace(/^drafts\./,'');
    const client = context.getClient({apiVersion:'2024-11-01'}).withConfig({useCdn:false,perspective:'raw'});
    const names = await client.fetch<string[]>(`*[_type == "team" && !(_id in [$id,$draft]) && select(!defined(periode) || periode == "" => "2026", periode) == $periode && divisi == $divisi].nama`,{id,draft:`drafts.${id}`,periode:doc.periode,divisi:doc.divisi});
    const currentName = doc.nama;
    const key = (name:string) => name.trim().normalize('NFC').replace(/\s+/g,' ').toLowerCase();
    return names.some(name=>typeof name==='string' && key(name)===key(currentName)) ? 'Pengurus ini sudah terdaftar di divisi dan periode yang sama.' : true;
  }),
  fields: [
    {
      name: 'nama',
      type: 'string',
      title: 'Nama Lengkap',
      validation: (Rule: SanityRule) => Rule.required()
    },
    {
      name: 'jabatan',
      type: 'string',
      title: 'Jabatan',
      description: 'Contoh: Ketua Umum, Anggota POSDM, dll',
      validation: (Rule: SanityRule) => Rule.required()
    },
    {
      name: 'divisi',
      type: 'string',
      title: 'Divisi / Departemen',
      options: {
        list: [
          { title: 'BPH', value: 'BPH' },
          { title: 'POSDM', value: 'POSDM' },
          { title: 'LITBANG', value: 'LITBANG' },
          { title: 'EDUKASI', value: 'EDUKASI' },
          { title: 'INFOKOM', value: 'INFOKOM' },
          { title: 'KWU', value: 'KWU' },
          { title: 'PR', value: 'PR' },
        ]
      },
      validation: (Rule: SanityRule) => Rule.required()
    },
    {
      name: 'prodi',
      type: 'string',
      title: 'Program Studi',
      description: 'Pilih program studi pengurus.',
      options: {
        layout: 'dropdown',
        list: [
          { title: 'Psikologi', value: 'Psikologi' },
          { title: 'Ilmu Komunikasi', value: 'Ilmu Komunikasi' },
          { title: 'Sastra Inggris', value: 'Sastra Inggris' },
          { title: 'Sosiologi', value: 'Sosiologi' },
        ]
      }
    },
    {
      name: 'isCo',
      type: 'boolean',
      title: 'Apakah Pengurus Inti / CO?',
      initialValue: false
    },
    {
      name: 'periode',
      type: 'string',
      title: 'Periode Kepengurusan',
      description: 'Contoh: 2026 atau 2027',
      validation: Rule => Rule.required().regex(/^[1-9][0-9]{3}$/).error('Gunakan tahun empat digit, misalnya 2027.')
    }
  ]
});
