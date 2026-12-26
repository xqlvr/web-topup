import "server-only";
import { randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { hashToken, loginAttemptWindow, LOGIN_MAX_ATTEMPTS, shouldSecureCookie } from "@/lib/auth-crypto";
export { verifyPassword } from "@/lib/auth-crypto";

const SESSION_COOKIE = "popup_session";
const SESSION_MS = 8 * 60 * 60 * 1000;
export async function allowLoginAttempt(email: string) {
  const { key, expiresAt } = loginAttemptWindow(email);
  await db.loginAttempt.deleteMany({ where: { expiresAt: { lte: new Date() } } });
  const attempt = await db.loginAttempt.upsert({
    where: { key },
    create: { key, count: 1, expiresAt },
    update: { count: { increment: 1 } },
  });
  return attempt.count <= LOGIN_MAX_ATTEMPTS ? key : null;
}

export async function clearLoginAttempt(key: string) {
  await db.loginAttempt.deleteMany({ where: { key } });
}

export async function startSession(userId: string) {
  const jar = await cookies();
  const previous = jar.get(SESSION_COOKIE)?.value;
  if (previous) await db.session.deleteMany({ where: { tokenHash: hashToken(previous) } });
  await db.session.deleteMany({ where: { expiresAt: { lte: new Date() } } });
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_MS);
  await db.session.create({ data: { tokenHash: hashToken(token), userId, expiresAt } });
  const host = (await headers()).get("host") ?? "";
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true, sameSite: "lax", secure: shouldSecureCookie(process.env.NODE_ENV === "production", process.env.AUTH_ALLOW_INSECURE_LOCALHOST === "true", host),
    path: "/", expires: expiresAt,
  });
}

export async function getSessionUser() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const session = await db.session.findUnique({
    where: { tokenHash: hashToken(token) },
    select: { expiresAt: true, user: { select: { id: true, email: true, role: true } } },
  });
  return session && session.expiresAt > new Date() ? session.user : null;
}

export async function requireAdmin() {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") redirect("/login?error=access");
  return user;
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db.session.deleteMany({ where: { tokenHash: hashToken(token) } });
  jar.delete(SESSION_COOKIE);
}