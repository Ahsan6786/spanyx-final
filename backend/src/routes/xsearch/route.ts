import crypto from 'node:crypto';
import { NextRequest, NextResponse } from '../../http/nextCompat.ts';
import {
  prewarmGeminiConnection,
  runXSearchConversation,
  streamXSearchConversation,
  type XSearchChatMessage,
} from '../../ai/xsearch.ts';
import { getDb } from '../../db/index.ts';

// Sliding-window rate limiter per client IP (25 requests / 60s)
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 25;
const ipBuckets = new Map<string, number[]>();

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (ipBuckets.size > 2000) {
    for (const [key, timestamps] of ipBuckets) {
      const fresh = timestamps.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) ipBuckets.delete(key);
      else ipBuckets.set(key, fresh);
    }
  }

  const existing = ipBuckets.get(ip) || [];
  const fresh = existing.filter((t) => now - t < RATE_WINDOW_MS);

  if (fresh.length >= RATE_MAX_REQUESTS) {
    const oldest = fresh[0];
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000)
    );
    ipBuckets.set(ip, fresh);
    return { allowed: false, retryAfterSec };
  }

  fresh.push(now);
  ipBuckets.set(ip, fresh);
  return { allowed: true, retryAfterSec: 0 };
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'local';
}

function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function recordAnalyticsNonBlocking(
  visitorId: string,
  sessionId: string,
  intent: string,
  turnCount: number,
  suggestedService: string
): void {
  if (!visitorId || !sessionId) return;
  try {
    const db = getDb();
    const visitorExists = db
      .prepare('SELECT 1 FROM analytics_visitors WHERE visitor_id = ?')
      .get(visitorId);
    if (visitorExists) {
      db.prepare(
        `INSERT INTO analytics_events (id, visitor_id, session_id, event_name, event_category, page_url, metadata_json, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        crypto.randomUUID(),
        visitorId,
        sessionId,
        `xsearch_${intent}`,
        'xsearch',
        '/xsearch',
        JSON.stringify({ turn: turnCount, suggestedService }),
        new Date().toISOString()
      );
    }
  } catch {
    // Non-blocking telemetry
  }
}

export async function GET() {
  prewarmGeminiConnection();
  return NextResponse.json({ ready: true });
}

export async function POST(req: NextRequest) {
  const clientIp = getClientIp(req);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please wait ${rate.retryAfterSec} seconds before asking another question.`,
      },
      {
        status: 429,
        headers: { 'Retry-After': String(rate.retryAfterSec) },
      }
    );
  }

  try {
    const body = await req.json();
    const rawMessages = body?.messages;
    const wantsStream = Boolean(body?.stream);

    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      return NextResponse.json(
        { error: 'Please enter a question for XSearch.' },
        { status: 400 }
      );
    }

    if (rawMessages.length > 40) {
      return NextResponse.json(
        {
          error:
            'Conversation limit reached. Please start a new search or submit your project brief.',
        },
        { status: 400 }
      );
    }

    const sanitizedMessages: XSearchChatMessage[] = [];
    for (const item of rawMessages) {
      const role =
        item?.role === 'assistant'
          ? 'assistant'
          : item?.role === 'user'
          ? 'user'
          : null;
      if (!role) continue;
      const maxLen = role === 'user' ? 1500 : 3500;
      const content = sanitizeText(item?.content, maxLen);
      if (!content) continue;
      sanitizedMessages.push({ role, content });
    }

    const lastMessage = sanitizedMessages[sanitizedMessages.length - 1];
    if (!lastMessage || lastMessage.role !== 'user') {
      return NextResponse.json(
        { error: 'Please enter a valid question.' },
        { status: 400 }
      );
    }

    const visitorId = sanitizeText(body?.visitor_id, 64);
    const sessionId = sanitizeText(body?.session_id, 64);
    const turnCount = Math.ceil(sanitizedMessages.length / 2);

    if (wantsStream) {
      const encoder = new TextEncoder();
      const stream = new ReadableStream<Uint8Array>({
        async start(controller) {
          const sendEvent = (event: string, payload: unknown) => {
            controller.enqueue(
              encoder.encode(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`)
            );
          };

          try {
            const finalResult = await streamXSearchConversation(
              sanitizedMessages,
              (visibleReply) => {
                sendEvent('delta', { reply: visibleReply });
              }
            );

            sendEvent('done', { success: true, ...finalResult });
            recordAnalyticsNonBlocking(
              visitorId,
              sessionId,
              finalResult.intent,
              turnCount,
              finalResult.enquiryContext.suggestedService
            );
          } catch (err: any) {
            const rawMsg = err instanceof Error && err.message ? err.message : '';
            const message =
              rawMsg && rawMsg !== 'fetch failed'
                ? rawMsg
                : 'Unable to reach XSearch intelligence right now. Please try again.';
            sendEvent('error', { error: message });
          } finally {
            controller.close();
          }
        },
      });

      return new Response(stream, {
        status: 200,
        headers: {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          Connection: 'keep-alive',
          'X-Accel-Buffering': 'no',
        },
      });
    }

    const result = await runXSearchConversation(sanitizedMessages);
    recordAnalyticsNonBlocking(
      visitorId,
      sessionId,
      result.intent,
      turnCount,
      result.enquiryContext.suggestedService
    );

    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (err: any) {
    const rawMsg = err instanceof Error && err.message ? err.message : '';
    const message =
      rawMsg && rawMsg !== 'fetch failed'
        ? rawMsg
        : 'Unable to reach XSearch intelligence right now. Please try again in a moment.';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
