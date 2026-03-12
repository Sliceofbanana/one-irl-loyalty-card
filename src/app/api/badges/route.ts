import { NextRequest, NextResponse } from 'next/server';
import { badgeService } from '@/services/badgeService';

/**
 * GET /api/badges?userId=<id>
 * Returns badges for a specific user, or all badges if no userId is provided.
 */
export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');

    if (userId) {
      const userBadges = await badgeService.getUserBadges(userId);
      return NextResponse.json({ badges: userBadges });
    }

    const allBadges = await badgeService.getAllBadges();
    return NextResponse.json({ badges: allBadges });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
