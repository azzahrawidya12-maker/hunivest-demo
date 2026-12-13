# HUNIVEST — Prototype Demo Lokal

Versi ini dibuat khusus untuk demonstrasi. Tidak memerlukan koneksi Supabase, database online, atau akun backend.

## Cara menjalankan
- Ekstrak seluruh isi ZIP.
- Buka `index.html` di browser, atau unggah seluruh file ke GitHub Pages.
- Masuk menggunakan tombol **Masuk sebagai akun demo** untuk tampilan investor.
- Masuk menggunakan tombol **Masuk sebagai Admin Demo** untuk mengelola data properti.

## Fitur Admin Properti
- Unggah dokumen PDF/JPG/PNG maksimal 5 MB.
- Tentukan jenis dan status dokumen.
- Masukkan laporan kamar, okupansi, pendapatan, biaya, dan pemeliharaan.
- Investor dapat melihat status dokumen dan laporan melalui menu Pusat Syariah.

## Batasan penyimpanan demo
- Data teks disimpan di `localStorage`.
- File dokumen disimpan di `IndexedDB` browser.
- Data hanya tersedia pada browser dan perangkat yang sama. Data tidak tersinkron antar pengguna/perangkat.
- Menghapus data situs/browser dapat menghapus data demo.
- Gunakan dokumen contoh atau dokumen yang memang diizinkan untuk demonstrasi. Jangan masukkan data pribadi atau dokumen rahasia.
- Status “Terverifikasi” dipilih manual untuk demonstrasi; aplikasi tidak memeriksa legalitas aset atau kepatuhan syariah secara otomatis.
- Semua angka, pembelian, token, pendapatan, dan transaksi tetap simulasi, bukan investasi atau pembayaran nyata.

## Akun demo
Tidak ada kata sandi server. Tombol login demo langsung membuka area investor atau admin.


## Pembaruan model bisnis HUNIVEST
- Token adalah satuan pencatatan kontribusi modal pada proyek tertentu, bukan bukti kepemilikan sertifikat tanah/bangunan.
- Rancangan akad: Investor → HUNIVEST menggunakan Mudharabah; HUNIVEST → pemilik properti menggunakan Ijarah.
- HUNIVEST pada model demo bertindak sebagai pengelola langsung dan penyewa properti; hak menyewakan kembali wajib diatur/diizinkan pemilik pada pelaksanaan nyata.
- Modal, pendapatan, biaya, dan laporan dicatat terpisah untuk setiap proyek.
- Periode pelaporan dan pembagian hasil dirancang setiap 3 bulan. Tidak ada hasil tetap atau jaminan keuntungan.
- Admin Demo dapat memasukkan laporan triwulanan per proyek: pendapatan sewa, sewa kepada pemilik, biaya operasional, total modal investor, dan nisbah. Wallet investor menghitung porsi simulasi berdasarkan kontribusi modal investor pada proyek tersebut.
- Seluruh fitur laporan triwulanan tetap simulasi lokal pada browser/perangkat yang sama; belum ada sinkronisasi antar pengguna atau verifikasi laporan.
