"use server";
import { z } from "zod";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { allowLoginAttempt, clearLoginAttempt, endSession, startSession, verifyPassword } from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(128),
});

export async function login(form: FormData) {
  const result = loginSchema.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!result.success) redirect("/login?error=invalid");
  const { email, password } = result.data;
  const attemptKey = await allowLoginAttempt(email);
  if (!attemptKey) redirect("/login?error=limit");
  const user = await db.user.findUnique({ where: { email } });
  if (!(await verifyPassword(password, user?.passwordHash)) || !user) redirect("/login?error=invalid");
  await startSession(user.id);
  await clearLoginAttempt(attemptKey);
  redirect(user.role === "ADMIN" ? "/admin" : "/login");
}

export async function logout() {
  await endSession();
  redirect("/login");
}