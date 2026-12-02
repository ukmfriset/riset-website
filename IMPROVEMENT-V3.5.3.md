# V3.5.3 — Compact Layout & UI Consistency
- Karya, Berita, Prestasi, Tentang, Kontak, Media Partner: header padding 160/80px menjadi responsif 40–64/32px. Navbar sudah mempunyai spacer sendiri.
- Karya/Berita: search bar lebih ringkas, Lucide Search dan ArrowLeft/Right, jarak filter dan grid diperkecil.
- Pencarian global dan loading skeleton: padding atas diperkecil.
- Kontak: hilangkan margin negatif agar grid tidak menimpa judul.
- Prestasi: filter Internasional, kategori opsional di Sanity, fallback klasifikasi badge lama, filter aktif kuning dengan teks gelap, ikon Lucide pada badge dan watermark. Data statis berlabel Internasional dikoreksi kategorinya. Kategori tidak dikenal tetap tampil di Semua.
- Placeholder card publikasi internal memakai ikon Lucide; variant home mempertahankan ikon lama.
- CSS existing, homepage, accent cycle, slug/routing, navbar dan announcement tidak diubah.
- Pengujian: npm test 28/28; pemeriksaan sintaks TypeScript melalui transpileModule. Build/typecheck/lint/browser/Sanity live belum diuji karena node_modules tidak tersedia. Tidak perlu migrasi massal; category prestasi opsional.
