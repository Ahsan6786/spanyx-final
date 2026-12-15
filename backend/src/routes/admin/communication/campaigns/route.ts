import crypto from 'node:crypto';
import { NextRequest, NextResponse } from '../../../../http/nextCompat.ts';
import { getAdminFromRequest } from '../../../../auth/index.ts';
import { getDb } from '../../../../db/index.ts';
import {
  getConfiguredSenderIdentities,
  isValidEmailAddress,
  sanitizeHeaderValue,
  sendCampaignInBackground,
} from '../../../../email/emailService.ts';

export async function GET(req: NextRequest) {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = getDb();
    const url = new URL(req.url);
    const id = (url.searchParams.get('id') || '').trim();

    if (id) {
      const campaign = db.prepare(`SELECT * FROM email_campaigns WHERE id = ?`).get(id);
      const recipients = db
        .prepare(`SELECT * FROM email_campaign_recipients WHERE campaign_id = ? ORDER BY updated_at DESC LIMIT 200`)
        .all(id);
      return NextResponse.json({ success: true, campaign, recipients });
    }

    const campaigns = db
      .prepare(`SELECT * FROM email_campaigns ORDER BY updated_at DESC LIMIT 100`)
      .all();
    const senderConfig = getConfiguredSenderIdentities();

    return NextResponse.json({
      success: true,
      campaigns,
      senderConfig,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to load campaigns' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const action = body?.action === 'send' ? 'send' : 'draft';
    const name = String(body?.name || '').trim() || 'Untitled Campaign';
    const subject = String(body?.subject || '').trim();
    const previewText = body?.preview_text ? String(body.preview_text).trim() : null;
    const htmlContent = String(body?.html_content || '').trim();
    const textContent = body?.text_content ? String(body.text_content).trim() : null;
    const emailCategory =
      body?.email_category === 'transactional' || body?.email_category === 'newsletter'
        ? body.email_category
        : 'marketing';
    const selectionMode = String(body?.selection_mode || 'individual');
    const templateId = body?.template_id ? String(body.template_id).trim() : null;

    const senderConfig = getConfiguredSenderIdentities();
    const senderEmail = sanitizeHeaderValue(
      body?.sender_email || senderConfig.activeDefaultEmail
    );
    const senderName = sanitizeHeaderValue(body?.sender_name || 'SPANYX') || 'SPANYX';
    const replyTo = sanitizeHeaderValue(body?.reply_to || 'spanyx.ai@gmail.com');

    if (!subject || !htmlContent) {
      return NextResponse.json(
        { error: 'Email subject and HTML content are required' },
        { status: 400 }
      );
    }

    if (!isValidEmailAddress(senderEmail)) {
      return NextResponse.json({ error: 'Invalid sender email address' }, { status: 400 });
    }

    const db = getDb();
    const now = new Date().toISOString();
    const campaignId = body?.id && String(body.id).startsWith('cmp_')
      ? String(body.id)
      : `cmp_${crypto.randomUUID().slice(0, 10)}`;

    // Resolve deduplicated recipient list
    const recipientMap = new Map<
      string,
      { contactId: string | null; name: string; email: string; company: string; subject: string }
    >();

    if (selectionMode === 'all') {
      const allContacts = db
        .prepare(`
          SELECT id, full_name, email, company, inquiry_subject
          FROM communication_contacts
          WHERE (? = 'transactional' OR (marketing_consent = 1 AND is_suppressed = 0))
        `)
        .all(emailCategory) as any[];

      for (const c of allContacts) {
        const em = String(c.email).trim().toLowerCase();
        if (isValidEmailAddress(em)) {
          recipientMap.set(em, {
            contactId: c.id,
            name: c.full_name || em,
            email: em,
            company: c.company || '',
            subject: c.inquiry_subject || subject,
          });
        }
      }
    } else {
      const selectedIds: string[] = Array.isArray(body?.contact_ids) ? body.contact_ids : [];
      if (selectedIds.length > 0) {
        const placeholders = selectedIds.map(() => '?').join(',');
        const rows = db
          .prepare(`
            SELECT id, full_name, email, company, inquiry_subject, marketing_consent, is_suppressed
            FROM communication_contacts
            WHERE id IN (${placeholders})
          `)
          .all(...selectedIds) as any[];

        for (const c of rows) {
          if (emailCategory !== 'transactional' && (c.marketing_consent === 0 || c.is_suppressed === 1)) {
            continue;
          }
          const em = String(c.email).trim().toLowerCase();
          if (isValidEmailAddress(em)) {
            recipientMap.set(em, {
              contactId: c.id,
              name: c.full_name || em,
              email: em,
              company: c.company || '',
              subject: c.inquiry_subject || subject,
            });
          }
        }
      }

      const customEmails: string[] = Array.isArray(body?.custom_emails) ? body.custom_emails : [];
      for (const raw of customEmails) {
        const em = String(raw || '').trim().toLowerCase();
        if (isValidEmailAddress(em) && !recipientMap.has(em)) {
          recipientMap.set(em, {
            contactId: null,
            name: em.split('@')[0],
            email: em,
            company: '',
            subject,
          });
        }
      }
    }

    const recipients = Array.from(recipientMap.values());
    if (action === 'send' && recipients.length === 0) {
      return NextResponse.json(
        { error: 'Please select at least one eligible recipient before sending.' },
        { status: 400 }
      );
    }

    const existing = db
      .prepare(`SELECT id FROM email_campaigns WHERE id = ?`)
      .get(campaignId);

    if (existing) {
      db.prepare(`
        UPDATE email_campaigns
        SET name = ?, subject = ?, preview_text = ?, sender_name = ?, sender_email = ?,
            reply_to = ?, template_id = ?, html_content = ?, text_content = ?,
            email_category = ?, selection_mode = ?, total_recipients = ?,
            status = ?, updated_at = ?
        WHERE id = ?
      `).run(
        name,
        subject,
        previewText,
        senderName,
        senderEmail,
        replyTo,
        templateId,
        htmlContent,
        textContent,
        emailCategory,
        selectionMode,
        recipients.length,
        action === 'send' ? 'sending' : 'draft',
        now,
        campaignId
      );
    } else {
      db.prepare(`
        INSERT INTO email_campaigns (
          id, name, subject, preview_text, sender_name, sender_email, reply_to,
          template_id, html_content, text_content, email_category, selection_mode,
          total_recipients, sent_count, failed_count, status, created_by, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?, ?, ?)
      `).run(
        campaignId,
        name,
        subject,
        previewText,
        senderName,
        senderEmail,
        replyTo,
        templateId,
        htmlContent,
        textContent,
        emailCategory,
        selectionMode,
        recipients.length,
        action === 'send' ? 'sending' : 'draft',
        admin.username || 'admin',
        now,
        now
      );
    }

    if (action === 'send') {
      const insertRec = db.prepare(`
        INSERT OR IGNORE INTO email_campaign_recipients (
          id, campaign_id, contact_id, recipient_name, recipient_email, personalization_json, status, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, 'queued', ?)
      `);
      for (const r of recipients) {
        insertRec.run(
          `cr_${crypto.randomUUID().slice(0, 10)}`,
          campaignId,
          r.contactId,
          r.name,
          r.email,
          JSON.stringify({ name: r.name, company: r.company, subject: r.subject }),
          now
        );
      }

      // Asynchronous background dispatch with batching & retries
      sendCampaignInBackground(campaignId).catch((err) => {
        console.error(`[campaigns] Background dispatch error for ${campaignId}:`, err);
      });
    }

    const saved = db.prepare(`SELECT * FROM email_campaigns WHERE id = ?`).get(campaignId);
    return NextResponse.json({
      success: true,
      campaign: saved,
      total_recipients: recipients.length,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to save or dispatch campaign' }, { status: 500 });
  }
}
