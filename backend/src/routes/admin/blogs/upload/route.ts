import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { NextRequest, NextResponse } from '../../../../http/nextCompat.ts';
import { getAdminFromRequest } from '../../../../auth/index.ts';

const BACKEND_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../..');
const UPLOADS_ROOT = process.env.UPLOADS_DIR?.trim()
  ? path.resolve(process.env.UPLOADS_DIR.trim())
  : path.join(BACKEND_ROOT, 'public', 'uploads');

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXT_BY_MIME: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/gif': 'gif',
};
const ALLOWED_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'webp', 'avif', 'gif']);

export async function POST(req: NextRequest) {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const contentType = req.headers.get('content-type') || '';

    // Handle JSON payload (base64 or safe URL)
    if (contentType.includes('application/json')) {
      const body = await req.json();
      if (typeof body.url === 'string' && body.url.trim()) {
        const cleanUrl = body.url.trim();
        if (
          cleanUrl.startsWith('/') ||
          cleanUrl.startsWith('https://') ||
          cleanUrl.startsWith('http://')
        ) {
          return NextResponse.json({ success: true, url: cleanUrl });
        }
        return NextResponse.json({ error: 'Invalid image URL protocol.' }, { status: 400 });
      }
      if (typeof body.data === 'string' && body.data) {
        const matches = body.data.match(/^data:(image\/(?:png|jpeg|jpg|webp|avif|gif));base64,([A-Za-z0-9+/=]+)$/i);
        if (!matches) {
          return NextResponse.json(
            { error: 'Unsupported image format. Allowed: PNG, JPG, WebP, AVIF, GIF.' },
            { status: 400 }
          );
        }
        const mime = matches[1].toLowerCase();
        const ext = ALLOWED_EXT_BY_MIME[mime] || 'png';
        const buffer = Buffer.from(matches[2], 'base64');
        if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
          return NextResponse.json(
            { error: 'Image size must be between 1 byte and 5 MB.' },
            { status: 413 }
          );
        }

        const filename = `blog_${crypto.randomBytes(8).toString('hex')}.${ext}`;
        const uploadDir = path.join(UPLOADS_ROOT, 'blogs');

        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }
        fs.writeFileSync(path.join(uploadDir, filename), buffer);
        return NextResponse.json({ success: true, url: `/uploads/blogs/${filename}` });
      }
      return NextResponse.json({ error: 'No image data provided.' }, { status: 400 });
    }

    // Handle multipart FormData file upload
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ error: 'Image size exceeds 5 MB limit.' }, { status: 413 });
    }

    const mimeExt = ALLOWED_EXT_BY_MIME[(file.type || '').toLowerCase()];
    const rawNameExt = (file.name.split('.').pop() || '').toLowerCase();
    const ext = mimeExt || (ALLOWED_EXTENSIONS.has(rawNameExt) ? rawNameExt : '');
    if (!ext) {
      return NextResponse.json(
        { error: 'Unsupported image type. Allowed: PNG, JPG, WebP, AVIF, GIF.' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    if (buffer.length > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ error: 'Image size exceeds 5 MB limit.' }, { status: 413 });
    }

    const filename = `blog_${crypto.randomBytes(8).toString('hex')}.${ext}`;
    const uploadDir = path.join(UPLOADS_ROOT, 'blogs');

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    fs.writeFileSync(path.join(uploadDir, filename), buffer);
    return NextResponse.json({ success: true, url: `/uploads/blogs/${filename}` });
  } catch (err: any) {
    console.error('Failed to upload blog image:', err);
    return NextResponse.json({ error: 'Failed to upload image' }, { status: 500 });
  }
}
