# V3.9.4.1 — Pemulihan konten dan URL lama (patch redirect)

- 36 URL bertanggal dari registry recovery; 24 URL tanpa tanggal dari ekspor GSC Tabel.csv, dicocokkan dengan slug persis.
- 60 aturan permanen 308, 36 tujuan unik; 28 path tercatat di ekspor GSC (normalisasi slash dan host).
- Dua karya belum dipublikasi dikecualikan. Tidak ada wildcard, redirect spam, atau perubahan slug.
- Konfigurasi keamanan, gambar, React Compiler, dependency dan UI tidak diubah.
- Pengguna melaporkan 36 tujuan HTTP 200; isi/canonical dan redirect aktual belum diverifikasi. URL bertanggal dari registry merupakan kandidat arsip, bukan semuanya terkonfirmasi di GSC.
- Next.js dapat menormalisasi trailing slash terlebih dahulu; host canonical juga dapat menambah hop. Uji respons dan tujuan akhir sebelum push.

## Instalasi
Ekstrak patch ke root repo setelah memastikan next.config.ts sama dengan versi yang ditampilkan pada audit. Jalankan npm run check. Jalankan npm run start pada terminal tersendiri setelah build, kemudian uji redirect dengan curl.exe. Jangan push jika ada kesalahan. Commit file secara eksplisit. Tidak ada token atau .env dalam patch.

## Batas cakupan
URL lama konten existing, URL numerik, spam dan subdomain bukan bagian patch ini. Perlu audit berikutnya. Full source terbaru tidak tersedia sehingga patch ini bukan ZIP full website.
