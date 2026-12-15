import { NextRequest, NextResponse } from '../../../http/nextCompat.ts';
import { verifyAndProcessUnsubscribe } from '../../../email/emailService.ts';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const email = url.searchParams.get('email') || '';
  const token = url.searchParams.get('token') || '';
  const ok = verifyAndProcessUnsubscribe(email, token);

  const baseUrl = (process.env.FRONTEND_URL || 'https://spanyx.in').replace(/\/+$/, '');
  const logoUrl = (process.env.EMAIL_LOGO_URL || '').trim() || `${baseUrl}/logos/logo.webp`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${ok ? 'Unsubscribed — SPANYX' : 'Invalid Link — SPANYX'}</title>
</head>
<body style="margin:0; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#f8fafc; color:#14213D; display:flex; align-items:center; justify-content:center; min-height:100vh; padding:24px;">
  <div style="max-width:460px; width:100%; background:#ffffff; border:1px solid #e5e7eb; border-radius:10px; padding:32px; text-align:left;">
    <img src="${logoUrl}" alt="SPANYX" width="104" style="display:block; margin-bottom:20px;" />
    <h1 style="margin:0 0 10px; font-size:20px; color:#14213D;">
      ${ok ? 'You have been unsubscribed.' : 'Invalid unsubscribe request.'}
    </h1>
    <p style="margin:0 0 20px; font-size:14.5px; line-height:1.6; color:#5B6472;">
      ${
        ok
          ? 'You will no longer receive marketing or newsletter emails from SPANYX. Direct responses to active project inquiries remain unaffected.'
          : 'This unsubscribe link is invalid or expired. Please email spanyx.ai@gmail.com if you need assistance.'
      }
    </p>
    <a href="https://spanyx.in" style="display:inline-block; padding:10px 18px; border-radius:6px; background:#1D5CFF; color:#ffffff; text-decoration:none; font-size:13.5px; font-weight:600;">
      Return to SPANYX
    </a>
  </div>
</body>
</html>`;

  return new NextResponse(html, {
    status: ok ? 200 : 400,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const ok = verifyAndProcessUnsubscribe(body?.email || '', body?.token || '');
    return NextResponse.json({ success: ok }, { status: ok ? 200 : 400 });
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
