# HUNIVEST — Rebuild Area Investor

Versi ini memisahkan dua pengalaman:
1. **Website publik** untuk pengunjung yang belum login.
2. **Investor Space** untuk pengguna dengan sesi Supabase yang valid.

## File
- `index.html` — struktur halaman publik, autentikasi, dan area investor.
- `style.css` — tampilan responsif.
- `script.js` — navigasi, fitur demo, dan Supabase Auth.

## Fitur area investor
Dashboard, Marketplace, Detail Properti, Dompet & Transaksi, Auto-Zakat (kalkulator edukatif), AI Assistant demo, Dampak Sosial, Laporan (ekspor CSV), dan Pengaturan Akun.

## Pasang ke GitHub Pages
Ganti file `index.html`, `style.css`, dan `script.js` di root repository dengan file versi ini. Jangan unggah folder induk sebagai subfolder. Commit perubahan, lalu muat ulang GitHub Pages.

## Supabase
Kode menggunakan Project URL dan Publishable Key yang sudah terpasang pada proyek HUNIVEST. Jangan pernah menaruh Secret Key atau service_role key di browser.

Pastikan di Supabase Authentication → URL Configuration:
- Site URL diarahkan ke URL GitHub Pages HUNIVEST.
- Redirect URLs mencakup URL GitHub Pages, misalnya `https://USERNAME.github.io/hunivest-demo/`.

## Batasan penting
Ini masih **prototype front-end edukatif**. Nilai aset, saldo, token, proyek, transaksi, zakat, dan laporan adalah data contoh. Tidak ada deposit, penarikan, pembelian token, kontrak pintar, atau transaksi keuangan sungguhan. AI Assistant adalah respons demo lokal, bukan model AI eksternal. Jangan gunakan untuk menerima dana atau menawarkan investasi nyata.
