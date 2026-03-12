import { NextResponse } from 'next/server';
import { leaderboardService } from '@/services/leaderboardService';

/**
 * GET /api/leaderboard
 * Returns the full leaderboard sorted by total points descending.
 */
export async function GET() {
  try {
    const leaderboard = await leaderboardService.getLeaderboard();
    return NextResponse.json(leaderboard);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
