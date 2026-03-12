import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <h1 className="text-4xl font-bold">CLP Loyalty Card</h1>
      <p className="mt-3 max-w-md text-gray-500">
        Christian Life Program attendance tracking, points, badges, and rewards — all in one place.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          href="/dashboard"
          className="rounded-xl border px-8 py-4 text-center transition hover:border-blue-300 hover:bg-blue-50"
        >
          <h2 className="font-semibold">Dashboard</h2>
          <p className="mt-1 text-sm text-gray-500">View your points, badges &amp; rewards</p>
        </Link>

        <Link
          href="/leaderboard"
          className="rounded-xl border px-8 py-4 text-center transition hover:border-blue-300 hover:bg-blue-50"
        >
          <h2 className="font-semibold">Leaderboard</h2>
          <p className="mt-1 text-sm text-gray-500">See who&apos;s leading the program</p>
        </Link>
      </div>
    </div>
  );
}
