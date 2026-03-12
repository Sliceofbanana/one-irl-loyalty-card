import { prisma } from '@/lib/prisma';
import type { Role } from '@/generated/prisma/client';
import type { CreateUserInput } from '@/types/user';

/**
 * Repository for User-related database operations.
 * All Prisma queries for Users are centralised here.
 */
export const userRepository = {
  /** Find a user by their unique ID. */
  async findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },

  /** Find a user by email address. */
  async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  /** Create a new user record. */
  async create(data: CreateUserInput) {
    return prisma.user.create({ data });
  },

  /** List all users, optionally filtered by role. */
  async findAll(role?: Role) {
    return prisma.user.findMany({
      where: role ? { role } : undefined,
      orderBy: { name: 'asc' },
    });
  },

  /** Update a user's profile fields. */
  async update(id: string, data: Partial<Pick<CreateUserInput, 'name' | 'email' | 'role'>>) {
    return prisma.user.update({ where: { id }, data });
  },
};
