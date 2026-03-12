import { NextRequest, NextResponse } from 'next/server';
import { rewardService } from '@/services/rewardService';

/**
 * GET /api/rewards
 * Returns all available rewards.
 */
export async function GET() {
  try {
    const rewards = await rewardService.getAvailableRewards();
    return NextResponse.json({ rewards });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/**
 * POST /api/rewards
 * Claim a reward for a user.
 * Body: { userId: string, rewardId: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { userId: string; rewardId: string };

    if (!body.userId || !body.rewardId) {
      return NextResponse.json({ error: 'userId and rewardId are required' }, { status: 400 });
    }

    const claimed = await rewardService.claimReward(body.userId, body.rewardId);
    return NextResponse.json(claimed, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';

    if (message === 'Reward not found') {
      return NextResponse.json({ error: message }, { status: 404 });
    }
    if (message === 'Reward is out of stock' || message.startsWith('Insufficient points')) {
      return NextResponse.json({ error: message }, { status: 400 });
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
