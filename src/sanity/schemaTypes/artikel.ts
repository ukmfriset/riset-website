import {normalizeSlug} from "@/lib/slug-utils.mjs";
import {defineType} from "sanity";
export default defineType({
  name: 'artikel',
  type: 'document',
  title: 'Artikel',
  fields: [
    {name:'publishedAt',type:'date',title:'Tanggal publikasi website',description:'Tanggal benar-benar terbit. Jika kosong, highlight memakai tanggal urut atau tanggal konten yang valid.'},
    {name:'sortDate',type:'date',title:'Tanggal urut (ISO)',description:'Isi untuk pengurutan karya lama yang memakai tanggal teks.'},
    {name:'seoTitle',type:'string',title:'SEO title',validation:Rule=>Rule.max(70).warning()},
    {name:'seoDescription',type:'text',title:'SEO description',validation:Rule=>Rule.max(160).warning()},
    {name:'seoImage',type:'image',title:'Gambar Open Graph'},
    {
      name: 'title',
      type: 'string',
      title: 'Judul Artikel',
      validation: (Rule) => Rule.required()
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'ID Artikel (Slug)',
      options: { source: 'title', maxLength: 200, slugify: normalizeSlug },
      validation: (Rule) => Rule.required().custom(value => {
        if (value == null) return true; // Rule.required() handles missing values.
        const current = typeof value === 'object' && 'current' in value ? value.current : undefined;
        return typeof current === 'string' && current.length > 0 && current === normalizeSlug(current) && current.length <= 200 ? true : 'Slug wajib huruf kecil, angka, dan tanda hubung. Gunakan Generate.';
      })
    },
    {name:'slugAliases',type:'array',title:'Slug lama (opsional)',description:'Simpan slug sebelumnya sebelum mengganti slug agar tautan lama tetap berfungsi.',of:[{type:'string'}],validation:Rule=>Rule.unique()},
    {
      name: 'author',
      type: 'string',
      title: 'Penulis',
      validation: (Rule) => Rule.required()
    },
    {
      name: 'editor',
      type: 'string',
      title: 'Editor',
      description: 'Kosongkan jika tidak ada editor.'
    },
    {
      name: 'date',
      type: 'string',
      title: 'Tanggal (Misal: 10 Januari 2024)',
    },
    {
      name: 'source',
      type: 'url',
      title: 'Sumber Link Asli',
      description: 'Isi jika artikel ini dipublikasikan dari sumber/website lain.'
    },
    {
      name: 'image',
      type: 'image',
      title: 'Gambar Sampul',
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Deskripsi gambar (alt text)", validation: Rule => Rule.required().warning("Tambahkan deskripsi gambar") }]
    },
    {
      name: 'excerpt',
      type: 'text',
      title: 'Kutipan Pendek (Excerpt)',
      rows: 3, validation: Rule => Rule.max(320).warning('Ringkas excerpt')
    },
    {
      name: 'content',
      type: 'array',
      title: 'Isi Artikel',
      of: [{ type: 'block' }], validation: Rule => Rule.required().min(1)
    }
  ]
})
