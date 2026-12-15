import { NextRequest, NextResponse } from '../../../../http/nextCompat.ts';
import { getAdminFromRequest } from '../../../../auth/index.ts';
import { getDb } from '../../../../db/index.ts';
import {
  syncAllContactsFromDatabase,
  upsertCommunicationContact,
} from '../../../../db/communicationSchema.ts';
import {
  isValidEmailAddress,
  suppressEmailAddress,
  unsuppressEmailAddress,
} from '../../../../email/emailService.ts';

export async function GET(req: NextRequest) {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = getDb();
    const url = new URL(req.url);
    const search = (url.searchParams.get('search') || '').trim().toLowerCase();
    const source = (url.searchParams.get('source') || '').trim();
    const service = (url.searchParams.get('service') || '').trim();
    const dateFrom = (url.searchParams.get('dateFrom') || '').trim();
    const dateTo = (url.searchParams.get('dateTo') || '').trim();
    const onlyEligible = url.searchParams.get('eligible') === '1';

    const where: string[] = [];
    const params: any[] = [];

    if (search) {
      where.push(
        `(LOWER(full_name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(COALESCE(phone, '')) LIKE ? OR LOWER(COALESCE(company, '')) LIKE ?)`
      );
      const q = `%${search}%`;
      params.push(q, q, q, q);
    }
    if (source && source !== 'All') {
      where.push(`source = ?`);
      params.push(source);
    }
    if (service && service !== 'All') {
      where.push(`LOWER(COALESCE(service_interest, '')) LIKE ?`);
      params.push(`%${service.toLowerCase()}%`);
    }
    if (dateFrom) {
      where.push(`last_inquiry_at >= ?`);
      params.push(dateFrom);
    }
    if (dateTo) {
      where.push(`last_inquiry_at <= ?`);
      params.push(`${dateTo}T23:59:59.999Z`);
    }
    if (onlyEligible) {
      where.push(`marketing_consent = 1 AND is_suppressed = 0`);
    }

    const whereSql = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';

    const contacts = db
      .prepare(`
        SELECT * FROM communication_contacts
        ${whereSql}
        ORDER BY last_inquiry_at DESC
        LIMIT 500
      `)
      .all(...params) as any[];

    const summary = db
      .prepare(`
        SELECT
          COUNT(*) as total,
          SUM(CASE WHEN marketing_consent = 1 AND is_suppressed = 0 THEN 1 ELSE 0 END) as eligible,
          SUM(CASE WHEN is_suppressed = 1 OR marketing_consent = 0 THEN 1 ELSE 0 END) as suppressed
        FROM communication_contacts
      `)
      .get() as { total: number; eligible: number; suppressed: number };

    const sources = db
      .prepare(`SELECT DISTINCT source FROM communication_contacts ORDER BY source ASC`)
      .all() as Array<{ source: string }>;

    const services = db
      .prepare(`
        SELECT DISTINCT service_interest
        FROM communication_contacts
        WHERE service_interest IS NOT NULL AND service_interest != ''
        ORDER BY service_interest ASC
      `)
      .all() as Array<{ service_interest: string }>;

    return NextResponse.json({
      success: true,
      contacts,
      summary: {
        total: summary?.total || 0,
        eligible: summary?.eligible || 0,
        suppressed: summary?.suppressed || 0,
      },
      filters: {
        sources: sources.map((s) => s.source),
        services: services.map((s) => s.service_interest),
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to load contacts' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = getDb();
    const body = await req.json();
    const action = String(body?.action || '').trim();

    if (action === 'sync') {
      const result = syncAllContactsFromDatabase(db);
      return NextResponse.json({ success: true, ...result });
    }

    if (action === 'suppress') {
      const email = String(body?.email || '').trim().toLowerCase();
      if (!isValidEmailAddress(email)) {
        return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
      }
      suppressEmailAddress(email, 'manual', 'admin_console');
      return NextResponse.json({ success: true });
    }

    if (action === 'unsuppress') {
      const email = String(body?.email || '').trim().toLowerCase();
      if (!isValidEmailAddress(email)) {
        return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
      }
      unsuppressEmailAddress(email);
      return NextResponse.json({ success: true });
    }

    if (action === 'add') {
      const email = String(body?.email || '').trim().toLowerCase();
      if (!isValidEmailAddress(email)) {
        return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
      }
      const id = upsertCommunicationContact(db, {
        email,
        fullName: body?.full_name || null,
        phone: body?.phone || null,
        company: body?.company || null,
        subject: body?.subject || 'Manual Contact',
        source: 'manual',
      });
      return NextResponse.json({ success: true, id });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Failed to process contact action' }, { status: 500 });
  }
}
