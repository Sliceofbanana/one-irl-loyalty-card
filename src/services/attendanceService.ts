import { attendanceRepository } from '@/repositories/attendanceRepository';
import { pointsService } from '@/services/pointsService';
import { badgeService } from '@/services/badgeService';
import { sessionRepository } from '@/repositories/sessionRepository';
import type { AttendanceResult } from '@/types/attendance';

/**
 * Service responsible for the full attendance workflow:
 * 1. Validate session
 * 2. Record attendance
 * 3. Award points
 * 4. Check for badge unlocks
 */
export const attendanceService = {
  /**
   * Record a user's attendance for a session and trigger downstream effects.
   * @throws Error if session is invalid/inactive or user already checked in.
   */
  async recordAttendance(userId: string, sessionId: string): Promise<AttendanceResult> {
    // 1. Validate that the session exists and is active
    const session = await sessionRepository.findById(sessionId);
    if (!session) {
      throw new Error('Session not found');
    }
    if (!session.isActive) {
      throw new Error('Session is no longer active');
    }

    // 2. Check for duplicate attendance
    const existing = await attendanceRepository.findByUserAndSession(userId, sessionId);
    if (existing) {
      throw new Error('Already checked in to this session');
    }

    // 3. Create attendance record
    const attendance = await attendanceRepository.create(userId, sessionId);

    // 4. Award points for attending
    const pointsAwarded = await pointsService.awardAttendancePoints(userId);

    // 5. Check if user unlocked any new badges
    const newBadges = await badgeService.checkAndAwardBadges(userId);

    return {
      attendanceId: attendance.id,
      pointsAwarded,
      newBadges: newBadges.map((b) => b.name),
    };
  },

  /** Get all attendance records for a specific user. */
  async getUserAttendance(userId: string) {
    return attendanceRepository.findByUser(userId);
  },

  /** Get all attendees for a session. */
  async getSessionAttendees(sessionId: string) {
    return attendanceRepository.findBySession(sessionId);
  },
};
