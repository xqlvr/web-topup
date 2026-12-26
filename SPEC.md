# SPEC: Web Top Up Game

Nama toko: [ISI NAMA]. Logo dan maskot orisinal.
Kerjakan satu tahap per sesi. Tahap berikutnya hanya kalau saya minta.

## Desain (playful neo-brutalism)
- Warna: primer #7C4DFF, aksen #FFD84D, background #FFF8EC (titik halus), teks/garis/footer #1C1530, kartu #FFFFFF, sukses/WhatsApp #2FD08A, populer #FF8CC6
- Font: Fredoka (judul), Plus Jakarta Sans (isi)
- Kartu: border 2px, radius 16-24px, bayangan solid 4px
- Tombol turun 2px saat ditekan. Teks harus kontras dan terbaca
- Utamakan HP 360px. Menu bawah: Beranda, Top Up, Cek, Akun

## Halaman
- Beranda: bar promo, navbar, pencarian game, banner + kartu info, tab kategori, grid game (6 kolom desktop, 3 HP), cara top up, FAQ, pembayaran, footer
- Game `games/[slug]`: banner, 1) User ID & Server, 2) Nominal, 3) Pembayaran, 4) WhatsApp. Ringkasan sticky (kanan di desktop, bawah di HP), modal konfirmasi
- Cek Transaksi (nomor invoice), Login, Syarat & Ketentuan, Refund, Privasi
- Admin (wajib login, role admin)

## Produk
- Field input, server, dan kelompok produk berbeda per game, diatur dari database
- Kelompok: mata uang, membership/pass, paket khusus, voucher
- Contoh: Mobile Legends (Diamond, Weekly Diamond Pass, Twilight Pass), Free Fire (Diamond, Membership), Genshin (Genesis Crystal, Welkin), Honkai Star Rail (Shard, Supply Pass), PUBG Mobile (UC), Honor of Kings (Token), Valorant (VP), Roblox (voucher)
- Daftar dan harga asli diambil dari pricelist supplier lewat sync. Jangan mengarang SKU. Produk yang tidak tersedia disembunyikan
- Tidak ada layanan yang meminta password akun game

## Supplier
- Interface `SupplierProvider`: pricelist, order, status, saldo, webhook
- Adapter: mock, lalu Digiflazz, lalu VIP Reseller. Ikuti dokumentasi resmi, jangan menebak endpoint
- Satu produk bisa punya SKU di beberapa supplier; pilih yang termurah dan aktif
- Pindah supplier hanya jika order pertama pasti gagal. Status pending/timeout: cek status dulu, jangan kirim ulang (cegah dobel)

## Pembayaran
- Interface `PaymentProvider`: mock, lalu Tripay (mudah diganti Duitku/Midtrans/Xendit)
- QRIS ditampilkan paling atas. Jangan tambahkan surcharge QRIS ke pembeli
- Verifikasi signature dan nominal webhook; idempoten

## Keuangan
- Uang disimpan sebagai integer rupiah
- Harga jual = bulatkan_atas_100((modal + untung_min + biaya_tetap) / (1 - persen_gateway))
- Margin bisa diatur global, per game, per produk. Biaya gateway per metode diatur di admin
- Simpan snapshot modal, harga jual, biaya, dan untung di setiap pesanan
- Jangan jual jika perhitungan untung negatif, termasuk saat modal supplier naik
- Laporan: omzet, modal, biaya, untung bersih per hari/bulan/game, ekspor CSV
- Peringatan saldo supplier menipis

## Pesanan
- Status: menunggu_bayar, dibayar, diproses, sukses, gagal, perlu_refund, kedaluwarsa
- Setiap perubahan status dicatat (audit log)
- Invoice acak; Cek Transaksi menyamarkan User ID dan nomor WA
- Gagal setelah dibayar masuk antrean refund di admin

## Fitur admin
Produk, game, kategori, margin, banner, voucher diskon (tidak boleh membuat rugi), pesanan, cek ulang status, laporan.

## Keamanan
Rate limit, validasi Zod, password di-hash, rahasia hanya di `.env`, mock ditolak di production.

## Tahap
1. Setup proyek, `.gitignore` (termasuk `.env`), tampilan semua halaman dengan data contoh
2. Database, seed, admin dan login
3. Pesanan, harga, margin, pembayaran mock, supplier mock, test alur uang
4. Payment gateway sandbox
5. Supplier asli + sync pricelist
6. Laporan, keamanan, deploy
