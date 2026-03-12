'use client';

import { useEffect, useState } from 'react';
import type { LeaderboardEntry, LeaderboardResponse } from '@/types/leaderboard';

/**
 * Displays the CLP leaderboard in a sorted table.
 * Fetches data client-side from the leaderboard API.
 */
export default function LeaderboardTable() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeaderboard() {
      try {
        const res = await fetch('/api/leaderboard');
        const data = (await res.json()) as LeaderboardResponse;
        setEntries(data.entries);
      } catch {
        // Silently fail; table will show empty state
      } finally {
        setLoading(false);
      }
    }

    void fetchLeaderboard();
  }, []);

  if (loading) {
    return <p className="py-8 text-center text-gray-500">Loading leaderboard...</p>;
  }

  if (entries.length === 0) {
    return <p className="py-8 text-center text-gray-500">No leaderboard data yet.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-600">
          <tr>
            <th className="px-4 py-3">Rank</th>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3 text-right">Points</th>
            <th className="px-4 py-3 text-right">Badges</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.userId} className="border-t hover:bg-gray-50">
              <td className="px-4 py-3 font-medium">{entry.rank}</td>
              <td className="px-4 py-3">{entry.userName}</td>
              <td className="px-4 py-3 text-right font-semibold">{entry.totalPoints}</td>
              <td className="px-4 py-3 text-right">{entry.badgeCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
