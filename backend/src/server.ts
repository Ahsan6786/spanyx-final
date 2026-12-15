import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NextRequest, NextResponse } from './http/nextCompat.ts';
import { getDb } from './db/index.ts';

import * as adminAiInsights from './routes/admin/ai/insights/route.ts';
import * as adminAiSummary from './routes/admin/ai/summary/route.ts';
import * as adminAuthLogin from './routes/admin/auth/login/route.ts';
import * as adminAuthLogout from './routes/admin/auth/logout/route.ts';
import * as adminAuthMe from './routes/admin/auth/me/route.ts';
import * as adminBlogs from './routes/admin/blogs/route.ts';
import * as adminBlogsUpload from './routes/admin/blogs/upload/route.ts';
import * as adminBlogById from './routes/admin/blogs/[id]/route.ts';
import * as adminCareers from './routes/admin/careers/route.ts';
import * as adminCommunicationContacts from './routes/admin/communication/contacts/route.ts';
import * as adminCommunicationTemplates from './routes/admin/communication/templates/route.ts';
import * as adminCommunicationCampaigns from './routes/admin/communication/campaigns/route.ts';
import * as adminCommunicationLogs from './routes/admin/communication/logs/route.ts';
import * as publicCommunicationUnsubscribe from './routes/communication/unsubscribe/route.ts';
import * as resendWebhook from './routes/webhooks/resend/route.ts';
import * as adminCareerApplications from './routes/admin/careers/applications/route.ts';
import * as adminCareerApplicationById from './routes/admin/careers/applications/[id]/route.ts';
import * as adminCareerById from './routes/admin/careers/[id]/route.ts';
import * as adminCookies from './routes/admin/cookies/route.ts';
import * as adminCookiesInventory from './routes/admin/cookies/inventory/route.ts';
import * as adminDashboard from './routes/admin/dashboard/route.ts';
import * as adminLeads from './routes/admin/leads/route.ts';
import * as adminLeadById from './routes/admin/leads/[id]/route.ts';
import * as adminPrivacyRequests from './routes/admin/privacy/requests/route.ts';
import * as adminReportsExport from './routes/admin/reports/export/route.ts';
import * as adminSettings from './routes/admin/settings/route.ts';
import * as adminSettingsReset from './routes/admin/settings/reset/route.ts';
import * as adminVisitors from './routes/admin/visitors/route.ts';
import * as adminVisitorById from './routes/admin/visitors/[id]/route.ts';
import * as analyticsCollect from './routes/analytics/collect/route.ts';
import * as publicBlogs from './routes/blogs/route.ts';
import * as publicBlogBySlug from './routes/blogs/[slug]/route.ts';
import * as publicCareers from './routes/careers/route.ts';
import * as publicCareersApply from './routes/careers/apply/route.ts';
import * as publicCareerBySlug from './routes/careers/[slug]/route.ts';
import * as publicConsent from './routes/consent/route.ts';
import * as publicLeads from './routes/leads/route.ts';
import * as publicXSearch from './routes/xsearch/route.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BACKEND_ROOT = path.resolve(__dirname, '..');
const UPLOADS_ROOT = process.env.UPLOADS_DIR?.trim()
  ? path.resolve(process.env.UPLOADS_DIR.trim())
  : path.join(BACKEND_ROOT, 'public', 'uploads');
const MAX_REQUEST_BODY_BYTES = 6 * 1024 * 1024; // 6 MB safety ceiling

type RouteHandler = (
  req: NextRequest,
  context: { params: Promise<any> }
) => Promise<Response> | Response;

type RouteModule = Partial<
  Record<'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE', RouteHandler>
>;

const STATIC_ROUTES: Record<string, RouteModule> = {
  '/api/admin/ai/insights': adminAiInsights as RouteModule,
  '/api/admin/ai/summary': adminAiSummary as RouteModule,
  '/api/admin/auth/login': adminAuthLogin as RouteModule,
  '/api/admin/auth/logout': adminAuthLogout as RouteModule,
  '/api/admin/auth/me': adminAuthMe as RouteModule,
  '/api/admin/blogs': adminBlogs as RouteModule,
  '/api/admin/blogs/upload': adminBlogsUpload as RouteModule,
  '/api/admin/careers': adminCareers as RouteModule,
  '/api/admin/careers/applications': adminCareerApplications as RouteModule,
  '/api/admin/communication/contacts': adminCommunicationContacts as RouteModule,
  '/api/admin/communication/templates': adminCommunicationTemplates as RouteModule,
  '/api/admin/communication/campaigns': adminCommunicationCampaigns as RouteModule,
  '/api/admin/communication/logs': adminCommunicationLogs as RouteModule,
  '/api/communication/unsubscribe': publicCommunicationUnsubscribe as RouteModule,
  '/api/webhooks/resend': resendWebhook as RouteModule,
  '/api/admin/cookies': adminCookies as RouteModule,
  '/api/admin/cookies/inventory': adminCookiesInventory as RouteModule,
  '/api/admin/dashboard': adminDashboard as RouteModule,
  '/api/admin/leads': adminLeads as RouteModule,
  '/api/admin/privacy/requests': adminPrivacyRequests as RouteModule,
  '/api/admin/reports/export': adminReportsExport as RouteModule,
  '/api/admin/settings': adminSettings as RouteModule,
  '/api/admin/settings/reset': adminSettingsReset as RouteModule,
  '/api/admin/visitors': adminVisitors as RouteModule,
  '/api/analytics/collect': analyticsCollect as RouteModule,
  '/api/blogs': publicBlogs as RouteModule,
  '/api/careers': publicCareers as RouteModule,
  '/api/careers/apply': publicCareersApply as RouteModule,
  '/api/consent': publicConsent as RouteModule,
  '/api/leads': publicLeads as RouteModule,
  '/api/xsearch': publicXSearch as RouteModule,
};

interface DynamicRoute {
  pattern: RegExp;
  paramName: string;
  module: RouteModule;
}

const DYNAMIC_ROUTES: DynamicRoute[] = [
  {
    pattern: /^\/api\/admin\/careers\/applications\/([^/]+)$/,
    paramName: 'id',
    module: adminCareerApplicationById as RouteModule,
  },
  {
    pattern: /^\/api\/admin\/blogs\/([^/]+)$/,
    paramName: 'id',
    module: adminBlogById as RouteModule,
  },
  {
    pattern: /^\/api\/admin\/careers\/([^/]+)$/,
    paramName: 'id',
    module: adminCareerById as RouteModule,
  },
  {
    pattern: /^\/api\/admin\/leads\/([^/]+)$/,
    paramName: 'id',
    module: adminLeadById as RouteModule,
  },
  {
    pattern: /^\/api\/admin\/visitors\/([^/]+)$/,
    paramName: 'id',
    module: adminVisitorById as RouteModule,
  },
  {
    pattern: /^\/api\/blogs\/([^/]+)$/,
    paramName: 'slug',
    module: publicBlogBySlug as RouteModule,
  },
  {
    pattern: /^\/api\/careers\/([^/]+)$/,
    paramName: 'slug',
    module: publicCareerBySlug as RouteModule,
  },
];

const MIME_TYPES: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
};

function getAllowedOrigins(): Set<string> {
  const isProd = process.env.NODE_ENV === 'production';
  const defaults = isProd
    ? ['https://spanyx.in', 'https://www.spanyx.in']
    : [
        'http://localhost:9001',
        'http://127.0.0.1:9001',
        'http://localhost:3000',
        'http://127.0.0.1:3000',
      ];
  if (process.env.FRONTEND_URL) {
    for (const o of process.env.FRONTEND_URL.split(',')) {
      const trimmed = o.trim().replace(/\/+$/, '');
      if (trimmed) defaults.push(trimmed);
    }
  }
  return new Set(defaults);
}

const ALLOWED_ORIGINS = getAllowedOrigins();

function applyCorsHeaders(req: http.IncomingMessage, res: http.ServerResponse): void {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Cookie');
  }
}

class PayloadTooLargeError extends Error {
  constructor() {
    super('Request body exceeds maximum allowed size');
    this.name = 'PayloadTooLargeError';
  }
}

function readRequestBody(req: http.IncomingMessage): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let aborted = false;

    req.on('data', (chunk: Buffer) => {
      if (aborted) return;
      totalBytes += chunk.length;
      if (totalBytes > MAX_REQUEST_BODY_BYTES) {
        aborted = true;
        reject(new PayloadTooLargeError());
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!aborted) resolve(Buffer.concat(chunks));
    });
    req.on('error', (err) => {
      if (!aborted) reject(err);
    });
  });
}

async function sendWebResponse(webRes: Response, nodeRes: http.ServerResponse): Promise<void> {
  nodeRes.statusCode = webRes.status;

  const setCookies =
    typeof webRes.headers.getSetCookie === 'function' ? webRes.headers.getSetCookie() : [];
  if (setCookies.length > 0) {
    nodeRes.setHeader('Set-Cookie', setCookies);
  }

  webRes.headers.forEach((value, key) => {
    if (key.toLowerCase() === 'set-cookie') return;
    nodeRes.setHeader(key, value);
  });

  const contentType = webRes.headers.get('content-type') || '';
  if (contentType.includes('text/event-stream') && webRes.body) {
    nodeRes.flushHeaders();
    const reader = webRes.body.getReader();
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        if (value) {
          nodeRes.write(Buffer.from(value));
        }
      }
    } finally {
      nodeRes.end();
    }
    return;
  }

  const arrayBuffer = await webRes.arrayBuffer();
  nodeRes.end(Buffer.from(arrayBuffer));
}

export async function handleHttpRequest(
  req: http.IncomingMessage,
  res: http.ServerResponse
): Promise<void> {
  applyCorsHeaders(req, res);

  const method = (req.method || 'GET').toUpperCase();
  if (method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  const host = req.headers.host || `localhost:${process.env.PORT || 4000}`;
  const rawUrl = req.url || '/';
  const parsedUrl = new URL(rawUrl, `http://${host}`);
  const pathname = parsedUrl.pathname.replace(/\/+$/, '') || '/';

  // 1. Health check endpoint (verifies SQLite readiness with SELECT 1)
  if (pathname === '/api/health' && method === 'GET') {
    try {
      const db = getDb();
      const ping = db.prepare('SELECT 1 as ok').get() as { ok?: number } | undefined;
      const jm = db.prepare('PRAGMA journal_mode').get() as { journal_mode?: string } | undefined;
      if (ping?.ok !== 1) throw new Error('Database ping failed');

      await sendWebResponse(
        NextResponse.json({
          status: 'ok',
          service: 'spanyx-backend',
          db: 'connected',
          journalMode: jm?.journal_mode || 'unknown',
          uptimeSeconds: Math.round(process.uptime()),
          timestamp: new Date().toISOString(),
        }),
        res
      );
    } catch {
      await sendWebResponse(
        NextResponse.json(
          {
            status: 'degraded',
            service: 'spanyx-backend',
            db: 'unreachable',
            timestamp: new Date().toISOString(),
          },
          { status: 503 }
        ),
        res
      );
    }
    return;
  }

  // 2. Serve uploaded blog images (/uploads/blogs/:filename)
  if (pathname.startsWith('/uploads/blogs/') && method === 'GET') {
    const filename = path.basename(pathname);
    const filePath = path.join(UPLOADS_ROOT, 'blogs', filename);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filename).toLowerCase();
      res.statusCode = 200;
      res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=604800');
      fs.createReadStream(filePath).pipe(res);
      return;
    }
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Uploaded file not found' }));
    return;
  }

  // 3. Match API routes
  let matchedModule: RouteModule | undefined = STATIC_ROUTES[pathname];
  let routeParams: Record<string, string> = {};

  if (!matchedModule) {
    for (const dyn of DYNAMIC_ROUTES) {
      const match = pathname.match(dyn.pattern);
      if (match) {
        matchedModule = dyn.module;
        routeParams = { [dyn.paramName]: decodeURIComponent(match[1]) };
        break;
      }
    }
  }

  if (!matchedModule) {
    await sendWebResponse(NextResponse.json({ error: 'API route not found' }, { status: 404 }), res);
    return;
  }

  const handler = matchedModule[method as keyof RouteModule];
  if (!handler) {
    await sendWebResponse(
      NextResponse.json({ error: `Method ${method} Not Allowed` }, { status: 405 }),
      res
    );
    return;
  }

  try {
    const headers = new Headers();
    for (const [key, val] of Object.entries(req.headers)) {
      if (val === undefined) continue;
      if (Array.isArray(val)) {
        for (const v of val) headers.append(key, v);
      } else {
        headers.set(key, val);
      }
    }
    if (!headers.has('x-forwarded-for') && req.socket.remoteAddress) {
      headers.set('x-forwarded-for', req.socket.remoteAddress);
    }

    const hasBody = method !== 'GET' && method !== 'HEAD';
    const bodyBuffer = hasBody ? await readRequestBody(req) : undefined;

    const webReq = new NextRequest(parsedUrl.toString(), {
      method,
      headers,
      body: hasBody && bodyBuffer && bodyBuffer.length > 0 ? new Uint8Array(bodyBuffer) : undefined,
    });

    const webRes = await handler(webReq, { params: Promise.resolve(routeParams) });
    await sendWebResponse(webRes, res);
  } catch (err) {
    if (err instanceof PayloadTooLargeError) {
      await sendWebResponse(
        NextResponse.json({ error: 'Payload too large (6 MB max).' }, { status: 413 }),
        res
      );
      return;
    }
    console.error(`[Spanyx Backend] Unhandled error on ${method} ${pathname}:`, err);
    await sendWebResponse(
      NextResponse.json({ error: 'Internal server error' }, { status: 500 }),
      res
    );
  }
}

const PORT = Number(process.env.PORT) || 4000;
const server = http.createServer((req, res) => {
  handleHttpRequest(req, res).catch((err) => {
    console.error('[Spanyx Backend] Fatal request handler error:', err);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Internal server error' }));
    }
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[Spanyx Backend] API server running on http://localhost:${PORT}`);
});
