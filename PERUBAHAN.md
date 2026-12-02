# Perbaikan website UKM-F RISET

- CSS global, blok style komponen, inline style dan aset visual dipertahankan.
- Validasi slug dan kategori karya; halaman 404 khusus menggunakan komponen tampilan lama.
- Metadata berita dinamis dan deduplikasi fetch detail dengan React cache.
- Clipboard menunggu hasil operasi, menyediakan salin manual jika gagal, dan membersihkan timer.
- Tautan berbagi memakai noopener/noreferrer; progres baca dibatasi 0–100%.
- Menu mobile mendukung Escape dan atribut aksesibilitas; status scroll diinisialisasi.
- Konfigurasi publik Sanity konsisten, contoh environment tersedia; cache 60 detik tetap.
- Tanggal ditampilkan dengan zona Asia/Jakarta; alamat kontak membuka pencarian Maps kampus.
- Wrapper main ganda diperbaiki tanpa mengubah aturan CSS.

## Menjalankan
Gunakan Node.js yang memenuhi persyaratan dependensi proyek. Salin `.env.example` menjadi `.env.local` bila perlu, lalu jalankan `npm ci`, `npm run dev`, `npm run lint`, dan `npm run build`. Sanity Studio tetap di `/admin`.

## Validasi dan batasan
Pemeriksaan sintaks TS/TSX menggunakan TypeScript global dan perbandingan CSS dengan arsip asli dilakukan. Instalasi npm offline gagal karena paket tidak tersedia di cache; terdapat juga peringatan peer dependency TypeScript/ESLint. Versi dependensi dan lockfile tidak diubah. Build produksi, lint lengkap, akses Sanity, dan perbandingan visual browser belum dapat diverifikasi. Uji di lingkungan deployment sebelum mengganti situs produksi.

## V2 — Optimasi tambahan
- Enam aset hero JPEG menjadi WebP (nama huruf kecil tanpa spasi); hapus lima SVG template yang tidak dirujuk source.
- Hero: Next Image, CTA menuju Tentang dan Karya, jeda slideshow, reduced motion, jeda tab tersembunyi, overlay asli tetap.
- Navbar: breakpoint CSS 768px, indikator aktif, focus-visible, scroll mobile overlay, Escape; fixed layout dan warna lama tetap.
- Satu konfigurasi klien Sanity; origin API dengan ISR 60 detik, bukan pembaruan instan; konfigurasi environment bersama. Query daftar mengambil plain text dari dua blok pertama sebagai cadangan excerpt. Tidak menghapus data CMS.
- Next Image untuk gambar lokal dan Sanity, alt opsional dalam schema berita/essay/artikel/cerpen; fallback judul.
- Metadata canonical, OG detail, sitemap dinamis, robots. NEXT_PUBLIC_SITE_URL default https://ukmfriset.or.id (verifikasi alamat deployment aktual).
- Ekstraksi komponen ActionButton dan ArticleContent; daftar isi otomatis bila minimal tiga heading H2/H3; navigasi kembali dan empty state lama dipertahankan.
- Perbaiki typo URL TikTok. globals.css identik dengan sumber.
- Belum dilakukan: pagination server-side (filter/search masih lokal), skeleton, penyamaan radius/spacing global, perubahan crop/typografi menyeluruh, refactor TentangKamiClient, webhook instan. File AGENTS/CLAUDE dipertahankan agar instruksi tim tidak hilang.
- Verifikasi: parser TypeScript 60 file tanpa kesalahan sintaks; bukan type-check penuh. Build, lint, query Sanity live, visual browser, dan Lighthouse belum diuji karena dependensi belum terpasang di lingkungan ini. Jalankan npm ci, npm run lint, npm run build. Jika npm ci gagal, periksa ketersediaan dan kompatibilitas versi package yang terkunci.
