import LeaderboardTable from '@/components/LeaderboardTable';

export const metadata = {
  title: 'Leaderboard | CLP Loyalty',
};

export default function LeaderboardPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Leaderboard</h1>
      <LeaderboardTable />
    </div>
  );
}
