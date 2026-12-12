import type { NextRequest } from './nextCompat.ts';

const buckets = new Map<string, number[]>();

/** Extracts the originating client IP behind Nginx / reverse proxies. */
export function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'local';
}

/** Sliding-window per-key rate limiter for public API endpoints. */
export function checkSlidingRateLimit(
  namespace: string,
  ip: string,
  windowMs: number,
  maxRequests: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const bucketKey = `${namespace}:${ip}`;

  if (buckets.size > 4000) {
    for (const [k, stamps] of buckets) {
      const recent = stamps.filter((t) => now - t < windowMs);
      if (recent.length === 0) buckets.delete(k);
      else buckets.set(k, recent);
    }
  }

  const existing = buckets.get(bucketKey) || [];
  const fresh = existing.filter((t) => now - t < windowMs);

  if (fresh.length >= maxRequests) {
    const oldest = fresh[0];
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    buckets.set(bucketKey, fresh);
    return { allowed: false, retryAfterSec };
  }

  fresh.push(now);
  buckets.set(bucketKey, fresh);
  return { allowed: true, retryAfterSec: 0 };
}
