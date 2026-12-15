import crypto from 'node:crypto';
import { NextRequest, NextResponse } from '../../../../http/nextCompat.ts';
import { getAdminFromRequest } from '../../../../auth/index.ts';
import { getDb } from '../../../../db/index.ts';

let resetInProgress = false;

function ensureAdminAuditTable() {
  const db = getDb();
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_audit_logs (
      id TEXT PRIMARY KEY,
      admin_id TEXT NOT NULL,
      admin_username TEXT NOT NULL,
      action TEXT NOT NULL,
      summary_json TEXT NOT NULL,
      total_deleted INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_admin_audit_created ON admin_audit_logs(created_at DESC);
  `);
}

function safeTableCount(tableName: string): number {
  const db = getDb();
  const exists = db
    .prepare(`SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?`)
    .get(tableName);
  if (!exists) return 0;
  const row = db.prepare(`SELECT COUNT(*) as n FROM ${tableName}`).get() as { n: number };
  return row?.n || 0;
}

function safeTableDelete(tableName: string): number {
  const db = getDb();
  const exists = db
    .prepare(`SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?`)
    .get(tableName);
  if (!exists) return 0;
  const res = db.prepare(`DELETE FROM ${tableName}`).run();
  return Number(res?.changes || 0);
}

function computePreviewCounts() {
  const leads = safeTableCount('leads') + safeTableCount('lead_activities');
  const analytics =
    safeTableCount('analytics_events') +
    safeTableCount('analytics_pageviews') +
    safeTableCount('campaign_attribution') +
    safeTableCount('analytics_sessions') +
    safeTableCount('analytics_visitors') +
    safeTableCount('ai_cache');
  const communication =
    safeTableCount('email_delivery_events') +
    safeTableCount('email_campaign_recipients') +
    safeTableCount('email_logs') +
    safeTableCount('email_deliveries') +
    safeTableCount('email_campaigns') +
    safeTableCount('communication_inquiries') +
    safeTableCount('communication_contacts') +
    safeTableCount('email_suppressions');
  const careers =
    safeTableCount('career_applications') +
    safeTableCount('data_deletion_requests');

  return {
    leads,
    analytics,
    communication,
    careers,
    total: leads + analytics + communication + careers,
  };
}

export async function GET(req: NextRequest) {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const counts = computePreviewCounts();
    return NextResponse.json({ success: true, counts });
  } catch {
    return NextResponse.json({ error: 'Failed to inspect business data counts' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (resetInProgress) {
    return NextResponse.json(
      { error: 'A business data reset is already in progress. Please wait.' },
      { status: 409 }
    );
  }

  try {
    const body = await req.json().catch(() => null);
    const phrase = String(body?.confirmationPhrase || '').trim();
    if (phrase !== 'RESET SPANYX DATA') {
      return NextResponse.json(
        { error: 'Confirmation phrase mismatch. Type RESET SPANYX DATA exactly.' },
        { status: 400 }
      );
    }

    resetInProgress = true;
    ensureAdminAuditTable();
    const db = getDb();

    const deleted = {
      leads: 0,
      analytics: 0,
      communication: 0,
      careers: 0,
      total: 0,
    };

    db.exec('BEGIN IMMEDIATE');
    try {
      // 1. Lead Management (child before parent)
      deleted.leads += safeTableDelete('lead_activities');
      deleted.leads += safeTableDelete('leads');

      // 2. Analytics & Cached Insights (child before parent)
      deleted.analytics += safeTableDelete('analytics_events');
      deleted.analytics += safeTableDelete('analytics_pageviews');
      deleted.analytics += safeTableDelete('campaign_attribution');
      deleted.analytics += safeTableDelete('analytics_sessions');
      deleted.analytics += safeTableDelete('analytics_visitors');
      deleted.analytics += safeTableDelete('ai_cache');

      // 3. Communication (child before parent)
      deleted.communication += safeTableDelete('email_delivery_events');
      deleted.communication += safeTableDelete('email_campaign_recipients');
      deleted.communication += safeTableDelete('email_logs');
      deleted.communication += safeTableDelete('email_deliveries');
      deleted.communication += safeTableDelete('email_campaigns');
      deleted.communication += safeTableDelete('communication_inquiries');
      deleted.communication += safeTableDelete('communication_contacts');
      deleted.communication += safeTableDelete('email_suppressions');

      // 4. Other Business Data (career applications + deletion requests; preserves career_postings, blogs, admins, templates, settings)
      deleted.careers += safeTableDelete('career_applications');
      deleted.careers += safeTableDelete('data_deletion_requests');

      deleted.total =
        deleted.leads + deleted.analytics + deleted.communication + deleted.careers;

      const now = new Date().toISOString();
      const adminId = String((admin as any).admin_id || (admin as any).id || 'admin');
      const adminActor = String(admin.email || admin.name || adminId);
      db.prepare(`
        INSERT INTO admin_audit_logs (
          id, admin_id, admin_username, action, summary_json, total_deleted, created_at
        ) VALUES (?, ?, ?, 'RESET_ALL_BUSINESS_DATA', ?, ?, ?)
      `).run(
        `aud_${crypto.randomUUID().slice(0, 12)}`,
        adminId,
        adminActor,
        JSON.stringify(deleted),
        deleted.total,
        now
      );

      db.exec('COMMIT');
    } catch (txErr) {
      try {
        db.exec('ROLLBACK');
      } catch {
        // Ignore rollback error
      }
      throw txErr;
    }

    console.info(
      `[admin] Business data reset completed by ${admin.email || 'admin'} (total_deleted=${deleted.total})`
    );

    return NextResponse.json({
      success: true,
      deleted,
      resetAt: new Date().toISOString(),
    });
  } catch (err: any) {
    console.error('[admin] Business data reset failed:', err?.message || err);
    return NextResponse.json(
      { error: 'Failed to reset business data. Transaction rolled back safely.' },
      { status: 500 }
    );
  } finally {
    resetInProgress = false;
  }
}
