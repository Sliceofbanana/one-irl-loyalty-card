import { rewardRepository } from '@/repositories/rewardRepository';
import { pointsRepository } from '@/repositories/pointsRepository';

/**
 * Service for reward browsing and claiming.
 */
export const rewardService = {
  /** Get all available rewards. */
  async getAvailableRewards() {
    return rewardRepository.findAll();
  },

  /**
   * Claim a reward for a user.
   * Validates that the user has enough points and the reward is in stock.
   * @throws Error if insufficient points or out of stock.
   */
  async claimReward(userId: string, rewardId: string) {
    const reward = await rewardRepository.findById(rewardId);
    if (!reward) {
      throw new Error('Reward not found');
    }

    if (reward.stock <= 0) {
      throw new Error('Reward is out of stock');
    }

    // Verify user has sufficient points
    const totalPoints = await pointsRepository.getTotalPoints(userId);
    if (totalPoints < reward.pointsCost) {
      throw new Error(`Insufficient points. Need ${reward.pointsCost}, have ${totalPoints}`);
    }

    // Deduct points
    await pointsRepository.create(userId, -reward.pointsCost, `Claimed reward: ${reward.name}`);

    // Claim the reward (decrements stock in a transaction)
    return rewardRepository.claimReward(userId, rewardId);
  },

  /** Get all rewards a user has claimed. */
  async getUserRewards(userId: string) {
    return rewardRepository.getUserRewards(userId);
  },
};
