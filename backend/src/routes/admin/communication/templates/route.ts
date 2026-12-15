import crypto from 'node:crypto';
import { NextRequest, NextResponse } from '../../../../http/nextCompat.ts';
import { getAdminFromRequest } from '../../../../auth/index.ts';
import { getDb } from '../../../../db/index.ts';
import { seedDefaultEmailTemplates } from '../../../../email/templates/marketingTemplates.ts';

export async function GET(req: NextRequest) {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = getDb();
    seedDefaultEmailTemplates(db);
    const templates = db
      .prepare(`SELECT * FROM email_templates ORDER BY is_system DESC, updated_at DESC`)
      .all();

    return NextResponse.json({ success: true, templates });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch email templates' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const name = String(body?.name || '').trim();
    const subject = String(body?.subject || '').trim();
    const htmlContent = String(body?.html_content || '').trim();
    if (!name || !subject || !htmlContent) {
      return NextResponse.json(
        { error: 'Template name, subject, and HTML content are required' },
        { status: 400 }
      );
    }

    const db = getDb();
    const now = new Date().toISOString();
    const id = `tpl_${crypto.randomUUID().slice(0, 10)}`;
    const slug = `${name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}-${id.slice(-4)}`;

    db.prepare(`
      INSERT INTO email_templates (
        id, slug, name, category, subject, preview_text, html_content, text_content,
        is_system, created_by, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?)
    `).run(
      id,
      slug,
      name,
      String(body?.category || 'marketing'),
      subject,
      body?.preview_text ? String(body.preview_text).trim() : null,
      htmlContent,
      body?.text_content ? String(body.text_content).trim() : null,
      admin.username || 'admin',
      now,
      now
    );

    const template = db.prepare(`SELECT * FROM email_templates WHERE id = ?`).get(id);
    return NextResponse.json({ success: true, template });
  } catch {
    return NextResponse.json({ error: 'Failed to create template' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const id = String(body?.id || '').trim();
    if (!id) {
      return NextResponse.json({ error: 'Template ID is required' }, { status: 400 });
    }

    const db = getDb();
    const now = new Date().toISOString();
    db.prepare(`
      UPDATE email_templates
      SET name = COALESCE(NULLIF(?, ''), name),
          category = COALESCE(NULLIF(?, ''), category),
          subject = COALESCE(NULLIF(?, ''), subject),
          preview_text = COALESCE(?, preview_text),
          html_content = COALESCE(NULLIF(?, ''), html_content),
          text_content = COALESCE(?, text_content),
          updated_at = ?
      WHERE id = ?
    `).run(
      body?.name ? String(body.name).trim() : '',
      body?.category ? String(body.category).trim() : '',
      body?.subject ? String(body.subject).trim() : '',
      body?.preview_text !== undefined ? String(body.preview_text) : null,
      body?.html_content ? String(body.html_content) : '',
      body?.text_content !== undefined ? String(body.text_content) : null,
      now,
      id
    );

    const template = db.prepare(`SELECT * FROM email_templates WHERE id = ?`).get(id);
    return NextResponse.json({ success: true, template });
  } catch {
    return NextResponse.json({ error: 'Failed to update template' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const url = new URL(req.url);
    const id = (url.searchParams.get('id') || '').trim();
    if (!id) {
      return NextResponse.json({ error: 'Template ID is required' }, { status: 400 });
    }

    const db = getDb();
    db.prepare(`DELETE FROM email_templates WHERE id = ? AND is_system = 0`).run(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete template' }, { status: 500 });
  }
}
