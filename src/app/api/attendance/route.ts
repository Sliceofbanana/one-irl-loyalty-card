import { NextRequest, NextResponse } from 'next/server';
import { attendanceService } from '@/services/attendanceService';
import type { RecordAttendanceInput } from '@/types/attendance';

/**
 * POST /api/attendance
 * Records attendance for a user in a session.
 * Body: { userId: string, sessionId: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as RecordAttendanceInput;

    // Basic input validation
    if (!body.userId || !body.sessionId) {
      return NextResponse.json({ error: 'userId and sessionId are required' }, { status: 400 });
    }

    const result = await attendanceService.recordAttendance(body.userId, body.sessionId);

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';

    // Map known business errors to appropriate status codes
    if (message === 'Session not found') {
      return NextResponse.json({ error: message }, { status: 404 });
    }
    if (message === 'Session is no longer active' || message === 'Already checked in to this session') {
      return NextResponse.json({ error: message }, { status: 409 });
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
