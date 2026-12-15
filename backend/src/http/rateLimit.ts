import type { NextRequest } from './nextCompat.ts';
import { getDb } from '../db/index.ts';

const buckets = new Map<string, number[]>();
let rateTableReady = false;

function ensureRateLimitTable() {
  if (rateTableReady) return;
  try {
    const db = getDb();
    db.exec(`
      CREATE TABLE IF NOT EXISTS rate_limit_buckets (
        bucket_key TEXT PRIMARY KEY,
        timestamps_json TEXT NOT NULL,
        updated_at INTEGER NOT NULL
      );
    `);
    rateTableReady = true;
  } catch {
    // Fall back to in-memory only if DB unavailable
  }
}

/** Extracts the originating client IP behind Nginx / reverse proxies. */
export function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'local';
}

/** Hybrid memory + SQLite sliding-window rate limiter surviving restarts. */
export function checkSlidingRateLimit(
  namespace: string,
  ip: string,
  windowMs: number,
  maxRequests: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const bucketKey = `${namespace}:${ip}`;
  ensureRateLimitTable();

  if (buckets.size > 4000) {
    for (const [k, stamps] of buckets) {
      const recent = stamps.filter((t) => now - t < windowMs);
      if (recent.length === 0) buckets.delete(k);
      else buckets.set(k, recent);
    }
  }

  let existing = buckets.get(bucketKey);
  if (!existing && rateTableReady) {
    try {
      const row = getDb()
        .prepare(`SELECT timestamps_json FROM rate_limit_buckets WHERE bucket_key = ?`)
        .get(bucketKey) as { timestamps_json: string } | undefined;
      if (row?.timestamps_json) {
        const parsed = JSON.parse(row.timestamps_json);
        if (Array.isArray(parsed)) existing = parsed;
      }
    } catch {
      existing = [];
    }
  }

  const fresh = (existing || []).filter((t) => typeof t === 'number' && now - t < windowMs);

  if (fresh.length >= maxRequests) {
    const oldest = fresh[0];
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    buckets.set(bucketKey, fresh);
    return { allowed: false, retryAfterSec };
  }

  fresh.push(now);
  buckets.set(bucketKey, fresh);

  if (rateTableReady) {
    try {
      getDb()
        .prepare(`
          INSERT INTO rate_limit_buckets (bucket_key, timestamps_json, updated_at)
          VALUES (?, ?, ?)
          ON CONFLICT(bucket_key) DO UPDATE SET
            timestamps_json = excluded.timestamps_json,
            updated_at = excluded.updated_at
        `)
        .run(bucketKey, JSON.stringify(fresh), now);
    } catch {
      // Non-fatal persistence fallback
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}
