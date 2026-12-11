# HUNIVEST — Demo Investor Kos & Kontrakan

Versi demo statis untuk GitHub Pages. Seluruh pembelian bersifat virtual dan disimpan di browser (localStorage), bukan transaksi atau investasi nyata.

## Pembaruan laporan investor
- Ringkasan laporan dihitung dari pembelian token demo yang benar-benar dikonfirmasi pada browser tersebut.
- Rincian alokasi dan riwayat pembelian ditampilkan berdasarkan struk yang tersimpan.
- Tombol **Unduh laporan** membuat PDF investor berisi identitas akun demo, ringkasan token, rincian pembelian, rancangan akad, dan batasan penggunaan.
- PDF menggunakan jsPDF dari CDN, sehingga koneksi internet diperlukan saat mengunduh.
- Estimasi Rp500/token/bulan tetap ditandai sebagai asumsi simulasi, bukan keuntungan aktual atau jaminan.

## Cara memperbarui GitHub Pages
Unggah dan timpa file `index.html`, `script.js`, `style.css`, `hunivest-logo.svg`, dan folder `assets/` ke root repositori. Commit perubahan, lalu tunggu GitHub Pages selesai menerbitkan.

## Batasan demo
Riwayat dan struk tersimpan lokal pada browser/perangkat. Data tidak tersinkron antarperangkat dan dapat hilang jika data situs/browser dihapus. Tidak ada pembayaran, pemindahan dana, kepemilikan properti, atau pencairan keuntungan nyata.
