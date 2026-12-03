# V3.7.0 — Multilingual & Local Cultural Identity

Basis: V3.6.0. Default: ID; dropdown native: ID, EN, MAD (Bhâsa Madhurâ).

- Menambahkan `mad` ke tipe bahasa, normalisasi cookie, dropdown dan kamus lokal. Seluruh 299 kunci kamus ID/EN memiliki entri MAD. Istilah teknis, nama resmi dan beberapa label serapan dipertahankan.
- Terjemahan MAD adalah draf dengan sasaran ragam Engghi-Enten, bukan hasil validasi ahli/penutur asli. Mohon tinjau `src/lib/i18n/madurese.mjs` sebelum rilis publik. Format tanggal/angka MAD masih menggunakan format Indonesia; metadata MAD memakai metadata Indonesia existing. Label CMS yang tidak ditemukan dalam kamus tetap asli.
- Judul, cuplikan, isi, nama penulis, URL, dan slug publikasi tidak dimigrasi atau diterjemahkan.
- Fokus: hapus outline ganda input di halaman pencarian, gunakan ring pembungkus, perhalus ring navbar, hero dan kategori karya. Tambah indikator keyboard pada dropdown transparan. `interaction-focus.css` dibatasi ke halaman publik melalui atribut html. CSS global, warna, gradasi, layout, font Noto Sans, dan urutan homepage tidak berubah.
- Tidak menambah dependency dan tidak mengubah schema Sanity.

## Verifikasi

`npm test`: 37/37 lulus. Pemeriksaan parser TypeScript: 93 file TS/TSX/MTS tanpa kesalahan sintaks. Full typecheck, lint, production build dan visual browser belum diuji karena dependency project tidak terpasang. Tes otomatis tidak menilai akurasi linguistik.

Pasang patch pada V3.6.0 atau ekstrak source lengkap. Gunakan `.env.local` existing, kemudian `npm run typecheck`, `npm test`, `npm run build`, `npm run dev`. Uji pilihan bahasa setelah refresh dan navigasi, layout desktop/mobile, search menggunakan Tab dan mouse, serta isi publikasi. Tidak perlu migrasi dataset.
