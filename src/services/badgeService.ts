import { badgeRepository } from '@/repositories/badgeRepository';
import { pointsRepository } from '@/repositories/pointsRepository';
import { attendanceRepository } from '@/repositories/attendanceRepository';
import { getNewlyEligibleBadges } from '@/utils/badgeUnlocker';
import type { Badge } from '@/generated/prisma/client';

/**
 * Service for badge evaluation and awarding.
 */
export const badgeService = {
  /**
   * Evaluate a user's eligibility for new badges and award them.
   * @returns Array of newly awarded Badge objects.
   */
  async checkAndAwardBadges(userId: string): Promise<Badge[]> {
    // Gather current stats
    const [totalPoints, totalSessions, allBadges, unlockedIds] = await Promise.all([
      pointsRepository.getTotalPoints(userId),
      attendanceRepository.countByUser(userId),
      badgeRepository.findAll(),
      badgeRepository.getUnlockedBadgeIds(userId),
    ]);

    // Determine which new badges the user qualifies for
    const newBadges = getNewlyEligibleBadges(allBadges, unlockedIds, {
      totalPoints,
      totalSessions,
    });

    if (newBadges.length === 0) return [];

    // Award all newly eligible badges
    await badgeRepository.awardBadges(
      userId,
      newBadges.map((b) => b.id),
    );

    return newBadges;
  },

  /** Get all badges a user has unlocked. */
  async getUserBadges(userId: string) {
    return badgeRepository.getUserBadges(userId);
  },

  /** Get all available badges in the system. */
  async getAllBadges() {
    return badgeRepository.findAll();
  },
};
