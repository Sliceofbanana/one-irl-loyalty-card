import AttendanceForm from '@/components/AttendanceForm';

interface AttendancePageProps {
  searchParams: Promise<{ session?: string }>;
}

/**
 * Attendance page — users land here after scanning a QR code.
 * The session ID is passed via the `?session=` query parameter.
 */
export default async function AttendancePage({ searchParams }: AttendancePageProps) {
  const { session: sessionId } = await searchParams;

  if (!sessionId) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold">Invalid QR Code</h1>
        <p className="mt-2 text-gray-500">
          Please scan a valid session QR code to record your attendance.
        </p>
      </div>
    );
  }

  // TODO: Replace with real user ID from auth context
  const userId = 'demo-user-id';

  return (
    <div className="py-8">
      <h1 className="mb-6 text-center text-2xl font-bold">Record Attendance</h1>
      <AttendanceForm sessionId={sessionId} userId={userId} />
    </div>
  );
}
