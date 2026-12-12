import { NextRequest, NextResponse } from '../../../../http/nextCompat.ts';
import {
  authenticateAdmin,
  checkRateLimit,
  getClientIp,
  ADMIN_COOKIE_NAME,
  SESSION_EXPIRY_DAYS,
} from '../../../../auth/index.ts';

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req);
    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many failed login attempts. Please try again in 15 minutes.' },
        { status: 429, headers: { 'Retry-After': '900' } }
      );
    }

    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    const userAgent = req.headers.get('user-agent') || 'Unknown';

    const result = await authenticateAdmin(email.trim().toLowerCase(), password, clientIp, userAgent);

    if (!result.success || !result.token) {
      return NextResponse.json({ error: result.error }, { status: 401 });
    }

    const response = NextResponse.json({
      success: true,
      admin: result.admin,
    });

    const isHttps =
      req.headers.get('x-forwarded-proto')?.split(',')[0].trim() === 'https' ||
      req.url.startsWith('https://');

    // Set HTTP-only session cookie (Secure automatically enforced when behind HTTPS)
    response.cookies.set(ADMIN_COOKIE_NAME, result.token, {
      httpOnly: true,
      secure: isHttps,
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_EXPIRY_DAYS * 24 * 60 * 60,
    });

    return response;
  } catch (err: any) {
    console.error('Admin login error:', err);
    return NextResponse.json({ error: 'Internal server error during login.' }, { status: 500 });
  }
}

