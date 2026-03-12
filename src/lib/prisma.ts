import { PrismaClient } from '@/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

/**
 * Singleton Prisma client instance.
 * In development, we attach the client to `globalThis` to prevent
 * creating a new connection on every hot-reload.
 *
 * Prisma 7 requires a driver adapter instead of a direct connection URL.
 */

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

function createPrismaClient(): PrismaClient {
  const adapter = new PrismaPg({ connectionString: process.env['DATABASE_URL'] });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
