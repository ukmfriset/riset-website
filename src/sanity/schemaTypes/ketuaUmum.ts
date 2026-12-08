import {defineType, type Rule as SanityRule} from "sanity";
export default defineType({
  name: 'ketuaUmum',
  type: 'document',
  title: 'Daftar Ketua Umum',
  orderings:[{title:'Tahun periode',name:'yearAsc',by:[{field:'tahun',direction:'asc'}]}],
  preview:{select:{title:'nama',tahun:'tahun',prodi:'prodi'},prepare({title,tahun,prodi}){return {title,subtitle:`${tahun || ''} · ${prodi || ''}`};}},
  fields: [
    {
      name: 'tahun',
      type: 'string',
      title: 'Tahun Periode',
      description: 'Tambahkan periode 2027 dan seterusnya. Daftar 2009–2026 sudah tersedia sebagai arsip website.',
      validation: Rule => Rule.required().regex(/^[1-9][0-9]{3}$/).custom(async (year,context) => {
        if (typeof year !== 'string' || !/^[1-9][0-9]{3}$/.test(year)) return true;
        if (Number(year)<2027) return 'Periode 2009–2026 sudah tercatat di arsip website. Tambahkan periode 2027 atau setelahnya.';
        const id = (context.document?._id || '').replace(/^drafts\./,'');
        const client = context.getClient({apiVersion:'2024-11-01'}).withConfig({useCdn:false,perspective:'raw'});
        const count = await client.fetch<number>(`count(*[_type == "ketuaUmum" && tahun == $year && !(_id in [$id,$draft])])`,{year,id,draft:`drafts.${id}`});
        return count > 0 ? 'Ketua Umum untuk tahun ini sudah terdaftar.' : true;
      })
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
});
