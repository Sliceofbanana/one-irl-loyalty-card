import { prisma } from '@/lib/prisma';
import type { PrismaClient } from '@/generated/prisma/client';

// Transaction client type for Prisma interactive transactions
type TransactionClient = Parameters<Parameters<PrismaClient['$transaction']>[0]>[0];

/**
 * Repository for Reward and UserReward database operations.
 */
export const rewardRepository = {
  /** Get all available rewards. */
  async findAll() {
    return prisma.reward.findMany({ orderBy: { pointsCost: 'asc' } });
  },

  /** Find a reward by ID. */
  async findById(id: string) {
    return prisma.reward.findUnique({ where: { id } });
  },

  /**
   * Claim a reward: create UserReward record and decrement stock.
   * Wrapped in a transaction for atomicity.
   */
  async claimReward(userId: string, rewardId: string) {
    return prisma.$transaction(async (tx: TransactionClient) => {
      // Decrement stock
      const reward = await tx.reward.update({
        where: { id: rewardId },
        data: { stock: { decrement: 1 } },
      });

      if (reward.stock < 0) {
        throw new Error('Reward is out of stock');
      }

      // Create claim record
      return tx.userReward.create({
        data: { userId, rewardId },
      });
    });
  },

  /** Get all rewards claimed by a user. */
  async getUserRewards(userId: string) {
    return prisma.userReward.findMany({
      where: { userId },
      include: { reward: true },
      orderBy: { claimedAt: 'desc' },
    });
  },
};
