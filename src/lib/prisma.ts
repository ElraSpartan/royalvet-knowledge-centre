import { config } from "dotenv";
import { PrismaClient } from "@prisma/client";
import { applyDatabaseEnv } from "./env";

config();
applyDatabaseEnv();

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
