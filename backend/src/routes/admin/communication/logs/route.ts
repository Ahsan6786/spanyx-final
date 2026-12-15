import { NextRequest, NextResponse } from '../../../../http/nextCompat.ts';
import { getAdminFromRequest } from '../../../../auth/index.ts';
import { getDb } from '../../../../db/index.ts';

export async function GET(req: NextRequest) {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = getDb();
    const url = new URL(req.url);
    const search = (url.searchParams.get('search') || '').trim().toLowerCase();
    const status = (url.searchParams.get('status') || '').trim().toLowerCase();
    const campaignId = (url.searchParams.get('campaignId') || '').trim();
    const category = (url.searchParams.get('category') || '').trim().toLowerCase();
    const dateFrom = (url.searchParams.get('dateFrom') || '').trim();
    const dateTo = (url.searchParams.get('dateTo') || '').trim();
    const logId = (url.searchParams.get('id') || '').trim();

    if (logId) {
      const log = db.prepare(`SELECT * FROM email_logs WHERE id = ?`).get(logId) as any;
      if (!log) {
        return NextResponse.json({ error: 'Log entry not found' }, { status: 404 });
      }
      const events = log.resend_email_id
        ? db
            .prepare(`
              SELECT id, event_type, occurred_at, payload_json
              FROM email_delivery_events
              WHERE resend_email_id = ?
              ORDER BY occurred_at DESC
            `)
            .all(log.resend_email_id)
        : [];
      return NextResponse.json({ success: true, log, events });
    }

    const where: string[] = [];
    const params: any[] = [];

    if (search) {
      where.push(
        `(LOWER(COALESCE(recipient_name, '')) LIKE ? OR LOWER(recipient_email) LIKE ? OR LOWER(subject) LIKE ? OR LOWER(COALESCE(campaign_name, '')) LIKE ? OR LOWER(COALESCE(resend_email_id, '')) LIKE ?)`
      );
      const q = `%${search}%`;
      params.push(q, q, q, q, q);
    }
    if (status && status !== 'all') {
      where.push(`LOWER(status) = ?`);
      params.push(status);
    }
    if (campaignId && campaignId !== 'all') {
      where.push(`campaign_id = ?`);
      params.push(campaignId);
    }
    if (category && category !== 'all') {
      where.push(`LOWER(email_category) = ?`);
      params.push(category);
    }
    if (dateFrom) {
      where.push(`sent_at >= ?`);
      params.push(dateFrom);
    }
    if (dateTo) {
      where.push(`sent_at <= ?`);
      params.push(`${dateTo}T23:59:59.999Z`);
    }

    const whereSql = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';

    const logs = db
      .prepare(`
        SELECT * FROM email_logs
        ${whereSql}
        ORDER BY sent_at DESC
        LIMIT 300
      `)
      .all(...params);

    const summary = db
      .prepare(`
        SELECT
          COUNT(*) as total,
          SUM(CASE WHEN status = 'sent' THEN 1 ELSE 0 END) as sent,
          SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) as delivered,
          SUM(CASE WHEN status = 'opened' THEN 1 ELSE 0 END) as opened,
          SUM(CASE WHEN status = 'clicked' THEN 1 ELSE 0 END) as clicked,
          SUM(CASE WHEN status = 'bounced' THEN 1 ELSE 0 END) as bounced,
          SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) as failed,
          SUM(CASE WHEN status = 'complained' THEN 1 ELSE 0 END) as complained
        FROM email_logs
      `)
      .get();

    const campaigns = db
      .prepare(`SELECT id, name FROM email_campaigns ORDER BY created_at DESC LIMIT 100`)
      .all();

    return NextResponse.json({
      success: true,
      logs,
      summary,
      campaigns,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to load email logs' }, { status: 500 });
  }
}
