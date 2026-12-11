# HUNIVEST — Website Demo Versi Terbaru

Website ini disusun sebagai implementasi front-end berdasarkan layar utama pada desain Figma HUNIVEST.

## Isi fitur
- Beranda dan navigasi responsif
- Katalog properti dengan pencarian dan filter kategori
- Kalkulator simulasi imbal hasil
- Penjelasan cara kerja
- Pratinjau dashboard investor
- Marketplace dan detail properti
- Form masuk dan daftar dalam mode demo

## Cara menjalankan
Buka `index.html` langsung di browser, atau gunakan ekstensi Live Server di VS Code.

## Deploy ke GitHub Pages
1. Buat repository GitHub BARU (jangan gunakan repository `hunivest` yang lama).
2. Upload seluruh isi folder ini ke root repository baru.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses selesai; GitHub akan menampilkan alamat website.

## Catatan penting
Ini adalah prototipe front-end. Form autentikasi belum terhubung ke backend/database. Data properti, harga, progres, dan persentase adalah data simulasi untuk demonstrasi, bukan penawaran atau rekomendasi investasi. Tidak ada transaksi atau penyimpanan data sungguhan.


## Supabase Auth
Website ini menggunakan Supabase Auth untuk registrasi, login, dan logout.
Project URL dan publishable key berada di `script.js`. Publishable key aman
digunakan di browser; jangan pernah memasukkan `service_role` atau secret key.

Di Supabase Dashboard, buka Authentication → URL Configuration:
- Site URL: `https://azzahrawidya12-maker.github.io`
- Redirect URLs: `https://azzahrawidya12-maker.github.io/hunivest-demo/`

Jika Email Confirmations aktif, pengguna harus mengklik tautan verifikasi yang
dikirim Supabase sebelum dapat login. Data properti dan portofolio pada halaman
masih berupa data simulasi; autentikasi saja yang sudah terhubung.
