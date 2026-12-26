"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const identifier = z.string().cuid();
const maybeId = z.union([identifier, z.literal("")]);
const name = z.string().trim().min(1).max(80);
const active = z.boolean();
const inputCategory = z.object({ id: maybeId, name, active });
const inputGame = z.object({
  id: maybeId, name, slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80),
  initials: z.string().trim().min(1).max(4),
  color: z.string().regex(/^#[a-fA-F0-9]{6}$/),
  categoryId: identifier, unit: name, userIdLabel: name,
  serverLabel: z.string().trim().max(80), popular: z.boolean(), active,
});
const inputProduct = z.object({
  id: maybeId, gameId: identifier, name,
  kind: z.enum(["CURRENCY", "MEMBERSHIP", "SPECIAL", "VOUCHER"]),
  price: z.string().regex(/^\d{1,9}$/).transform(Number).pipe(z.number().int().positive().max(100000000)),
  active,
});

function finish() {
  revalidatePath("/");
  revalidatePath("/games/[slug]", "page");
  revalidatePath("/admin");
  redirect("/admin?status=saved");
}
function read(form: FormData) {
  return { ...Object.fromEntries(form), id: form.get("id") ?? "", active: form.get("active") === "on", popular: form.get("popular") === "on" };
}
export async function saveCategory(form: FormData) {
  await requireAdmin();
  const parsed = inputCategory.safeParse(read(form));
  if (!parsed.success) redirect("/admin?status=invalid");
  const { id, ...data } = parsed.data;
  try {
    if (id) await db.category.update({ where: { id }, data });
    else await db.category.create({ data });
  } catch { redirect("/admin?status=failed"); }
  finish();
}
export async function saveGame(form: FormData) {
  await requireAdmin();
  const parsed = inputGame.safeParse(read(form));
  if (!parsed.success) redirect("/admin?status=invalid");
  const { id, serverLabel, ...fields } = parsed.data;
  const data = { ...fields, serverLabel: serverLabel || null };
  try {
    if (id) await db.game.update({ where: { id }, data });
    else await db.game.create({ data });
  } catch { redirect("/admin?status=failed"); }
  finish();
}
export async function saveProduct(form: FormData) {
  await requireAdmin();
  const parsed = inputProduct.safeParse(read(form));
  if (!parsed.success) redirect("/admin?status=invalid");
  const { id, ...data } = parsed.data;
  try {
    if (id) await db.product.update({ where: { id }, data });
    else await db.product.create({ data });
  } catch { redirect("/admin?status=failed"); }
  finish();
}