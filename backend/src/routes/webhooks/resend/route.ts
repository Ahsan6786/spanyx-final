import crypto from 'node:crypto';
import { NextRequest, NextResponse } from '../../../http/nextCompat.ts';
import { applyResendWebhookEvent } from '../../../email/emailService.ts';

function verifySvixSignature(
  payload: string,
  headers: Headers,
  secret: string
): boolean {
  const svixId = headers.get('svix-id');
  const svixTimestamp = headers.get('svix-timestamp');
  const svixSignature = headers.get('svix-signature');
  if (!svixId || !svixTimestamp || !svixSignature) return false;

  const secretKey = secret.startsWith('whsec_') ? secret.slice(6) : secret;
  const keyBytes = Buffer.from(secretKey, 'base64');
  const signedContent = `${svixId}.${svixTimestamp}.${payload}`;
  const expected = crypto
    .createHmac('sha256', keyBytes)
    .update(signedContent)
    .digest('base64');

  const signatures = svixSignature.split(' ').map((s) => s.replace(/^v1,/, ''));
  return signatures.some((sig) => {
    try {
      return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
    } catch {
      return false;
    }
  });
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const webhookSecret = (process.env.RESEND_WEBHOOK_SECRET || '').trim();

    if (process.env.NODE_ENV === 'production' && !webhookSecret) {
      return NextResponse.json(
        { error: 'Webhook signature verification is not configured' },
        { status: 503 }
      );
    }

    if (webhookSecret && !verifySvixSignature(rawBody, req.headers, webhookSecret)) {
      return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 401 });
    }

    const event = JSON.parse(rawBody);
    const result = applyResendWebhookEvent(event);
    return NextResponse.json({ success: true, ...result });
  } catch {
    return NextResponse.json({ error: 'Invalid webhook payload' }, { status: 400 });
  }
}
