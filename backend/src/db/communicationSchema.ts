import crypto from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import { seedDefaultEmailTemplates } from '../email/templates/marketingTemplates.ts';

export interface UpsertContactInput {
  email: string;
  fullName?: string | null;
  phone?: string | null;
  company?: string | null;
  subject?: string | null;
  message?: string | null;
  source: string;
  serviceInterest?: string | null;
  leadId?: string | null;
  createdAt?: string;
}

export function initializeCommunicationSchema(db: DatabaseSync): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS communication_contacts (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      phone TEXT,
      company TEXT,
      inquiry_subject TEXT,
      inquiry_message TEXT,
      source TEXT NOT NULL DEFAULT 'contact_us',
      service_interest TEXT,
      marketing_consent INTEGER NOT NULL DEFAULT 1,
      is_suppressed INTEGER NOT NULL DEFAULT 0,
      suppression_reason TEXT,
      unsubscribed_at TEXT,
      inquiry_count INTEGER NOT NULL DEFAULT 1,
      last_inquiry_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_comm_contacts_email ON communication_contacts(email);
    CREATE INDEX IF NOT EXISTS idx_comm_contacts_source ON communication_contacts(source);
    CREATE INDEX IF NOT EXISTS idx_comm_contacts_consent ON communication_contacts(marketing_consent, is_suppressed);
    CREATE INDEX IF NOT EXISTS idx_comm_contacts_last_inq ON communication_contacts(last_inquiry_at DESC);

    CREATE TABLE IF NOT EXISTS communication_inquiries (
      id TEXT PRIMARY KEY,
      contact_id TEXT NOT NULL,
      lead_id TEXT,
      source TEXT NOT NULL,
      subject TEXT,
      message TEXT,
      service_interest TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (contact_id) REFERENCES communication_contacts(id) ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS idx_comm_inquiries_contact ON communication_inquiries(contact_id);
    CREATE UNIQUE INDEX IF NOT EXISTS idx_comm_inquiries_lead_unique
      ON communication_inquiries(lead_id) WHERE lead_id IS NOT NULL;

    CREATE TABLE IF NOT EXISTS email_templates (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'marketing',
      subject TEXT NOT NULL,
      preview_text TEXT,
      html_content TEXT NOT NULL,
      text_content TEXT,
      is_system INTEGER NOT NULL DEFAULT 0,
      created_by TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_email_templates_category ON email_templates(category);

    CREATE TABLE IF NOT EXISTS email_campaigns (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      subject TEXT NOT NULL,
      preview_text TEXT,
      sender_name TEXT NOT NULL,
      sender_email TEXT NOT NULL,
      reply_to TEXT NOT NULL DEFAULT 'spanyx.ai@gmail.com',
      template_id TEXT,
      html_content TEXT NOT NULL,
      text_content TEXT,
      email_category TEXT NOT NULL DEFAULT 'marketing',
      selection_mode TEXT NOT NULL DEFAULT 'individual',
      total_recipients INTEGER NOT NULL DEFAULT 0,
      sent_count INTEGER NOT NULL DEFAULT 0,
      failed_count INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'draft',
      created_by TEXT,
      sent_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_email_campaigns_status ON email_campaigns(status);

    CREATE TABLE IF NOT EXISTS email_campaign_recipients (
      id TEXT PRIMARY KEY,
      campaign_id TEXT NOT NULL,
      contact_id TEXT,
      recipient_name TEXT,
      recipient_email TEXT NOT NULL,
      personalization_json TEXT,
      status TEXT NOT NULL DEFAULT 'queued',
      resend_email_id TEXT,
      error_message TEXT,
      sent_at TEXT,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (campaign_id) REFERENCES email_campaigns(id) ON DELETE CASCADE
    );
    CREATE UNIQUE INDEX IF NOT EXISTS idx_campaign_recipient_unique
      ON email_campaign_recipients(campaign_id, recipient_email);
    CREATE INDEX IF NOT EXISTS idx_campaign_recipient_resend
      ON email_campaign_recipients(resend_email_id);

    CREATE TABLE IF NOT EXISTS email_logs (
      id TEXT PRIMARY KEY,
      campaign_id TEXT,
      campaign_name TEXT,
      contact_id TEXT,
      lead_id TEXT,
      recipient_name TEXT,
      recipient_email TEXT NOT NULL,
      subject TEXT NOT NULL,
      sender_name TEXT NOT NULL,
      sender_email TEXT NOT NULL,
      email_category TEXT NOT NULL DEFAULT 'marketing',
      status TEXT NOT NULL DEFAULT 'queued',
      resend_email_id TEXT,
      error_message TEXT,
      sent_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_email_logs_email ON email_logs(recipient_email);
    CREATE INDEX IF NOT EXISTS idx_email_logs_status ON email_logs(status);
    CREATE INDEX IF NOT EXISTS idx_email_logs_campaign ON email_logs(campaign_id);
    CREATE INDEX IF NOT EXISTS idx_email_logs_resend ON email_logs(resend_email_id);
    CREATE INDEX IF NOT EXISTS idx_email_logs_sent_at ON email_logs(sent_at DESC);

    CREATE TABLE IF NOT EXISTS email_delivery_events (
      id TEXT PRIMARY KEY,
      resend_email_id TEXT NOT NULL,
      event_type TEXT NOT NULL,
      recipient_email TEXT,
      payload_json TEXT NOT NULL,
      occurred_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_email_events_resend ON email_delivery_events(resend_email_id);

    CREATE TABLE IF NOT EXISTS email_suppressions (
      email TEXT PRIMARY KEY,
      reason TEXT NOT NULL,
      source TEXT,
      token TEXT UNIQUE,
      created_at TEXT NOT NULL
    );
  `);
  seedDefaultEmailTemplates(db);
}

export function upsertCommunicationContact(
  db: DatabaseSync,
  input: UpsertContactInput
): string | null {
  const normalizedEmail = (input.email || '').trim().toLowerCase();
  if (!normalizedEmail || !normalizedEmail.includes('@')) return null;

  const now = input.createdAt || new Date().toISOString();
  const fullName = (input.fullName || '').trim() || normalizedEmail.split('@')[0];
  const phone = input.phone ? input.phone.trim() : null;
  const company = input.company ? input.company.trim() : null;
  const subject = input.subject ? input.subject.trim() : null;
  const message = input.message ? input.message.trim() : null;
  const serviceInterest = input.serviceInterest ? input.serviceInterest.trim() : null;
  const source = (input.source || 'contact_us').trim();

  const existing = db
    .prepare(`SELECT id, inquiry_count FROM communication_contacts WHERE email = ?`)
    .get(normalizedEmail) as { id: string; inquiry_count: number } | undefined;

  let contactId: string;

  if (existing) {
    contactId = existing.id;
    // Check if this exact lead_id was already recorded
    const dupLead = input.leadId
      ? db
          .prepare(`SELECT id FROM communication_inquiries WHERE lead_id = ?`)
          .get(input.leadId)
      : null;

    db.prepare(`
      UPDATE communication_contacts
      SET full_name = COALESCE(NULLIF(?, ''), full_name),
          phone = COALESCE(NULLIF(?, ''), phone),
          company = COALESCE(NULLIF(?, ''), company),
          inquiry_subject = COALESCE(NULLIF(?, ''), inquiry_subject),
          inquiry_message = COALESCE(NULLIF(?, ''), inquiry_message),
          service_interest = COALESCE(NULLIF(?, ''), service_interest),
          inquiry_count = CASE WHEN ? IS NULL THEN inquiry_count ELSE inquiry_count + 1 END,
          last_inquiry_at = CASE WHEN ? > last_inquiry_at THEN ? ELSE last_inquiry_at END,
          updated_at = ?
      WHERE id = ?
    `).run(
      fullName,
      phone,
      company,
      subject,
      message,
      serviceInterest,
      dupLead ? null : 'inc',
      now,
      now,
      new Date().toISOString(),
      contactId
    );
  } else {
    contactId = `cc_${crypto.randomUUID().slice(0, 12)}`;
    const suppressed = db
      .prepare(`SELECT reason FROM email_suppressions WHERE email = ?`)
      .get(normalizedEmail) as { reason: string } | undefined;

    db.prepare(`
      INSERT INTO communication_contacts (
        id, email, full_name, phone, company, inquiry_subject, inquiry_message,
        source, service_interest, marketing_consent, is_suppressed, suppression_reason,
        inquiry_count, last_inquiry_at, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)
    `).run(
      contactId,
      normalizedEmail,
      fullName,
      phone,
      company,
      subject,
      message,
      source,
      serviceInterest,
      suppressed ? 0 : 1,
      suppressed ? 1 : 0,
      suppressed ? suppressed.reason : null,
      now,
      now,
      now
    );
  }

  // Record individual inquiry if not already logged
  if (input.leadId) {
    const existsInq = db
      .prepare(`SELECT id FROM communication_inquiries WHERE lead_id = ?`)
      .get(input.leadId);
    if (!existsInq) {
      db.prepare(`
        INSERT INTO communication_inquiries (
          id, contact_id, lead_id, source, subject, message, service_interest, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        `ci_${crypto.randomUUID().slice(0, 12)}`,
        contactId,
        input.leadId,
        source,
        subject,
        message,
        serviceInterest,
        now
      );
    }
  } else {
    db.prepare(`
      INSERT INTO communication_inquiries (
        id, contact_id, lead_id, source, subject, message, service_interest, created_at
      ) VALUES (?, ?, NULL, ?, ?, ?, ?, ?)
    `).run(
      `ci_${crypto.randomUUID().slice(0, 12)}`,
      contactId,
      source,
      subject,
      message,
      serviceInterest,
      now
    );
  }

  return contactId;
}

export function syncAllContactsFromDatabase(db: DatabaseSync): { synced: number } {
  let synced = 0;

  // 1. Sync from leads (Contact Us, XSearch, etc.)
  const leads = db
    .prepare(`
      SELECT id, name, email, phone, company, interested_service, message, source_page, created_at
      FROM leads
      ORDER BY created_at ASC
    `)
    .all() as Array<{
      id: string;
      name: string;
      email: string;
      phone: string | null;
      company: string | null;
      interested_service: string | null;
      message: string | null;
      source_page: string | null;
      created_at: string;
    }>;

  for (const lead of leads) {
    const src =
      lead.source_page && lead.source_page.toLowerCase().includes('xsearch')
        ? 'xsearch'
        : 'contact_us';
    const cid = upsertCommunicationContact(db, {
      email: lead.email,
      fullName: lead.name,
      phone: lead.phone,
      company: lead.company,
      subject: lead.interested_service || (src === 'xsearch' ? 'X Search Inquiry' : 'Contact Us Inquiry'),
      message: lead.message,
      source: src,
      serviceInterest: lead.interested_service,
      leadId: lead.id,
      createdAt: lead.created_at,
    });
    if (cid) synced++;
  }

  // 2. Sync from career_applications
  const apps = db
    .prepare(`
      SELECT id, applicant_name, applicant_email, applicant_phone, current_college_or_company,
             posting_title, cover_note, created_at
      FROM career_applications
      ORDER BY created_at ASC
    `)
    .all() as Array<{
      id: string;
      applicant_name: string;
      applicant_email: string;
      applicant_phone: string | null;
      current_college_or_company: string | null;
      posting_title: string;
      cover_note: string | null;
      created_at: string;
    }>;

  for (const app of apps) {
    const cid = upsertCommunicationContact(db, {
      email: app.applicant_email,
      fullName: app.applicant_name,
      phone: app.applicant_phone,
      company: app.current_college_or_company,
      subject: `Career Application: ${app.posting_title}`,
      message: app.cover_note,
      source: 'career_application',
      serviceInterest: app.posting_title,
      leadId: `career_${app.id}`,
      createdAt: app.created_at,
    });
    if (cid) synced++;
  }

  return { synced };
}
