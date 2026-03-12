import { prisma } from '@/lib/prisma';

/**
 * Repository for Attendance-related database operations.
 */
export const attendanceRepository = {
  /** Check if a user has already checked in to a session. */
  async findByUserAndSession(userId: string, sessionId: string) {
    return prisma.attendance.findUnique({
      where: { userId_sessionId: { userId, sessionId } },
    });
  },

  /** Create an attendance record. */
  async create(userId: string, sessionId: string) {
    return prisma.attendance.create({
      data: { userId, sessionId },
    });
  },

  /** Count how many sessions a user has attended. */
  async countByUser(userId: string) {
    return prisma.attendance.count({ where: { userId } });
  },

  /** Get all attendees for a given session. */
  async findBySession(sessionId: string) {
    return prisma.attendance.findMany({
      where: { sessionId },
      include: { user: true },
      orderBy: { createdAt: 'asc' },
    });
  },

  /** Get all attendance records for a user. */
  async findByUser(userId: string) {
    return prisma.attendance.findMany({
      where: { userId },
      include: { session: true },
      orderBy: { createdAt: 'desc' },
    });
  },
};
