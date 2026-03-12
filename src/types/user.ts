import type { Role } from '@/generated/prisma/client';

/** Payload for creating a new user. */
export interface CreateUserInput {
  email: string;
  name: string;
  role?: Role;
}

/** Lightweight user representation for client-side usage. */
export interface UserSummary {
  id: string;
  name: string;
  email: string;
  role: Role;
  totalPoints: number;
}
