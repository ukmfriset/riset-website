# V3.8.4 — Smart Leadership & Period Management

## Pergantian pengurus
1. Buka /admin → Pengurus (Team). Buat dokumen tiap anggota, isi periode 2027 secara eksplisit (nilai awal mengikuti periode aktif, sehingga sebelum transisi masih 2026). Publish seluruh anggota.
2. Pengaturan Website → Periode kepengurusan aktif: ubah 2026 menjadi 2027 setelah semua data siap, lalu Publish. Jika dokumen pengaturan belum pernah dibuat, lengkapi juga field wajib yang sudah ada (nama organisasi).
3. Homepage hanya mengambil dokumen published pada periode aktif. Cache revalidasi 60 detik (perubahan tidak harus langsung terlihat). Judul dan deskripsi mengikuti tahun di empat bahasa. Tab departemen tetap, BPH mengikuti urutan jabatan inti; CO mendahului anggota.
4. Pengurus periode sebelumnya tidak dihapus. Arsip statis 2026 tetap di source code; data CMS 2026, jika ada, menggantikan roster statis 2026 secara utuh, bukan per anggota. Data tanpa periode dianggap 2026. Periode kosong selain 2026 menampilkan pesan belum tersedia; tidak ada fallback yang melabeli pengurus lama sebagai periode baru.
5. Validasi duplikat nama dalam periode dan divisi yang sama (nama dinormalisasi) pada Studio; frontend juga deduplikasi. Jika dua anggota memang memiliki nama identik, perlu penyesuaian model identitas. Tidak ada migrasi atau penulisan otomatis ke dataset.

## Ketua Umum
- Daftar statis 2009–2026 dilindungi dan tidak dihapus. CMS menerima 2027 dan seterusnya, maksimum satu Ketua Umum per tahun. Data baru ditambahkan secara kronologis; jumlah halaman menyesuaikan. Duplikat CMS yang sudah ada memakai dokumen pertama menurut urutan deterministik. Koreksi arsip 2009–2026 masih melalui source code. Draft tidak tampil.

## Pengujian dan batasan
- 49 unit/regression tests lulus. Pemeriksaan sintaks TypeScript 96 file lulus (bukan full typecheck).
- Semua file CSS dan urutan homepage tetap. Tidak ada dependency baru.
- Sanity Studio live, produksi build, dan browser belum diuji; dependensi dan kredensial live tidak tersedia. Jalankan npm run typecheck, npm test, npm run build sebelum push.
