import { NextRequest, NextResponse } from '../../../../http/nextCompat.ts';
import { revokeAdminSession, ADMIN_COOKIE_NAME } from '../../../../auth/index.ts';

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (token) {
      revokeAdminSession(token);
    }

    const response = NextResponse.json({ success: true, message: 'Logged out successfully.' });
    response.cookies.delete(ADMIN_COOKIE_NAME);
    return response;
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to logout.' }, { status: 500 });
  }
}

