# V3.4 — Consistency, stability & performance

## Batas perubahan
- Semua file CSS dan `src/lib/accent-cycle.ts` dipertahankan byte-for-byte.
- Urutan homepage tetap Hero → About → Achievement → Karya → News → Benefit → Team → CTA. Navbar, footer, halaman lain, aset, schema CMS dan konten lama tidak dirombak.
- Warna FISIB (oranye), Sosiologi (abu-abu), Sastra Inggris (kuning), Ilmu Komunikasi (biru), Psikologi (ungu) tetap menggunakan nilai asli.

## Perubahan
- Card berita homepage, daftar berita, daftar karya, dan bacaan terkait memakai NewsCard sebagai implementasi bersama. Thumbnail 200px, radius, padding, hover lift, shadow, zoom gambar dan panah diselaraskan. Offset siklus warna homepage (0) dan daftar (1) dipertahankan. Informasi peran penulis di homepage tetap ditampilkan. Daftar karya tetap mengikuti kebijakan gambar lama.
- Card mendukung focus keyboard, fallback emoji ketika gambar gagal dimuat, fallback cuplikan, dan format tanggal terpusat. Key daftar karya menggunakan link agar slug sama pada kategori berbeda tidak bentrok.
- NewsSection menggunakan observer dengan cleanup dan fallback bila API tidak tersedia atau preferensi reduced motion aktif ketika mount.
- Pengambilan pengaturan CTA homepage masuk ke Promise.all bersama data konten, dengan cache getSettings yang sudah tersedia. Default data berita ditambahkan untuk field kosong/null.
- Pembaruan progress baca dibatasi satu callback requestAnimationFrame dan dibersihkan ketika unmount. Perbaikan variabel title yang menimpa parameter pada share LinkedIn.
- Pencarian membatasi panjang query URL sesuai batas server. Cuplikan karya tidak menambah elipsis jika teks pendek. Related content tidak mengambil slug kosong, memiliki tie-breaker deterministik. RSS mengecualikan slug kosong; sitemap memakai cache tag content.
- `.env.local` tidak disertakan dalam ZIP distribusi untuk mencegah konfigurasi lokal ikut tersebar. `.env.example` disertakan. Tidak ada perubahan konfigurasi deployment atau kredensial Sanity.

## Verifikasi lokal
- `npm test` (node --test): 12/12 lulus, termasuk 3 pemeriksaan regresi struktur dan satu tes batas query baru.
- Pemeriksaan sintaks transpile TypeScript: 81 file TS/TSX dalam src, 0 error. Ini bukan typecheck lengkap.
- Perbandingan byte terhadap ZIP asal: semua 3 file CSS dan accent-cycle.ts sama persis.
- Instalasi npm offline gagal karena dependensi tidak tersedia dalam cache. Percobaan instalasi online tidak selesai dalam lingkungan ini. Production build, typecheck penuh, lint, pengujian browser, audit dependency dan Lighthouse belum tervalidasi. Versi dependensi dan lockfile tidak diubah. Tidak ada klaim skor performa atau pengujian CMS live.
- Fitur besar seperti agenda, submit karya, perluasan CMS, analytics tambahan dan backup otomatis tidak diterapkan dalam patch ini; memerlukan desain alur, akses/konfigurasi layanan dan pengujian lebih lanjut.

## Instalasi / deployment
1. Backup proyek lama dan `.env.local` asli.
2. Ekstrak ZIP ini. Salin `.env.local` lama ke root proyek; jika tidak ada, gunakan `.env.example` sebagai template dan isi nilai yang benar. Jangan commit `.env.local`.
3. Gunakan Node.js 22 sesuai engines, jalankan `npm ci`.
4. Jalankan `npm run check` untuk typecheck, lint, test, build; `npm run audit:deps` untuk audit dependensi.
5. Jalankan `npm run dev` dan cek homepage desktop/mobile, kartu berita/karya, navigasi keyboard, gambar gagal, pencarian, artikel, tombol LinkedIn, Sanity Studio.
6. Deploy ke staging sebelum produksi. Tidak diperlukan migrasi data Sanity untuk perubahan ini.
