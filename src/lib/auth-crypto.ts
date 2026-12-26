import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);
const hashPattern = /^[a-f0-9]{32}:[a-f0-9]{128}$/;
const dummyHash = "0".repeat(32) + ":" + "0".repeat(128);
export const LOGIN_WINDOW_MS = 15 * 60 * 1000;
export const LOGIN_MAX_ATTEMPTS = 5;

export function hashToken(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const digest = await scryptAsync(password, salt, 64) as Buffer;
  return salt + ":" + digest.toString("hex");
}

export async function verifyPassword(password: string, stored?: string) {
  const valid = typeof stored === "string" && hashPattern.test(stored);
  const [salt, digest] = (valid ? stored : dummyHash).split(":");
  const derived = await scryptAsync(password, salt, 64) as Buffer;
  const match = timingSafeEqual(derived, Buffer.from(digest, "hex"));
  return valid && match;
}

export function loginAttemptWindow(email: string, now = Date.now()) {
  const bucket = Math.floor(now / LOGIN_WINDOW_MS);
  return {
    key: hashToken(email.trim().toLowerCase() + ":" + bucket),
    expiresAt: new Date((bucket + 1) * LOGIN_WINDOW_MS),
  };
}

export function shouldSecureCookie(production: boolean, allowInsecureLocalhost: boolean, host: string) {
  if (!production) return false;
  return !(allowInsecureLocalhost && /^(localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?$/i.test(host));
}