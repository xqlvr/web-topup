# PopUp Game — Tahap 2

Pratinjau Next.js App Router, TypeScript strict, dan Tailwind CSS. Nama PopUp Game sementara sampai nama toko ditentukan.

## Pengembangan
1. Jalankan `npm install` (perlu akses registry npm).
2. Jalankan `npm run dev`.
3. Buka http://localhost:3000.
4. Cek kode dengan `npm run lint` dan `npm run build`.

Katalog dan harga contoh berasal dari SQLite. Invoice POP-DEMO-001 masih berupa fixture UI. Tidak ada transaksi atau integrasi supplier yang aktif.

## Database dan admin (lokal)

1. Jika belum punya .env, salin .env.example menjadi .env. Isi DATABASE_URL="file:./dev.db".
2. Untuk membuat admin pertama, isi ADMIN_EMAIL dan ADMIN_PASSWORD (password unik 12-128 karakter) di .env. Jangan bagikan atau commit file ini.
3. Jalankan npm exec -- prisma generate, lalu npm exec -- prisma migrate dev.
4. Jalankan npm run db:seed. Seed aman diulang: tidak menimpa perubahan katalog. Jika kredensial admin yang valid diisi, password admin lama diperbarui hanya jika berbeda, sesi lama dicabut, dan rate limit akun direset. Untuk memperbaiki login tanpa menyentuh katalog, jalankan npm run db:seed -- --admin-only. Akun non-admin tidak diubah menjadi admin.
5. Jalankan npm run dev. Buka /login, lalu /admin setelah berhasil masuk.
6. Kosongkan ADMIN_PASSWORD dan ADMIN_EMAIL di .env setelah admin dibuat atau diperbarui; password tersimpan sebagai hash.
Untuk HTTP localhost gunakan npm run dev. Jika memakai npm run start di localhost dan browser menolak cookie Secure, AUTH_ALLOW_INSECURE_LOCALHOST=true hanya mengizinkan cookie non-Secure untuk host loopback. Biarkan false pada HTTPS/produksi.

Admin dapat menambah, mengedit, dan menonaktifkan kategori, game, serta produk. Katalog publik hanya memuat game dan produk aktif. Harga hanya data contoh, tanpa SKU supplier. Registrasi pelanggan, pesanan, pembayaran, margin dan laporan belum aktif. SQLite digunakan untuk dev; migrasi PostgreSQL dan hardening produksi dilakukan pada tahap deploy.