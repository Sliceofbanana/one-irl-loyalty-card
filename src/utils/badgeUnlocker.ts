import type { Badge } from '@/generated/prisma/client';

/** Data needed to evaluate badge unlock eligibility. */
interface BadgeUnlockContext {
  totalPoints: number;
  totalSessions: number;
}

/**
 * Determine which badges from `allBadges` the user qualifies for
 * but hasn't unlocked yet.
 *
 * @param allBadges - Every badge defined in the system.
 * @param unlockedBadgeIds - IDs of badges the user already owns.
 * @param context - Current points and session counts.
 * @returns Array of newly eligible badges.
 */
export function getNewlyEligibleBadges(
  allBadges: Badge[],
  unlockedBadgeIds: Set<string>,
  context: BadgeUnlockContext,
): Badge[] {
  return allBadges.filter((badge) => {
    // Skip badges the user already has
    if (unlockedBadgeIds.has(badge.id)) return false;

    // Check point threshold
    const meetsPoints = context.totalPoints >= badge.requiredPoints;

    // Check session threshold
    const meetsSessions = context.totalSessions >= badge.requiredSessions;

    return meetsPoints && meetsSessions;
  });
}
