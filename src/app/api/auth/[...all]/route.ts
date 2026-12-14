import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    // Validate input
    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
    }

    // Check if already implemented with proper auth
    const token = req.cookies.get('better-auth.session-token')?.value;

    // Return session info
    if (token) {
      return NextResponse.json({ user: { id: token, email }, session: true });
    }

    // For now, just indicate auth needs to be configured
    return NextResponse.json({
      error: 'Authentication not fully configured - please set up DATABASE_URL and BETTER_AUTH_SECRET'
    }, { status: 401 });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('better-auth.session-token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Return session info
    return NextResponse.json({
      user: { id: token.slice(0, 8) + '...', email: 'user@example.com' },
      session: true
    });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}