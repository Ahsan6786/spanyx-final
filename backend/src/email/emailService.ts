import crypto from 'node:crypto';
import { getDb } from '../db/index.ts';
import { buildContactConfirmationEmail } from './templates/contactConfirmation.ts';
import { renderPersonalizedEmail } from './templates/marketingTemplates.ts';

export type InquiryChannel = 'contact_us' | 'xsearch';

export interface SendLeadConfirmationParams {
  leadId: string;
  name: string;
  email: string;
  subject?: string | null;
  channel: InquiryChannel;
}

export interface EmailDeliveryResult {
  ok: boolean;
  status: 'sent' | 'skipped_duplicate' | 'skipped_invalid' | 'skipped_unconfigured' | 'failed';
  providerId?: string;
  error?: string;
}

export interface SenderIdentityOption {
  name: string;
  email: string;
  label: string;
  isDefault: boolean;
}

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const inFlightOrSentKeys = new Set<string>();

export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\0\u0000-\u001F\u007F]/g, ' ').trim();
}

export function isValidEmailAddress(email: unknown): email is string {
  if (typeof email !== 'string') return false;
  if (/[\r\n\0]/.test(email)) return false;
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  return EMAIL_REGEX.test(trimmed);
}

export function getConfiguredSenderIdentities(): {
  identities: SenderIdentityOption[];
  activeDefaultEmail: string;
  domainVerifiedHint: boolean;
} {
  const envFrom = sanitizeHeaderValue(process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev');
  const isSpanyxDomain = envFrom.toLowerCase().endsWith('@spanyx.in');

  const identities: SenderIdentityOption[] = [
    {
      name: 'SPANYX',
      email: 'hello@spanyx.in',
      label: 'SPANYX <hello@spanyx.in>',
      isDefault: envFrom.toLowerCase() === 'hello@spanyx.in' || isSpanyxDomain,
    },
    {
      name: 'SPANYX Team',
      email: 'team@spanyx.in',
      label: 'SPANYX Team <team@spanyx.in>',
      isDefault: envFrom.toLowerCase() === 'team@spanyx.in',
    },
    {
      name: 'SPANYX Updates',
      email: 'updates@spanyx.in',
      label: 'SPANYX Updates <updates@spanyx.in>',
      isDefault: envFrom.toLowerCase() === 'updates@spanyx.in',
    },
  ];

  if (!isSpanyxDomain && envFrom) {
    identities.push({
      name: sanitizeHeaderValue(process.env.RESEND_FROM_NAME || 'SPANYX') || 'SPANYX',
      email: envFrom,
      label: `SPANYX Sandbox <${envFrom}>`,
      isDefault: true,
    });
  }

  return {
    identities,
    activeDefaultEmail: isSpanyxDomain ? 'hello@spanyx.in' : envFrom,
    domainVerifiedHint: isSpanyxDomain,
  };
}

export function getOrCreateUnsubscribeToken(email: string): string {
  const db = getDb();
  const normalized = email.trim().toLowerCase();
  const secret = process.env.ADMIN_JWT_SECRET || process.env.RESEND_API_KEY || 'spanyx-unsub-salt';
  return crypto.createHmac('sha256', secret).update(normalized).digest('hex').slice(0, 32);
}

export function verifyAndProcessUnsubscribe(email: string, token: string): boolean {
  const normalized = (email || '').trim().toLowerCase();
  if (!isValidEmailAddress(normalized) || !token) return false;
  const expected = getOrCreateUnsubscribeToken(normalized);
  if (token !== expected) return false;

  suppressEmailAddress(normalized, 'unsubscribed', 'unsubscribe_link', token);
  return true;
}

export function suppressEmailAddress(
  email: string,
  reason: 'unsubscribed' | 'bounced' | 'complained' | 'manual',
  source = 'admin',
  token?: string
): void {
  const db = getDb();
  const normalized = email.trim().toLowerCase();
  if (!isValidEmailAddress(normalized)) return;
  const now = new Date().toISOString();
  const finalToken = token || getOrCreateUnsubscribeToken(normalized);

  db.prepare(`
    INSERT INTO email_suppressions (email, reason, source, token, created_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(email) DO UPDATE SET
      reason = excluded.reason,
      source = excluded.source
  `).run(normalized, reason, source, finalToken, now);

  db.prepare(`
    UPDATE communication_contacts
    SET marketing_consent = 0,
        is_suppressed = 1,
        suppression_reason = ?,
        unsubscribed_at = COALESCE(unsubscribed_at, ?),
        updated_at = ?
    WHERE email = ?
  `).run(reason, now, now, normalized);
}

export function unsuppressEmailAddress(email: string): void {
  const db = getDb();
  const normalized = email.trim().toLowerCase();
  if (!isValidEmailAddress(normalized)) return;
  const now = new Date().toISOString();

  db.prepare(`DELETE FROM email_suppressions WHERE email = ?`).run(normalized);
  db.prepare(`
    UPDATE communication_contacts
    SET marketing_consent = 1,
        is_suppressed = 0,
        suppression_reason = NULL,
        unsubscribed_at = NULL,
        updated_at = ?
    WHERE email = ?
  `).run(now, normalized);
}

async function postToResendWithRetry(
  apiKey: string,
  payload: Record<string, unknown>,
  idempotencyKey: string
): Promise<{ ok: boolean; statusCode: number; providerId?: string; error?: string }> {
  const maxAttempts = 2;
  let lastError = 'Unknown delivery error';
  let lastStatus = 0;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });

      lastStatus = res.status;
      const body = (await res.json().catch(() => null)) as { id?: string; message?: string } | null;

      if (res.ok && body?.id) {
        return { ok: true, statusCode: res.status, providerId: body.id };
      }

      lastError = body?.message || `HTTP ${res.status}`;

      if (res.status >= 400 && res.status < 500 && res.status !== 429) {
        return { ok: false, statusCode: res.status, error: lastError };
      }
    } catch (err: any) {
      lastError = err?.name === 'TimeoutError' ? 'Request timed out' : 'Network error';
    }

    if (attempt < maxAttempts) {
      await new Promise((r) => setTimeout(r, 700));
    }
  }

  return { ok: false, statusCode: lastStatus, error: lastError };
}

export async function sendLeadConfirmationEmail(
  params: SendLeadConfirmationParams
): Promise<EmailDeliveryResult> {
  const leadId = sanitizeHeaderValue(params.leadId || '');
  const cleanName = sanitizeHeaderValue(params.name || '') || 'there';
  const rawEmail = typeof params.email === 'string' ? params.email.trim().toLowerCase() : '';
  const fallbackSubject =
    params.channel === 'xsearch' ? 'X Search Inquiry' : 'Contact Us Inquiry';
  const cleanSubject = sanitizeHeaderValue(params.subject || '') || fallbackSubject;

  if (!leadId || !isValidEmailAddress(rawEmail)) {
    return { ok: false, status: 'skipped_invalid', error: 'Invalid recipient email or lead ID' };
  }

  const dedupeKey = `${leadId}:${rawEmail}`;
  if (inFlightOrSentKeys.has(dedupeKey)) {
    return { ok: false, status: 'skipped_duplicate' };
  }
  inFlightOrSentKeys.add(dedupeKey);

  try {
    const db = getDb();
    const existing = db
      .prepare(`SELECT id, status, resend_email_id FROM email_logs WHERE lead_id = ?`)
      .get(leadId) as { id: string; status: string; resend_email_id: string | null } | undefined;

    if (existing && existing.status === 'sent') {
      return {
        ok: true,
        status: 'skipped_duplicate',
        providerId: existing.resend_email_id || undefined,
      };
    }

    const apiKey = (process.env.RESEND_API_KEY || '').trim();
    const fromEmail = sanitizeHeaderValue(
      process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'
    );
    const fromName = sanitizeHeaderValue(process.env.RESEND_FROM_NAME || 'SPANYX') || 'SPANYX';

    if (!apiKey || !fromEmail || !isValidEmailAddress(fromEmail)) {
      console.warn(`[emailService] Resend not configured for lead ${leadId} (${params.channel})`);
      return { ok: false, status: 'skipped_unconfigured', error: 'Resend environment not configured' };
    }

    const rendered = buildContactConfirmationEmail({
      name: cleanName,
      email: rawEmail,
      subject: cleanSubject,
    });

    const now = new Date().toISOString();
    const logId = `el_${crypto.randomUUID().slice(0, 12)}`;

    const res = await postToResendWithRetry(
      apiKey,
      {
        from: `${fromName} <${fromEmail}>`,
        to: [rawEmail],
        reply_to: 'spanyx.ai@gmail.com',
        subject: rendered.subject,
        html: rendered.html,
        text: rendered.text,
      },
      `spanyx-ack-${leadId}`
    );

    const status = res.ok ? 'sent' : 'failed';
    const safeError = res.ok ? null : sanitizeHeaderValue(res.error || 'Delivery failed').slice(0, 240);

    const contactRow = db
      .prepare(`SELECT id FROM communication_contacts WHERE email = ?`)
      .get(rawEmail) as { id: string } | undefined;

    db.prepare(`
      INSERT INTO email_logs (
        id, campaign_id, campaign_name, contact_id, lead_id, recipient_name, recipient_email,
        subject, sender_name, sender_email, email_category, status, resend_email_id,
        error_message, sent_at, updated_at
      ) VALUES (?, NULL, ?, ?, ?, ?, ?, ?, ?, ?, 'transactional', ?, ?, ?, ?, ?)
    `).run(
      logId,
      params.channel === 'xsearch' ? 'XSearch Auto-Acknowledgement' : 'Contact Us Auto-Acknowledgement',
      contactRow?.id || null,
      leadId,
      cleanName,
      rawEmail,
      rendered.subject,
      fromName,
      fromEmail,
      status,
      res.providerId || null,
      safeError,
      now,
      now
    );

    if (res.ok) {
      console.info(`[emailService] Confirmation email sent (${params.channel}, lead=${leadId})`);
      return { ok: true, status: 'sent', providerId: res.providerId };
    }

    inFlightOrSentKeys.delete(dedupeKey);
    console.warn(`[emailService] Confirmation email failed (${params.channel}, lead=${leadId}): ${safeError}`);
    return { ok: false, status: 'failed', error: safeError || 'Delivery failed' };
  } catch {
    inFlightOrSentKeys.delete(dedupeKey);
    console.warn(`[emailService] Unexpected error for lead ${leadId}`);
    return { ok: false, status: 'failed', error: 'Unexpected email service error' };
  }
}

export async function sendCampaignInBackground(campaignId: string): Promise<void> {
  const db = getDb();
  const campaign = db
    .prepare(`SELECT * FROM email_campaigns WHERE id = ?`)
    .get(campaignId) as any;

  if (!campaign) return;

  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const isMarketing = campaign.email_category !== 'transactional';
  const frontendBase = (process.env.FRONTEND_URL || 'https://spanyx.in').replace(/\/+$/, '');

  const recipients = db
    .prepare(`
      SELECT * FROM email_campaign_recipients
      WHERE campaign_id = ? AND status = 'queued'
      ORDER BY id ASC
    `)
    .all(campaignId) as Array<any>;

  let sentCount = campaign.sent_count || 0;
  let failedCount = campaign.failed_count || 0;

  for (const rec of recipients) {
    const email = (rec.recipient_email || '').trim().toLowerCase();
    const now = new Date().toISOString();

    if (!isValidEmailAddress(email)) {
      failedCount++;
      db.prepare(`
        UPDATE email_campaign_recipients SET status = 'failed', error_message = ?, updated_at = ? WHERE id = ?
      `).run('Invalid email address', now, rec.id);
      continue;
    }

    // Enforce suppression / marketing opt-out on marketing campaigns
    if (isMarketing) {
      const suppressed = db
        .prepare(`SELECT reason FROM email_suppressions WHERE email = ?`)
        .get(email) as { reason: string } | undefined;
      const contactOptOut = db
        .prepare(`SELECT marketing_consent, is_suppressed FROM communication_contacts WHERE email = ?`)
        .get(email) as { marketing_consent: number; is_suppressed: number } | undefined;

      if (suppressed || (contactOptOut && (contactOptOut.marketing_consent === 0 || contactOptOut.is_suppressed === 1))) {
        db.prepare(`
          UPDATE email_campaign_recipients SET status = 'suppressed', error_message = ?, updated_at = ? WHERE id = ?
        `).run(suppressed ? `Suppressed (${suppressed.reason})` : 'Unsubscribed from marketing', now, rec.id);
        continue;
      }
    }

    if (!apiKey) {
      failedCount++;
      db.prepare(`
        UPDATE email_campaign_recipients SET status = 'failed', error_message = ?, updated_at = ? WHERE id = ?
      `).run('RESEND_API_KEY not configured', now, rec.id);
      continue;
    }

    let pVars: Record<string, string> = {};
    try {
      pVars = rec.personalization_json ? JSON.parse(rec.personalization_json) : {};
    } catch {
      pVars = {};
    }

    const token = getOrCreateUnsubscribeToken(email);
    const unsubscribeUrl = `${frontendBase}/api/communication/unsubscribe?email=${encodeURIComponent(email)}&token=${token}`;

    const rendered = renderPersonalizedEmail(
      {
        subject: campaign.subject,
        htmlContent: campaign.html_content,
        textContent: campaign.text_content,
      },
      {
        name: pVars.name || rec.recipient_name,
        email,
        company: pVars.company || '',
        subject: pVars.subject || campaign.subject,
        unsubscribeUrl,
      }
    );

    const payload: Record<string, unknown> = {
      from: `${sanitizeHeaderValue(campaign.sender_name)} <${sanitizeHeaderValue(campaign.sender_email)}>`,
      to: [email],
      reply_to: sanitizeHeaderValue(campaign.reply_to || 'spanyx.ai@gmail.com'),
      subject: rendered.subject,
      html: rendered.html,
      text: rendered.text || undefined,
    };

    if (isMarketing) {
      payload.headers = {
        'List-Unsubscribe': `<${unsubscribeUrl}>`,
      };
    }

    const res = await postToResendWithRetry(apiKey, payload, `spanyx-cmp-${campaignId}-${rec.id}`);
    const sendTime = new Date().toISOString();
    const recStatus = res.ok ? 'sent' : 'failed';
    const errMsg = res.ok ? null : sanitizeHeaderValue(res.error || 'Delivery failed').slice(0, 240);

    if (res.ok) sentCount++;
    else failedCount++;

    db.prepare(`
      UPDATE email_campaign_recipients
      SET status = ?, resend_email_id = ?, error_message = ?, sent_at = ?, updated_at = ?
      WHERE id = ?
    `).run(recStatus, res.providerId || null, errMsg, res.ok ? sendTime : null, sendTime, rec.id);

    db.prepare(`
      INSERT INTO email_logs (
        id, campaign_id, campaign_name, contact_id, lead_id, recipient_name, recipient_email,
        subject, sender_name, sender_email, email_category, status, resend_email_id,
        error_message, sent_at, updated_at
      ) VALUES (?, ?, ?, ?, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      `el_${crypto.randomUUID().slice(0, 12)}`,
      campaignId,
      campaign.name,
      rec.contact_id || null,
      rec.recipient_name || email,
      email,
      rendered.subject,
      campaign.sender_name,
      campaign.sender_email,
      campaign.email_category || 'marketing',
      recStatus,
      res.providerId || null,
      errMsg,
      sendTime,
      sendTime
    );

    db.prepare(`
      UPDATE email_campaigns SET sent_count = ?, failed_count = ?, updated_at = ? WHERE id = ?
    `).run(sentCount, failedCount, sendTime, campaignId);

    // Paced batching (~6.5 req/s) to stay well within Resend rate limits
    await new Promise((r) => setTimeout(r, 150));
  }

  const finalTime = new Date().toISOString();
  const finalStatus =
    failedCount === 0 ? 'completed' : sentCount > 0 ? 'partial' : 'failed';
  db.prepare(`
    UPDATE email_campaigns
    SET status = ?, sent_count = ?, failed_count = ?, sent_at = COALESCE(sent_at, ?), updated_at = ?
    WHERE id = ?
  `).run(finalStatus, sentCount, failedCount, finalTime, finalTime, campaignId);
}

export function applyResendWebhookEvent(event: any): { processed: boolean } {
  const db = getDb();
  const eventType = String(event?.type || '').trim();
  const data = event?.data || {};
  const resendEmailId = String(data?.email_id || data?.id || '').trim();
  if (!eventType || !resendEmailId) return { processed: false };

  const recipientEmail = Array.isArray(data?.to)
    ? String(data.to[0] || '').trim().toLowerCase()
    : String(data?.to || '').trim().toLowerCase() || null;

  const now = new Date().toISOString();
  const occurredAt = String(event?.created_at || now);

  db.prepare(`
    INSERT INTO email_delivery_events (id, resend_email_id, event_type, recipient_email, payload_json, occurred_at, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    `ee_${crypto.randomUUID().slice(0, 12)}`,
    resendEmailId,
    eventType,
    recipientEmail,
    JSON.stringify(event),
    occurredAt,
    now
  );

  const statusMap: Record<string, string> = {
    'email.sent': 'sent',
    'email.delivered': 'delivered',
    'email.opened': 'opened',
    'email.clicked': 'clicked',
    'email.bounced': 'bounced',
    'email.complained': 'complained',
    'email.delivery_delayed': 'queued',
    'email.failed': 'failed',
  };

  const mappedStatus = statusMap[eventType];
  if (mappedStatus) {
    db.prepare(`
      UPDATE email_logs SET status = ?, updated_at = ? WHERE resend_email_id = ?
    `).run(mappedStatus, now, resendEmailId);
    db.prepare(`
      UPDATE email_campaign_recipients SET status = ?, updated_at = ? WHERE resend_email_id = ?
    `).run(mappedStatus, now, resendEmailId);
  }

  if ((eventType === 'email.bounced' || eventType === 'email.complained') && recipientEmail) {
    suppressEmailAddress(
      recipientEmail,
      eventType === 'email.bounced' ? 'bounced' : 'complained',
      'resend_webhook'
    );
  }

  return { processed: true };
}
