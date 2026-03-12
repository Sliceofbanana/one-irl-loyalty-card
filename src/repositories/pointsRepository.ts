import { prisma } from '@/lib/prisma';

/**
 * Repository for PointLog-related database operations.
 */
export const pointsRepository = {
  /** Create a point log entry. */
  async create(userId: string, points: number, reason: string) {
    return prisma.pointLog.create({
      data: { userId, points, reason },
    });
  },

  /** Sum all points for a given user. */
  async getTotalPoints(userId: string): Promise<number> {
    const result = await prisma.pointLog.aggregate({
      where: { userId },
      _sum: { points: true },
    });
    return result._sum.points ?? 0;
  },

  /** Get point history for a user. */
  async findByUser(userId: string) {
    return prisma.pointLog.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  },

  /**
   * Get aggregated totals for every user, sorted descending.
   * Used for leaderboard construction.
   */
  async getLeaderboardData() {
    return prisma.pointLog.groupBy({
      by: ['userId'],
      _sum: { points: true },
      orderBy: { _sum: { points: 'desc' } },
    });
  },
};
