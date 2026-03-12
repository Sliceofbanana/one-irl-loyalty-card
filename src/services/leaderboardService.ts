import { pointsRepository } from '@/repositories/pointsRepository';
import { badgeRepository } from '@/repositories/badgeRepository';
import { userRepository } from '@/repositories/userRepository';
import type { LeaderboardEntry, LeaderboardResponse } from '@/types/leaderboard';

/**
 * Service for building the leaderboard.
 */
export const leaderboardService = {
  /**
   * Build the full leaderboard sorted by total points descending.
   * Includes badge count per user.
   */
  async getLeaderboard(): Promise<LeaderboardResponse> {
    // Get aggregated point totals per user
    const pointData = await pointsRepository.getLeaderboardData();

    // Build enriched entries with user names and badge counts
    const entries: LeaderboardEntry[] = await Promise.all(
      pointData.map(async (row, index) => {
        const user = await userRepository.findById(row.userId);
        const unlockedIds = await badgeRepository.getUnlockedBadgeIds(row.userId);

        return {
          rank: index + 1,
          userId: row.userId,
          userName: user?.name ?? 'Unknown',
          totalPoints: row._sum.points ?? 0,
          badgeCount: unlockedIds.size,
        };
      }),
    );

    return { entries, total: entries.length };
  },
};
