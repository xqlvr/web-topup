import { PrismaClient } from "@prisma/client";
import { hashPassword, verifyPassword, loginAttemptWindow } from "../src/lib/auth-crypto.ts";
import { z } from "zod";

const db = new PrismaClient({ datasourceUrl: process.env.DATABASE_URL || "file:./dev.db" });
const categories = ["Mobile", "PC", "Voucher"];
const games = [
  ["mobile-legends", "Mobile Legends", "ML", "Mobile", "#C8B8FF", "Diamond", "Zone ID", true, ["Weekly Diamond Pass", "Twilight Pass"]],
  ["free-fire", "Free Fire", "FF", "Mobile", "#FFD879", "Diamond", null, true, ["Membership"]],
  ["genshin-impact", "Genshin Impact", "GI", "Mobile", "#BCEBDF", "Genesis Crystal", "Server", false, ["Welkin"]],
  ["honkai-star-rail", "Honkai: Star Rail", "HS", "PC", "#D3CEFF", "Shard", "Server", false, ["Supply Pass"]],
  ["pubg-mobile", "PUBG Mobile", "PG", "Mobile", "#FFBFA5", "UC", null, false, []],
  ["honor-of-kings", "Honor of Kings", "HK", "Mobile", "#F5C2DD", "Token", null, false, []],
  ["valorant", "Valorant", "V", "PC", "#FFB9C4", "VP", null, false, []],
  ["roblox", "Roblox", "R", "Voucher", "#ACE2FF", "Voucher", null, false, []],
];

class SeedInputError extends Error {}

async function seedAdmin(adminOnly) {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail && !adminPassword && !adminOnly) {
    console.log("Admin dilewati: isi ADMIN_EMAIL dan ADMIN_PASSWORD di .env untuk membuat atau mereset akun.");
    return;
  }
  if (!z.email().max(254).safeParse(adminEmail).success) {
    throw new SeedInputError("ADMIN_EMAIL belum diisi atau format email tidak valid.");
  }
  if (!z.string().min(12).max(128).safeParse(adminPassword).success) {
    throw new SeedInputError("ADMIN_PASSWORD wajib berisi 12-128 karakter. Admin tidak dibuat atau diubah.");
  }
  const existing = await db.user.findUnique({ where: { email: adminEmail } });
  if (existing && existing.role !== "ADMIN") {
    throw new SeedInputError("Email sudah dipakai akun non-admin. Role tidak diubah.");
  }
  const passwordChanged = existing && !(await verifyPassword(adminPassword, existing.passwordHash));
  const passwordHash = !existing || passwordChanged ? await hashPassword(adminPassword) : undefined;
  await db.$transaction(async tx => {
    if (!existing) {
      await tx.user.create({ data: { email: adminEmail, passwordHash, role: "ADMIN" } });
    } else if (passwordChanged) {
      const update = await tx.user.updateMany({
        where: { id: existing.id, role: "ADMIN" }, data: { passwordHash },
      });
      if (update.count !== 1) throw new SeedInputError("Role admin berubah. Seed dibatalkan.");
      await tx.session.deleteMany({ where: { userId: existing.id } });
    }
    await tx.loginAttempt.deleteMany({ where: { key: loginAttemptWindow(adminEmail).key } });
  });
  console.log(!existing ? "Admin awal berhasil dibuat." : passwordChanged ? "Password admin diperbarui; sesi lama dicabut." : "Password admin sudah sesuai; tidak diubah.");
  console.log("Rate limit akun admin direset.");
}

async function main() {
  const adminOnly = process.argv.includes("--admin-only");
  await seedAdmin(adminOnly);
  if (adminOnly) return;
  for (const name of categories) await db.category.upsert({ where: { name }, update: {}, create: { name } });
  for (const [slug, name, initials, category, color, unit, serverLabel, popular, memberships] of games) {
    const game = await db.game.upsert({
      where: { slug }, update: {},
      create: { slug, name, initials, color, unit, serverLabel, popular, category: { connect: { name: category } } },
    });
    const products = [
      ...[50, 100, 250, 500].map((amount) => ({ name: amount + " " + unit, price: amount * 200, kind: category === "Voucher" ? "VOUCHER" : "CURRENCY" })),
      ...memberships.map((name) => ({ name, price: 30000, kind: "MEMBERSHIP" })),
    ];
    for (const product of products) await db.product.upsert({
      where: { gameId_name: { gameId: game.id, name: product.name } }, update: {}, create: { ...product, gameId: game.id },
    });
  }
  console.log("Seed katalog demo selesai. Tidak ada SKU supplier atau transaksi.");
}
main().catch(error => { console.error(error instanceof SeedInputError ? error.message : "Seed gagal. Periksa konfigurasi database dan migrasi; detail sensitif tidak ditampilkan."); process.exitCode = 1; }).finally(() => db.$disconnect());