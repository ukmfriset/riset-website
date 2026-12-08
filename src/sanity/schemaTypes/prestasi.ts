import {defineType, type Rule as SanityRule} from "sanity";
import {achievementKey, STATIC_ACHIEVEMENTS} from "@/lib/achievements.mjs";
export default defineType({
  name: 'prestasi',
  type: 'document',
  title: 'Prestasi',
  orderings: [{title: 'Tanggal prestasi terbaru', name: 'dateDesc', by: [{field: 'date', direction: 'desc'}, {field: '_createdAt', direction: 'desc'}]}],
  validation: Rule => Rule.custom(async (_value, context) => {
    const doc = context.document;
    if (!doc || typeof doc.title !== 'string' || !doc.title.trim() || typeof doc.name !== 'string' || !doc.name.trim()) return true;
    const key = achievementKey({title: doc.title, name: doc.name});
    if (STATIC_ACHIEVEMENTS.some(item => achievementKey(item) === key)) return 'Prestasi ini sudah tersedia dalam arsip website. Jangan tambahkan ulang.';
    const id = (doc._id || '').replace(/^drafts\./, '');
    const client = context.getClient({apiVersion: '2024-11-01'}).withConfig({useCdn: false, perspective: 'raw'});
    const rows = await client.fetch<{title?: string; name?: string}[]>(`*[_type == "prestasi" && !(_id in [$id, $draft]) && !(_id in path("versions.**"))]{title, name}`, {id, draft: `drafts.${id}`});
    return rows.some(item => achievementKey(item) === key) ? 'Prestasi dengan nama penghargaan dan penerima yang sama sudah terdaftar. Tambahkan tahun atau nama kompetisi yang membedakan jika ini pencapaian lain.' : true;
  }),
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Nama Prestasi / Penghargaan',
      description: 'Contoh: Juara 1 Lomba Poster Tingkat Internasional',
      validation: (Rule: SanityRule) => Rule.required()
    },
    {
      name: 'name',
      type: 'string',
      title: 'Nama Penerima',
      description: 'Contoh: Lia Nur Khasanah',
      validation: (Rule: SanityRule) => Rule.required()
    },
    {
      name: 'badge',
      type: 'string',
      title: 'Tingkat Prestasi (Badge Emoji)',
      description: 'Contoh: 🌍 Internasional, 🏅 Nasional, 🎓 Kampus',
      validation: (Rule: SanityRule) => Rule.required()
    },
    {
      name: 'category',
      type: 'string',
      title: 'Kategori Filter Prestasi',
      description: 'Opsional untuk data lama. Jika kosong, website membaca tingkat dari badge.',
      options: { list: ['Internasional', 'Nasional', 'Regional'] },
      validation: (Rule: SanityRule) => Rule.valid(['Internasional', 'Nasional', 'Regional'])
    },
    {
      name: 'info',
      type: 'string',
      title: 'Keterangan Tambahan',
      initialValue: 'UKM-F Riset FISIB UTM'
    },
    {
      name: 'date',
      type: 'datetime',
      title: 'Tanggal / Waktu Diraih',
      description: 'Isi tanggal diraih, bukan tanggal input. Prestasi terbaru muncul paling awal; data lama tanpa tanggal tetap tersedia.',
      validation: (Rule: SanityRule) => Rule.required()
    }
  ]
});
