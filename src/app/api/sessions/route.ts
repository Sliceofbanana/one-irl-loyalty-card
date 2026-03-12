import { NextRequest, NextResponse } from 'next/server';
import { sessionRepository } from '@/repositories/sessionRepository';

/**
 * GET /api/sessions
 * Returns all CLP sessions.
 */
export async function GET() {
  try {
    const sessions = await sessionRepository.findAll();
    return NextResponse.json({ sessions });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/**
 * POST /api/sessions
 * Create a new CLP session with an auto-generated QR code.
 * Body: { title: string, date: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { title: string; date: string };

    if (!body.title || !body.date) {
      return NextResponse.json({ error: 'title and date are required' }, { status: 400 });
    }

    const session = await sessionRepository.create(body.title, new Date(body.date));
    return NextResponse.json(session, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
