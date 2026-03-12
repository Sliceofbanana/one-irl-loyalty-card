'use client';

import { useState } from 'react';
import type { AttendanceResult } from '@/types/attendance';

interface AttendanceFormProps {
  /** Pre-filled session ID from the QR code scan. */
  sessionId: string;
  /** Pre-filled user ID (from auth context). */
  userId: string;
}

/**
 * Form component for recording attendance after scanning a QR code.
 * Displays a confirmation button and shows the result (points + badges).
 */
export default function AttendanceForm({ sessionId, userId }: AttendanceFormProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AttendanceResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, sessionId }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error: string };
        throw new Error(data.error);
      }

      const data = (await response.json()) as AttendanceResult;
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to record attendance');
    } finally {
      setLoading(false);
    }
  }

  // Show result after successful check-in
  if (result) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center">
        <h2 className="mb-2 text-2xl font-bold text-green-800">Checked In!</h2>
        <p className="text-green-700">You earned {result.pointsAwarded} points</p>
        {result.newBadges.length > 0 && (
          <div className="mt-4">
            <p className="font-semibold text-green-800">New Badges Unlocked:</p>
            <ul className="mt-1 space-y-1">
              {result.newBadges.map((badge) => (
                <li key={badge} className="text-green-600">
                  🏅 {badge}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4 rounded-xl border p-6">
      <h2 className="text-xl font-bold">Confirm Attendance</h2>
      <p className="text-sm text-gray-500">Session: {sessionId}</p>

      {error && <p className="rounded bg-red-50 p-2 text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Recording...' : 'Check In'}
      </button>
    </form>
  );
}
