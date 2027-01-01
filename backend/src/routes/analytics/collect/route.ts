import { NextRequest, NextResponse } from '../../../http/nextCompat.ts';
import { getDb } from '../../../db/index.ts';
import crypto from 'node:crypto';

const geoIpCache = new Map<string, { country: string; region: string | null; expiresAt: number }>();

function extractClientIp(req: NextRequest): string | null {
  const raw =
    req.headers.get('cf-connecting-ip') ||
    req.headers.get('x-real-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0] ||
    '';
  const ip = raw.trim().replace(/^::ffff:/, '');
  if (!ip || ip === '127.0.0.1' || ip === '::1' || ip.startsWith('10.') || ip.startsWith('192.168.') || ip.startsWith('172.16.')) {
    return null;
  }
  return ip;
}

async function resolveGeoFromRequest(req: NextRequest, deviceInfo: any): Promise<{ country: string; region: string | null }> {
  const headerCountry =
    req.headers.get('cf-ipcountry') ||
    req.headers.get('x-vercel-ip-country') ||
    req.headers.get('x-country-code') ||
    '';
  const headerRegion =
    req.headers.get('x-vercel-ip-city') ||
    req.headers.get('x-vercel-ip-country-region') ||
    deviceInfo?.region ||
    null;

  const clientIp = extractClientIp(req);
  const cacheKey = clientIp || '__local__';
  if (!headerRegion || !headerCountry) {
    const cached = geoIpCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return { country: cached.country, region: cached.region };
    }
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 900);
      const endpoint = clientIp
        ? `http://ip-api.com/json/${encodeURIComponent(clientIp)}?fields=status,country,city`
        : 'http://ip-api.com/json/?fields=status,country,city';
      const geoRes = await fetch(endpoint, { signal: controller.signal });
      clearTimeout(timer);
      if (geoRes.ok) {
        const geoJson = (await geoRes.json()) as { status?: string; country?: string; city?: string };
        if (geoJson?.status === 'success' && geoJson.country) {
          const resolved = {
            country: geoJson.country,
            region: geoJson.city || headerRegion || null,
          };
          if (geoIpCache.size > 2000) geoIpCache.clear();
          geoIpCache.set(cacheKey, { ...resolved, expiresAt: Date.now() + 24 * 60 * 60 * 1000 });
          return resolved;
        }
      }
    } catch {
      // Fall back cleanly to header/timezone inference
    }
  }

  const codeMap: Record<string, string> = {
    IN: 'India',
    AE: 'United Arab Emirates',
    US: 'United States',
    GB: 'United Kingdom',
    SA: 'Saudi Arabia',
    QA: 'Qatar',
    KW: 'Kuwait',
    OM: 'Oman',
    BH: 'Bahrain',
    SG: 'Singapore',
    DE: 'Germany',
    FR: 'France',
    CA: 'Canada',
    AU: 'Australia',
    NL: 'Netherlands',
    PK: 'Pakistan',
    BD: 'Bangladesh',
  };

  if (headerCountry && headerCountry !== 'XX') {
    const upper = headerCountry.trim().toUpperCase();
    return { country: codeMap[upper] || upper, region: headerRegion };
  }

  if (deviceInfo?.country && deviceInfo.country !== 'Unknown') {
    return { country: deviceInfo.country, region: headerRegion };
  }

  const tz = String(deviceInfo?.timezone || '');
  if (tz.startsWith('Asia/Kolkata') || tz.startsWith('Asia/Calcutta')) return { country: 'India', region: headerRegion };
  if (tz.startsWith('Asia/Dubai') || tz.startsWith('Asia/Abu_Dhabi')) return { country: 'United Arab Emirates', region: headerRegion || 'Dubai' };
  if (tz.startsWith('Asia/Riyadh')) return { country: 'Saudi Arabia', region: headerRegion };
  if (tz.startsWith('Asia/Qatar')) return { country: 'Qatar', region: headerRegion };
  if (tz.startsWith('Asia/Singapore')) return { country: 'Singapore', region: headerRegion };
  if (tz.startsWith('Europe/London')) return { country: 'United Kingdom', region: headerRegion };
  if (tz.startsWith('Europe/Berlin')) return { country: 'Germany', region: headerRegion };
  if (tz.startsWith('Europe/Paris')) return { country: 'France', region: headerRegion };
  if (tz.startsWith('America/Toronto') || tz.startsWith('America/Vancouver')) return { country: 'Canada', region: headerRegion };
  if (tz.startsWith('America/')) return { country: 'United States', region: headerRegion };
  if (tz.startsWith('Australia/')) return { country: 'Australia', region: headerRegion };

  return { country: 'India', region: headerRegion };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      type, // 'pageview' | 'heartbeat' | 'event'
      visitor_id,
      session_id,
      page_url,
      page_title,
      referrer,
      device_info,
      utm_params,
      event_data,
      metrics,
    } = body;

    if (!visitor_id || !session_id) {
      return NextResponse.json({ error: 'visitor_id and session_id required' }, { status: 400 });
    }

    // Never count admin portal views or logged-in admin sessions in public analytics
    const cleanPageUrl = String(page_url || '').trim();
    const isAdminSessionCookie = Boolean(req.cookies?.get('spanyx_admin_session')?.value);
    if (cleanPageUrl.startsWith('/admin') || isAdminSessionCookie) {
      return NextResponse.json({ ignored: true, reason: 'Admin session excluded' }, { status: 200 });
    }

    let db: any;
    try {
      db = getDb();
    } catch (dbErr) {
      console.warn('Analytics DB unavailable:', dbErr);
      return NextResponse.json({ success: true, queued: true });
    }

    // 1. Check Analytics Consent
    try {
      const consent = db.prepare(`SELECT analytics FROM consent_records WHERE visitor_id = ?`).get(visitor_id) as any;
      if (consent && consent.analytics !== 1) {
        return NextResponse.json({ ignored: true, reason: 'Analytics consent not granted' }, { status: 200 });
      }
    } catch {
      // If consent table is temporarily unreachable, proceed gracefully
    }

    const now = new Date().toISOString();
    const resolvedGeo = await resolveGeoFromRequest(req, device_info);

    // 2. Upsert Visitor
    const existingVisitor = db.prepare(`SELECT * FROM analytics_visitors WHERE visitor_id = ?`).get(visitor_id) as any;
    if (existingVisitor) {
      db.prepare(`
        UPDATE analytics_visitors
        SET last_visit_at = ?,
            updated_at = ?,
            country = COALESCE(NULLIF(country, 'Unknown'), ?),
            region = COALESCE(region, ?)
        WHERE visitor_id = ?
      `).run(now, now, resolvedGeo.country, resolvedGeo.region, visitor_id);
    } else {
      db.prepare(`
        INSERT INTO analytics_visitors (
          id, visitor_id, first_visit_at, last_visit_at, visit_count,
          device_category, browser, browser_version, os, screen_resolution,
          language, country, region, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        crypto.randomUUID(),
        visitor_id,
        now,
        now,
        1,
        device_info?.deviceCategory || 'Desktop',
        device_info?.browser || 'Unknown',
        device_info?.browserVersion || null,
        device_info?.os || 'Unknown',
        device_info?.screenResolution || null,
        device_info?.language || 'en',
        resolvedGeo.country,
        resolvedGeo.region,
        now,
        now
      );
    }

    // 3. Upsert Session
    const existingSession = db.prepare(`SELECT * FROM analytics_sessions WHERE session_id = ?`).get(session_id) as any;
    if (existingSession) {
      const rawDuration = Number(metrics?.sessionDuration || metrics?.timeSpent || 0);
      const duration = Number.isFinite(rawDuration) ? Math.max(0, Math.min(14400, Math.round(rawDuration))) : 0;
      const isEngaged = duration > 10 || existingSession.pageviews_count > 1 ? 1 : 0;
      const isBounce = existingSession.pageviews_count <= 1 && duration < 10 ? 1 : 0;

      db.prepare(`
        UPDATE analytics_sessions
        SET ended_at = ?,
            duration_seconds = MAX(duration_seconds, ?),
            pageviews_count = pageviews_count + (CASE WHEN ? = 'pageview' THEN 1 ELSE 0 END),
            exit_page = ?,
            is_bounce = ?,
            is_engaged = ?
        WHERE session_id = ?
      `).run(
        now,
        duration,
        type,
        page_url || existingSession.exit_page,
        isBounce,
        isEngaged,
        session_id
      );
    } else {
      // Determine traffic source
      let source = 'Direct';
      const ref = referrer || '';
      if (utm_params?.utm_source) {
        source = `Campaign: ${utm_params.utm_source}`;
      } else if (ref.includes('/admin') || ref.includes('spanyx.in') || ref.includes('localhost')) {
        source = 'Direct';
      } else if (ref.includes('google.') || ref.includes('bing.') || ref.includes('duckduckgo.')) {
        source = 'Organic Search';
      } else if (
        ref.includes('linkedin.') ||
        ref.includes('twitter.') ||
        ref.includes('x.com') ||
        ref.includes('instagram.') ||
        ref.includes('facebook.') ||
        ref.includes('fb.com') ||
        ref.includes('youtube.') ||
        ref.includes('youtu.be') ||
        ref.includes('threads.net')
      ) {
        source = 'Social Media';
      } else if (ref) {
        try {
          const domain = new URL(ref).hostname.replace(/^www\./, '');
          if (domain && !domain.includes('spanyx.in') && domain !== 'localhost') {
            source = `Referral (${domain})`;
          }
        } catch {
          source = 'Referral';
        }
      }

      let referringDomain = null;
      if (ref) {
        try {
          referringDomain = new URL(ref).hostname;
        } catch {}
      }

      db.prepare(`
        INSERT INTO analytics_sessions (
          id, session_id, visitor_id, started_at, ended_at, duration_seconds,
          pageviews_count, entry_page, exit_page, referrer, referring_domain,
          traffic_source, utm_source, utm_medium, utm_campaign, utm_term, utm_content,
          is_bounce, is_engaged, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        crypto.randomUUID(),
        session_id,
        visitor_id,
        now,
        now,
        0,
        1,
        page_url,
        page_url,
        referrer || null,
        referringDomain,
        source,
        utm_params?.utm_source || null,
        utm_params?.utm_medium || null,
        utm_params?.utm_campaign || null,
        utm_params?.utm_term || null,
        utm_params?.utm_content || null,
        1,
        0,
        now
      );

      // Record Campaign Attribution if UTM exists
      if (utm_params && (utm_params.utm_source || utm_params.utm_campaign)) {
        db.prepare(`
          INSERT INTO campaign_attribution (
            id, session_id, visitor_id, utm_source, utm_medium, utm_campaign,
            utm_term, utm_content, referrer, landing_page, attribution_model, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          crypto.randomUUID(),
          session_id,
          visitor_id,
          utm_params.utm_source || null,
          utm_params.utm_medium || null,
          utm_params.utm_campaign || null,
          utm_params.utm_term || null,
          utm_params.utm_content || null,
          referrer || null,
          page_url,
          'last_touch',
          now
        );
      }
    }

    // 4. Record Pageview
    if (type === 'pageview') {
      let pageCategory = 'general';
      if (page_url.includes('/industries/')) pageCategory = 'industry_detail';
      else if (page_url === '/industries') pageCategory = 'industries_directory';
      else if (page_url.includes('/what-we-create/')) pageCategory = 'service_detail';
      else if (page_url.includes('/about')) pageCategory = 'about';
      else if (page_url.includes('/terms') || page_url.includes('/privacy')) pageCategory = 'legal';
      else if (page_url === '/' || page_url === '') pageCategory = 'homepage';

      db.prepare(`
        INSERT INTO analytics_pageviews (
          id, session_id, visitor_id, page_url, page_title, page_category,
          entered_at, exited_at, time_spent_seconds, scroll_depth, previous_page, next_page
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        crypto.randomUUID(),
        session_id,
        visitor_id,
        page_url,
        page_title || page_url,
        pageCategory,
        now,
        null,
        0,
        0,
        referrer || null,
        null
      );
    } else if (type === 'heartbeat') {
      // Update dwell time & scroll depth on latest pageview
      const rawTimeSpent = Number(metrics?.timeSpent || 0);
      const timeSpent = Number.isFinite(rawTimeSpent) ? Math.max(0, Math.min(14400, Math.round(rawTimeSpent))) : 0;
      const scrollDepth = Math.min(100, Math.max(0, Number(metrics?.scrollDepth || 0)));

      db.prepare(`
        UPDATE analytics_pageviews
        SET exited_at = ?,
            time_spent_seconds = MAX(time_spent_seconds, ?),
            scroll_depth = MAX(scroll_depth, ?)
        WHERE id = (
          SELECT id FROM analytics_pageviews
          WHERE session_id = ? AND page_url = ?
          ORDER BY entered_at DESC LIMIT 1
        )
      `).run(now, timeSpent, scrollDepth, session_id, page_url);
    } else if (type === 'event' && event_data) {
      // Record Event
      db.prepare(`
        INSERT INTO analytics_events (
          id, session_id, visitor_id, event_name, event_category,
          element_id, element_text, page_url, metadata_json, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        crypto.randomUUID(),
        session_id,
        visitor_id,
        event_data.name || 'interaction',
        event_data.category || 'general',
        event_data.elementId || null,
        event_data.elementText || null,
        page_url,
        event_data.metadata ? JSON.stringify(event_data.metadata) : null,
        now
      );
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.warn('Analytics collector error (handled):', err?.message || err);
    return NextResponse.json({ success: false, handled: true }, { status: 200 });
  }
}

