# AGENTS.md: Web Top Up Game

## Stack
Next.js (App Router), TypeScript strict, Tailwind CSS, Prisma, SQLite (dev) / PostgreSQL (produksi).
Jika repo sudah memakai stack lain, ikuti repo.

## Hemat token (wajib)
- Cari dulu dengan `rg`, lalu baca hanya bagian file yang relevan.
- Jangan buka atau cari di: `node_modules`, `.next`, `dist`, `build`, `out`, `coverage`, lockfile, aset gambar, `.env*` (kecuali `.env.example`).
- Kerjakan hanya yang diminta. Jangan refactor file lain.
- Edit sebagian, jangan tulis ulang seluruh file.
- Jawab ringkas dalam bahasa Indonesia: file yang diubah, hasil cek, hal yang perlu saya lakukan.
- Jangan tempel ulang kode yang sudah disimpan ke file.

## Struktur
- `src/app/` halaman dan API route; tiap game punya halaman `games/[slug]`
- `src/components/` UI yang dipakai ulang
- `src/lib/` database, pembayaran, supplier, validasi
- `prisma/` skema dan seed (game, nominal, item seperti Elite Pass/WDP)

## Kode
- Server Component secara default; `"use client"` hanya bila perlu.
- Validasi semua input di server dengan Zod.
- Tanpa `any`. Komponen kecil, satu tugas.
- Data game dan harga dari database, bukan ditulis di komponen.
- Tanya dulu sebelum menambah dependency.

## Desain dan fitur
- Detail ada di `SPEC.md`. Baca hanya bagian yang dibutuhkan tugas ini.
- Gaya playful neo-brutalism, mobile-first, gambar lewat `next/image`.
- Sediakan state loading, kosong, dan error.

## Pembayaran dan keamanan
- Harga dan total dihitung di server; jangan percaya nilai dari browser.
- Gateway dan supplier di balik interface di `src/lib/`; mulai dengan mock/sandbox.
- Webhook: verifikasi signature dan buat idempoten.
- Pesanan dikirim ke supplier hanya setelah pembayaran terverifikasi.
- Rahasia hanya di `.env`; perbarui `.env.example`.

## Selesai berarti
`npm run lint` dan `npm run build` lolos. Jika belum bisa dijalankan, katakan terus terang.
