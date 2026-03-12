import { prisma } from '@/lib/prisma';
import { v4 as uuidv4 } from 'uuid';

/**
 * Repository for Session database operations.
 */
export const sessionRepository = {
  /** Create a new CLP session with a unique QR code. */
  async create(title: string, date: Date) {
    const qrCode = uuidv4();
    return prisma.session.create({
      data: { title, date, qrCode },
    });
  },

  /** Find a session by its unique QR code value. */
  async findByQrCode(qrCode: string) {
    return prisma.session.findUnique({ where: { qrCode } });
  },

  /** Find a session by ID. */
  async findById(id: string) {
    return prisma.session.findUnique({ where: { id } });
  },

  /** Get all sessions, ordered by date descending. */
  async findAll() {
    return prisma.session.findMany({ orderBy: { date: 'desc' } });
  },

  /** Deactivate a session (e.g., after it ends). */
  async deactivate(id: string) {
    return prisma.session.update({
      where: { id },
      data: { isActive: false },
    });
  },
};
