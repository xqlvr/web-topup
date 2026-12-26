import "server-only";
import { PrismaClient } from "@prisma/client";

const globalDb = globalThis as typeof globalThis & { prisma?: PrismaClient };
export const db = globalDb.prisma ?? new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL || "file:./dev.db",
});
if (process.env.NODE_ENV !== "production") globalDb.prisma = db;