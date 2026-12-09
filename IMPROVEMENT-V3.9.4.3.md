# V3.9.4.3 — Entity identity (patch terfokus)

Mengganti dua JSON-LD minimal di root layout dengan satu graph WebSite + Organization. Enam profil mengikuti tautan pada halaman Kontak yang diberikan. Alamat dan email memakai pengaturan publik Sanity; jika alamat kosong, properti address tidak diterbitkan. Tidak mengarang tanggal berdiri, jumlah pegawai, atau detail alamat. Tidak mengubah UI, URL, redirect, sitemap, dependency, canonical halaman, ataupun data Sanity.

Sebelum deployment: verifikasi kepemilikan enam akun dan isi alamat publik yang benar di Sanity Studio (lihat /kontak). Jangan gunakan alamat Prapattunggal. Jika alamat belum pasti, kosongkan field address. Tanggal berdiri dapat ditambahkan setelah diverifikasi dari arsip resmi. Alamat berbentuk teks dipilih agar tidak menebak komponen PostalAddress. Ini bukan jaminan perubahan profil Ful.io; ajukan koreksi terpisah.

Ekstrak patch hanya jika layout.tsx belum berubah sejak audit. Jalankan node --test tests/organization-identity.test.mjs, npm run check, dan periksa HTML homepage serta Schema Markup Validator. Target 65 tes bila baseline 61 tetap. Patch tidak menyertakan rahasia atau full source. Pemeriksaan integrasi Next.js wajib dilakukan lokal.
