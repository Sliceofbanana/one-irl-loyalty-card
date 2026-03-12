/** A single row in the leaderboard. */
export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  totalPoints: number;
  badgeCount: number;
}

/** Response shape for the leaderboard API. */
export interface LeaderboardResponse {
  entries: LeaderboardEntry[];
  total: number;
}
