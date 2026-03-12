import { pointsRepository } from '@/repositories/pointsRepository';
import { getAttendancePoints } from '@/utils/calculatePoints';

/**
 * Service for point-related operations.
 */
export const pointsService = {
  /**
   * Award standard attendance points to a user.
   * @returns Number of points awarded.
   */
  async awardAttendancePoints(userId: string): Promise<number> {
    const points = getAttendancePoints();
    await pointsRepository.create(userId, points, 'Session attendance');
    return points;
  },

  /** Get a user's total accumulated points. */
  async getUserTotalPoints(userId: string): Promise<number> {
    return pointsRepository.getTotalPoints(userId);
  },

  /** Get full point history for a user. */
  async getPointHistory(userId: string) {
    return pointsRepository.findByUser(userId);
  },
};
