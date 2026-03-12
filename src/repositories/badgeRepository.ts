import { prisma } from '@/lib/prisma';
import type { PrismaClient } from '@/generated/prisma/client';

/**
 * Repository for Badge and UserBadge database operations.
 */
export const badgeRepository = {
  /** Get all badge definitions. */
  async findAll() {
    return prisma.badge.findMany({ orderBy: { requiredPoints: 'asc' } });
  },

  /** Get IDs of badges a user has already unlocked. */
  async getUnlockedBadgeIds(userId: string): Promise<Set<string>> {
    const rows = await prisma.userBadge.findMany({
      where: { userId },
      select: { badgeId: true },
    });
    return new Set(rows.map((r) => r.badgeId));
  },

  /** Award badges to a user (bulk insert). */
  async awardBadges(userId: string, badgeIds: string[]) {
    if (badgeIds.length === 0) return [];

    return prisma.userBadge.createManyAndReturn({
      data: badgeIds.map((badgeId) => ({ userId, badgeId })),
    });
  },

  /** Get all badges a user has unlocked, including badge details. */
  async getUserBadges(userId: string) {
    return prisma.userBadge.findMany({
      where: { userId },
      include: { badge: true },
      orderBy: { unlockedAt: 'desc' },
    });
  },
};
