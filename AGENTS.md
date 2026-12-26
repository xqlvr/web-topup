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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
