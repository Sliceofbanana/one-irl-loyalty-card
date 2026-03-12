'use client';

import { useEffect, useState, useCallback } from 'react';
import BadgeCard from '@/components/BadgeCard';
import RewardCard from '@/components/RewardCard';

/** Shape of a user badge returned by the badges API. */
interface UserBadgeData {
  id: string;
  unlockedAt: string;
  badge: {
    id: string;
    name: string;
    description: string;
    iconUrl: string | null;
  };
}

/** Shape of a reward returned by the rewards API. */
interface RewardData {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  stock: number;
}

// TODO: Replace with real user ID from auth
const DEMO_USER_ID = 'demo-user-id';

export default function DashboardPage() {
  const [badges, setBadges] = useState<UserBadgeData[]>([]);
  const [rewards, setRewards] = useState<RewardData[]>([]);
  const [userPoints, setUserPoints] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [badgeRes, rewardRes] = await Promise.all([
        fetch(`/api/badges?userId=${DEMO_USER_ID}`),
        fetch('/api/rewards'),
      ]);

      const badgeData = (await badgeRes.json()) as { badges: UserBadgeData[] };
      const rewardData = (await rewardRes.json()) as { rewards: RewardData[] };

      setBadges(badgeData.badges ?? []);
      setRewards(rewardData.rewards ?? []);

      // Calculate user points from badge count as a rough proxy
      // In production, add a dedicated user points API
      setUserPoints((badgeData.badges?.length ?? 0) * 10);
    } catch {
      // Fail gracefully
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  async function handleClaim(rewardId: string) {
    try {
      const res = await fetch('/api/rewards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: DEMO_USER_ID, rewardId }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error: string };
        alert(data.error);
        return;
      }

      // Refresh data after claiming
      void fetchData();
    } catch {
      alert('Failed to claim reward');
    }
  }

  if (loading) {
    return <p className="py-16 text-center text-gray-500">Loading dashboard...</p>;
  }

  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-1 text-gray-500">Your CLP loyalty overview</p>
        <p className="mt-2 text-lg">
          Total Points: <span className="font-bold text-blue-600">{userPoints}</span>
        </p>
      </section>

      {/* Badges section */}
      <section>
        <h2 className="mb-4 text-xl font-semibold">Your Badges</h2>
        {badges.length === 0 ? (
          <p className="text-gray-400">No badges unlocked yet. Keep attending sessions!</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {badges.map((ub) => (
              <BadgeCard
                key={ub.id}
                name={ub.badge.name}
                description={ub.badge.description}
                iconUrl={ub.badge.iconUrl}
                unlockedAt={ub.unlockedAt}
              />
            ))}
          </div>
        )}
      </section>

      {/* Rewards section */}
      <section>
        <h2 className="mb-4 text-xl font-semibold">Available Rewards</h2>
        {rewards.length === 0 ? (
          <p className="text-gray-400">No rewards available at this time.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rewards.map((reward) => (
              <RewardCard
                key={reward.id}
                name={reward.name}
                description={reward.description}
                pointsCost={reward.pointsCost}
                stock={reward.stock}
                userPoints={userPoints}
                onClaim={() => handleClaim(reward.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
