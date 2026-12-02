import {normalizeSlug} from "@/lib/slug-utils.mjs";
import {defineType} from "sanity";
export default defineType({
  name: 'news',
  type: 'document',
  title: 'Berita',
  fields: [
    {name:'publishedAt',type:'date',title:'Tanggal publikasi website',description:'Tanggal benar-benar terbit. Jika kosong, highlight memakai tanggal urut atau tanggal konten yang valid.'},
    {name:'sortDate',type:'date',title:'Tanggal urut (ISO)',description:'Isi untuk pengurutan karya lama yang memakai tanggal teks.'},
    {name:'seoTitle',type:'string',title:'SEO title',validation:Rule=>Rule.max(70).warning()},
    {name:'seoDescription',type:'text',title:'SEO description',validation:Rule=>Rule.max(160).warning()},
    {name:'seoImage',type:'image',title:'Gambar Open Graph'},
    {
      name: 'title',
      type: 'string',
      title: 'Judul Berita',
      validation: (Rule) => Rule.required()
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'ID Berita (Slug)',
      description: 'Ini akan menggantikan "id" dan "link" di data lamamu.',
      options: { source: 'title', maxLength: 200, slugify: normalizeSlug },
      validation: (Rule) => Rule.required().custom(value => {
        if (value == null) return true; // Rule.required() handles missing values.
        const current = typeof value === 'object' && 'current' in value ? value.current : undefined;
        return typeof current === 'string' && current.length > 0 && current === normalizeSlug(current) && current.length <= 200 ? true : 'Slug wajib huruf kecil, angka, dan tanda hubung. Gunakan Generate.';
      })
    },
    {name:'slugAliases',type:'array',title:'Slug lama (opsional)',description:'Simpan slug sebelumnya sebelum mengganti slug agar tautan lama tetap berfungsi.',of:[{type:'string'}],validation:Rule=>Rule.unique()},
    {
      name: 'date',
      type: 'date', // 👈 Diubah ke tipe date agar menggunakan widget kalender
      title: 'Tanggal Berita',
      options: {
        dateFormat: 'YYYY-MM-DD',
      },
      validation: (Rule) => Rule.required()
    },
    {
      name: 'author',
      type: 'string',
      title: 'Penulis',
      initialValue: 'Tim Infokom'
    },
    {
      name: 'role',
      type: 'string',
      title: 'Peran',
      initialValue: 'Media & Publikasi'
    },
    {
      name: 'category',
      type: 'string',
      title: 'Kategori',
      initialValue: 'Berita Acara'
    },
    {
      name: 'image',
      type: 'image',
      title: 'Gambar Utama',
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
      title: 'Isi Berita Lengkap',
      of: [{ type: 'block' }], validation: Rule => Rule.required().min(1)
    }
  ]
})
