# UKM-F RISET — Official Website

**Satu ruang untuk berkarya, berbagi inspirasi, dan membuka kesempatan.**

Website resmi Unit Kegiatan Mahasiswa Fakultas Riset (UKM-F RISET), Fakultas Ilmu Sosial dan Ilmu Budaya, Universitas Trunojoyo Madura. Dikembangkan sebagai pusat informasi, publikasi karya, dokumentasi prestasi, dan kolaborasi mahasiswa dalam semangat **#SemangatBerkarya**.

[![Website](https://img.shields.io/badge/Website-ukmfriset.or.id-FF6600)](https://ukmfriset.or.id) ![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs) ![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white) ![Sanity](https://img.shields.io/badge/Sanity-CMS-F03E2F?logo=sanity&logoColor=white) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

## Fitur Utama

| Fitur | Deskripsi |
| --- | --- |
| Etalase Karya | Publikasi esai, artikel, cerpen, dan puisi anggota. |
| Hall of Fame | Dokumentasi prestasi regional, nasional, dan internasional. |
| Berita | Informasi dan dokumentasi kegiatan resmi organisasi. |
| Media Partner | Ruang Kolaborasi, Info Lomba & Kegiatan, Kabar Kolaborasi, dan Mari Berkolaborasi. |
| Profil Organisasi | Informasi organisasi, kepengurusan, dan riwayat ketua umum. |
| Sanity Studio | Pengelolaan konten melalui CMS, termasuk riwayat organisasi mitra dan galeri dokumentasi. |

## Apa yang Menarik?

- **Design system khas FISIB:** lima warna identitas, siklus aksen card, gradasi, dan desain responsif yang konsisten.
- **Empat bahasa:** Indonesia, Inggris, Madura (Engghi-Enten), dan Jawa (Krama Lugu), tanpa mengubah bahasa asli publikasi.
- **Informasi terbaru:** announcement slider dan badge BARU berdasarkan tanggal publikasi.
- **Publikasi yang mudah dijelajahi:** pencarian, filter kategori, pagination, arsip kegiatan, dan rekomendasi publikasi terkait.
- **SEO terstruktur:** metadata, sitemap, RSS, structured data, serta kebijakan indexing khusus konten kolaborasi.
- **Ekosistem terintegrasi:** Shared Content API untuk berbagi data publik organisasi, karya, dan prestasi dengan ORION dan TONGSIS.
- **Kualitas terjaga:** TypeScript, ESLint, automated tests, production build, dependency audit, dan Pull Request dengan pemeriksaan CI.

## Teknologi

Next.js 16 · React 19 · TypeScript 6 · Tailwind CSS 4 · CSS Modules · Sanity CMS · Node.js 26 · GitHub Actions · Vercel

## Pengembangan Lokal

```bash
npm ci
```

Salin `.env.example` menjadi `.env.local`, lalu sesuaikan konfigurasi Sanity dan website. Jangan menyimpan secret atau `.env.local` di repository.

```bash
npm run dev
```

Buka `http://localhost:3000` untuk website dan `http://localhost:3000/admin` untuk Sanity Studio.

Sebelum membuka Pull Request:

```bash
npm run check
npm audit --audit-level=moderate
```

Perubahan dikembangkan melalui feature branch, diperiksa oleh GitHub Actions dan Vercel Preview, kemudian digabungkan ke `main` melalui Squash and Merge.

---

Dikembangkan untuk UKM-F RISET Fakultas Ilmu Sosial dan Ilmu Budaya Universitas Trunojoyo Madura.

## Lisensi

Source code website ini dilisensikan di bawah [MIT License](./LICENSE).

Sebagai bagian dari semangat berbagi ilmu, siapa pun dipersilakan mempelajari, menggunakan, dan mengembangkan source code ini sebagai referensi, inspirasi, dan benchmark pengembangan website.

Lisensi ini tidak mencakup logo, identitas organisasi, foto dokumentasi, karya tulis anggota, konten publikasi, maupun aset milik pihak ketiga.

Copyright © 2026 UKMF RISET FISIB UTM.

Semoga setiap baris kode yang kami bagikan dapat memberikan manfaat dan menginspirasi lebih banyak karya.

**Made with Love · #SemangatBerkarya**
