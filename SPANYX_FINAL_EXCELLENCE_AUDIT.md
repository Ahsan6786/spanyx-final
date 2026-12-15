# SPANYX — Final Website Excellence Audit

**Audit Date:** December 15, 2026  
**Scope:** Read-Only Full-Stack, UI/UX, Performance, SEO, Security, Accessibility & Conversion Audit  
**Codebase:** `/Users/ahsanimamkhan/Desktop/spanyx-official` (Next.js 15 App Router + Node.js 22/26 SQLite Backend)  
**Target Canonical Origin:** `https://spanyx.in` (currently running pre-DNS on `http://13.200.155.107/` and locally on `http://localhost:9001`)

---

## 1. Executive Summary

SPANYX has a strong engineering foundation: a custom Next.js 15 App Router frontend paired with a lightweight Node.js backend, WAL-mode SQLite persistence (`spanyx_intelligence.db`), Gemini-powered conversational discovery (**XSearch**), an enterprise **Admin Console** (Leads, Communication Centre, Careers, Blogs, Analytics, Privacy/Consent, Settings with transactional Business Data Reset), and **Resend** email integration.

Across 12 public routes tested in headless Chrome at `320px`, `390px`, `768px`, `1280px`, and `1920px`, the site achieved **0 horizontal overflows**, **0 console errors**, **0 uncaught page errors**, **0 empty links**, and **100/100** in Lighthouse **Accessibility**, **Best Practices**, and **SEO** across all 11 audited routes (22 mobile/desktop runs).

However, **SPANYX is not yet at a 10/10 international production standard**. Five concrete blockers and gaps remain before public launch:
1. **Unverified `spanyx.in` DNS, HTTPS & Resend Domain:** Until `spanyx.in` DNS points to `13.200.155.107`, Certbot HTTPS is activated (`deploy/nginx/spanyx.conf` Section B), and `spanyx.in` SPF/DKIM/DMARC records are verified in Resend, live transactional/marketing emails to external customers fail with Resend `403` (`onboarding@resend.dev` sandbox restriction).
2. **Missing Next.js Error Boundaries (`error.tsx` / `global-error.tsx`) & Route Loading Skeletons:** Any runtime error on dynamic routes renders Next.js's generic fallback screen.
3. **Throttled Mobile Performance on 3 Key Pages (`/about` 86, `/services` 84, `/blog` 91):** Driven by a monolithic `10,900+`-line render-blocking `globals.css` (`~420 ms` blocking on 4G mobile) and client-side `/api/blogs` fetching on `/blog` (`3.48s` mobile LCP).
4. **Incomplete Trust & Local Business Signals:** No public physical address, phone/WhatsApp, social profile links (`sameAs`), client testimonials, or `/case-studies` page (omitted because business inputs were not yet provided).
5. **Security & Spam Hardening Gaps:** In-memory sliding rate limiting resets on PM2 restart, `backend` `xlsx@0.18.5` carries a known high-severity `npm audit` advisory, blog image URLs accept external `http://` URLs, and public forms lack honeypot/CAPTCHA-free bot heuristics.

---

## 2. Website Architecture Overview

| Layer | Technology & Implementation |
| :--- | :--- |
| **Frontend** | Next.js `15.5.28` (App Router, React 19, TypeScript), `next/font/google` + local `.woff2` fonts (`Inter`, `DM Sans`, `JetBrains Mono`), GSAP ScrollTrigger (`StackedShowcase`), WebGL2/GSAP demo (`/demo/spanyx-supply/`), custom CSS (`frontend/app/globals.css`, `xsearch.css`, `admin.css`). |
| **Backend** | Custom Node.js HTTP server (`backend/src/server.ts`, zero Express overhead), `tsx`/native TypeScript (`node --env-file-if-exists=.env src/server.ts`), Next-compatible route adapters (`backend/src/http/nextCompat.ts`). |
| **Database** | **SQLite** via Node built-in `node:sqlite` (`DatabaseSync`) in WAL mode (`backend/src/db/index.ts`, `SCHEMA_USER_VERSION = 2`), 28 tables covering leads, analytics, consent, blogs, careers, communication, and admin audit logs. *(Note: Not PostgreSQL.)* |
| **AI Integration** | Google Gemini API (`backend/src/ai/gemini.ts`, `backend/src/ai/xsearch.ts`) with SSE streaming for XSearch and cached admin insights (`ai_cache`). |
| **Email & Compliance** | Resend REST API (`backend/src/email/emailService.ts`) with 10 corporate templates (`marketingTemplates.ts`), transactional acknowledgements (`contactConfirmation.ts`), HMAC unsubscribe tokens, and Svix webhook verification (`/api/webhooks/resend`). |
| **Deployment** | AWS EC2 `t4g.micro` (ARM64, Ubuntu 24.04, `13.200.155.107`), Nginx reverse proxy (`deploy/nginx/spanyx.conf`), PM2 process management, persistent EBS `/var/lib/spanyx/`. |

---

## 3. Overall Quality Score

| Category | Score / 10 | Justification |
| :--- | :---: | :--- |
| **UI / Visual Design** | **8.7 / 10** | Crisp white/dark-navy/SPANYX-blue identity, consistent editorial layout, zero glassmorphism clutter on public/admin pages; minor spacing and card-height polish opportunities. |
| **UX & Interactions** | **8.6 / 10** | Smooth Dynamic Island nav, black `/contact` overlay/page with drifting cyan-blue glow, XSearch multi-turn lead capture; missing route `loading.tsx` skeletons and `error.tsx` boundaries. |
| **Responsive Design** | **9.4 / 10** | Verified `0` horizontal overflows across all 12 public routes at `320px`, `390px`, `768px`, `1280px`, and `1920px`; admin console calibrated for mobile + dark mode. |
| **Frontend Architecture** | **8.0 / 10** | Clean App Router structure and typed data modules, but `frontend/app/globals.css` (~11,000 lines) is monolithic and `/blog` uses client-side fetching instead of SSR. |
| **Backend Architecture** | **8.4 / 10** | Modular route handlers, WAL SQLite, transactional reset with audit logging, centralized Resend service; in-memory rate limiter resets on restart and `/api/health` is minimal. |
| **Performance** | **8.5 / 10** | Desktop scores `99–100` on 9/11 pages (`CLS = 0`); mobile hits `95–100` on 7/11 pages, while `/about` (86), `/services` (84), `/blog` (91), and `/industries/real-estate` (92) trail due to `globals.css` blocking and client fetch. |
| **SEO & Search Visibility** | **9.2 / 10** | `100/100` Lighthouse SEO across all 11 routes, `en-IN` lang, `<= 60` char titles, `120–155` char descriptions, `308` redirects, valid JSON-LD, `46`-URL sitemap with `0` broken links; lacks `/case-studies` and `LocalBusiness` NAP data. |
| **Security & Privacy** | **7.8 / 10** | HttpOnly/SameSite cookies, parameterized SQLite, Svix webhook verification, CORS restriction in prod; `xlsx@0.18.5` high advisory, no magic-byte upload check, no `spanyx.in` SPF/DKIM/DMARC verified yet. |
| **Accessibility** | **9.8 / 10** | `100/100` Lighthouse Accessibility across all 11 audited routes, skip-to-content link, `:focus-visible`, `prefers-reduced-motion`, modal focus trap, `>= 44px` touch targets; minor `target-size` / ARIA edge cases outside sampled routes should be re-checked periodically. |
| **Content & Branding** | **8.2 / 10** | Clear positioning, consistent India context, `"studio"` terminology cleaned up; lacks verifiable client case studies, testimonials, and physical office/phone trust signals. |
| **Conversion Optimization** | **8.4 / 10** | Strong Contact overlay, XSearch lead capture, and automated acknowledgement emails; blocked on live external email delivery until `spanyx.in` is verified in Resend. |
| **Production Readiness** | **7.4 / 10** | Strong local builds and EC2 prep, but DNS (`spanyx.in`), SSL (`certbot`), Resend domain verification, automated S3 backup verification, and `error.tsx` boundaries are still pending. |
| **Weighted Overall Score** | **8.5 / 10** | **Strong pre-launch candidate; needs Phase 1–3 fixes + DNS/Resend activation to reach 10/10.** |

---

## 4. Critical Issues (Must Fix Before Production Launch)

1. **`EXC-01` — `spanyx.in` DNS, HTTPS & Resend Domain Unverified (`UNVERIFIED` Live Delivery)**
   - **Where:** `deploy/nginx/spanyx.conf`, `backend/.env` (`RESEND_FROM_EMAIL=onboarding@resend.dev`)
   - **Impact:** Live Resend API calls to external customer emails return `403` sandbox error. Site currently runs over HTTP on `13.200.155.107`.
   - **Fix:** Point `@` and `www` A records for `spanyx.in` to `13.200.155.107`, run `certbot --nginx -d spanyx.in -d www.spanyx.in`, enable Nginx Section (B), add Resend SPF/DKIM/DMARC records for `spanyx.in`, and set `RESEND_FROM_EMAIL=hello@spanyx.in`.

2. **`EXC-02` — Missing `app/error.tsx` and `app/global-error.tsx` Boundaries**
   - **Where:** `frontend/app/`
   - **Impact:** Any unhandled client/server exception renders Next.js's unbranded generic error screen with no recovery CTA or SPANYX navigation.
   - **Fix:** Add `frontend/app/error.tsx` and `frontend/app/global-error.tsx` matching `NotFoundContent.tsx` with a `"Try Again"` reset button and `"Back to Home"` link.

3. **`EXC-03` — Email Templates Reference `spanyx-final.vercel.app` Logo URL**
   - **Where:** `backend/src/email/templates/contactConfirmation.ts:118`, `backend/src/email/templates/marketingTemplates.ts:14`, `backend/src/routes/communication/unsubscribe/route.ts:19`
   - **Impact:** Transactional and marketing emails depend on the legacy Vercel preview URL for the logo asset.
   - **Fix:** Switch `LOGO_URL` to `https://spanyx.in/logos/logo.webp` (or PNG for Outlook compatibility) once `spanyx.in` HTTPS is live.

4. **`EXC-04` — Insecure `xlsx@0.18.5` Dependency in Backend**
   - **Where:** `backend/package.json:17`, `backend/src/routes/admin/reports/export/route.ts`
   - **Impact:** `npm audit --omit=dev` flags high-severity Prototype Pollution & ReDoS advisories in `xlsx@0.18.5`.
   - **Fix:** Replace `xlsx` with `exceljs` (or `csv-stringify` for CSV exports) in `admin/reports/export/route.ts`.

---

## 5. High-Priority Issues

1. **`EXC-05` — Monolithic `globals.css` (~11,000 lines) Hurts Mobile LCP**
   - **Where:** `frontend/app/globals.css`
   - **Impact:** Causes `~420–450 ms` render-blocking delay on throttled 4G mobile (`/about` P=86, `/services` P=84, `/blog` P=91).
   - **Fix:** Extract route-specific CSS (`about`, `services`, `industries`, `careers`, `blog`, `legal`) into route-level CSS files or CSS Modules imported only by those pages.

2. **`EXC-06` — `/blog` & `/blog/[slug]` Fetch Published Articles Client-Side**
   - **Where:** `frontend/components/BlogPageContent.tsx:41-55`
   - **Impact:** Delays mobile LCP to `3.48s` (`P=91`) and prevents search crawlers without JS execution from indexing article cards directly in initial SSR HTML.
   - **Fix:** Fetch initial published blogs in the Server Component (`frontend/app/blog/page.tsx` with `revalidate = 60` or `dynamic = 'force-dynamic'`) and pass `initialBlogs` as props.

3. **`EXC-07` — Upload Route Lacks Magic-Byte Inspection & Allows Arbitrary `http://` URLs**
   - **Where:** `backend/src/routes/admin/blogs/upload/route.ts:38-73`
   - **Impact:** Checks MIME header/base64 prefix without verifying file magic bytes, and allows `http://` external image URLs (causing mixed-content warnings once `spanyx.in` is HTTPS).
   - **Fix:** Validate PNG/JPEG/WebP/GIF magic bytes on uploaded buffers and reject `http://` external URLs in favor of `https://` or relative `/uploads/...` paths.

4. **`EXC-08` — In-Memory Rate Limiter & Unbounded Bot Submissions**
   - **Where:** `backend/src/http/rateLimit.ts`, `backend/src/routes/leads/route.ts`, `backend/src/routes/careers/apply/route.ts`
   - **Impact:** Rate-limit counters reset on PM2 restart/cluster reload, and public forms lack a silent honeypot field or duplicate-payload hash check.
   - **Fix:** Add an invisible honeypot field (`company_fax` / `_hp`) on Contact, XSearch, and Career forms plus a 5-minute duplicate `(email + message)` guard in `POST /api/leads`.

---

## 6. Medium-Priority Improvements

1. **`EXC-09` — Missing `loading.tsx` Skeletons on Dynamic Routes**
   - Add `loading.tsx` under `frontend/app/blog/` and `frontend/app/admin/` for smoother route transitions.
2. **`EXC-10` — Speed Index Variance from 6s Consent Overlay Timer**
   - In `frontend/components/cookies/CookieManager.tsx`, the 6s idle fallback timer shifts Speed Index (`3.2s–7.7s` on `/industries` and `/industries/real-estate`). Consider a compact bottom-bar consent banner instead of a full-screen backdrop modal on first idle paint.
3. **`EXC-11` — Missing Public Trust Signals & Case Studies**
   - No `/case-studies` page, testimonials, phone/WhatsApp, or physical office address are shown (awaiting verified business inputs).
4. **`EXC-12` — Hero Hero-Video Autoplay vs Mobile LCP Tradeoff**
   - `ServiceDetailPage.tsx` now plays hero videos immediately on open (`preload="auto"`), which improves UX as requested but increases initial mobile byte transfer on `/what-we-create/[slug]`. Monitor live field CrUX metrics after launch.
5. **`EXC-13` — Legacy Unreferenced PNGs in `public/images/services/`**
   - Unused `scroll-showcase.png` (`900.5 KB`) and legacy fallbacks can be audited and pruned after confirming zero `<picture>` / CSS references.

---

## 7. Low-Priority Improvements

1. **`EXC-14` — `apple-touch-icon` & `favicon.ico` Variants:** Ensure `app/apple-icon.png` (`180x180`) and `favicon.ico` (`32x32`) exist in `frontend/app/` for iOS Safari bookmarks.
2. **`EXC-15` — Backend `/api/health` Database Readiness Check:** Enhance `GET /api/health` in `backend/src/server.ts:271` to run a fast `SELECT 1` SQLite check and return `{ status: 'ok', db: 'connected', uptime }`.
3. **`EXC-16` — `postcss` Dev/Build Advisories:** Upgrade Next.js minor/patch when convenient to clear the 2 `postcss` advisories reported by `npm audit`.

---

## 8. Page-by-Page Audit

| Route | Condition & Scores (M / D) | Problems / Missing Elements | Priority | Relevant File(s) |
| :--- | :--- | :--- | :---: | :--- |
| `/` | P: 95/100, A: 100, BP: 100, SEO: 100 | `globals.css` render-blocking; lacks testimonials/case study proof | Medium | `frontend/app/page.tsx`, `HeroSection.tsx`, `StackedShowcase.tsx` |
| `/about` | P: 86/100, A: 100, BP: 100, SEO: 100 | Mobile LCP `4.15s` due to `globals.css` + consent modal overlay; no office address | High | `frontend/app/about/page.tsx`, `AboutPageContent.tsx` |
| `/services` | P: 84/100, A: 100, BP: 100, SEO: 100 | Mobile LCP `4.56s` (`globals.css` blocking); desktop weight `5.3 MB` when videos buffer | High | `frontend/app/services/page.tsx`, `ServicesPageContent.tsx` |
| `/what-we-create/[slug]` | `ai-agents`: P 100/100, A 100, BP 100, SEO 100 | Immediate video `preload="auto"` may raise mobile data usage | Medium | `frontend/app/what-we-create/[slug]/page.tsx`, `ServiceDetailPage.tsx` |
| `/industries` | P: 95/91, A: 100, BP: 100, SEO: 100 | Desktop Speed Index `3.9s` from 6s idle consent modal | Medium | `frontend/app/industries/page.tsx`, `IndustriesPageContent.tsx` |
| `/industries/[slug]` | `real-estate`: P 92/92, A 100, BP 100, SEO 100 | Speed Index `7.7s` (mobile) from idle consent overlay | Medium | `frontend/app/industries/[slug]/page.tsx`, `IndustryDetailPage.tsx` |
| `/xsearch` | P: 100/100, A: 100, BP: 100, SEO: 100 | Clean UI + SSR H1 fallback; no static FAQ section (removed per design preference) | Low | `frontend/app/xsearch/page.tsx`, `XSearchExperience.tsx` |
| `/blog` & `/blog/[slug]` | P: 91/98, A: 100, BP: 100, SEO: 100 | Client-side `/api/blogs` fetch delays mobile LCP (`3.48s`) and SSR crawlability | High | `frontend/app/blog/page.tsx`, `BlogPageContent.tsx` |
| `/careers` & `/careers/[slug]` | P: 100/100, A: 100, BP: 100, SEO: 100 | Clean cards, green dot removed; add honeypot spam guard on apply form | Low | `frontend/app/careers/page.tsx`, `CareersPageContent.tsx` |
| `/contact` | P: 100/100, A: 100, BP: 100, SEO: 100 | Sleek centered dark cyan-blue UI + `spanyx.ai@gmail.com`; lacks phone/office address | Medium | `frontend/app/contact/page.tsx`, `ContactOverlay.tsx` |
| `/privacy-policy` & `/terms-and-conditions` | P: 100/100, A: 100, BP: 100, SEO: 100 | Clean, `aria-required-*` fixed | Low | `frontend/components/UnifiedLegalPage.tsx`, `LiquidGlassLegalTabs.tsx` |
| `/admin/*` | Functional, mobile + dark mode calibrated | Needs `loading.tsx` skeletons; Communication live sending blocked until `spanyx.in` Resend DNS verified | High | `frontend/app/admin/communication/`, `admin/settings/page.tsx`, `AdminShell.tsx` |

---

## 9. Backend and Database Findings

- **Database Engine:** SQLite (`node:sqlite` `DatabaseSync` in WAL mode, `SCHEMA_USER_VERSION = 2`) with 28 tables in `backend/src/db/index.ts` and `communicationSchema.ts`.
- **Lead & Inquiry Capture (`backend/src/routes/leads/route.ts`):** Validates email format, computes lead score, inserts into `leads` + `lead_activities`, syncs into `communication_contacts` + `communication_inquiries`, and dispatches Resend acknowledgement asynchronously so temporary email failures never fail user submissions.
- **Business Data Reset (`backend/src/routes/admin/settings/reset/route.ts`):** Atomically clears 18 operational tables (`BEGIN IMMEDIATE ... COMMIT`), enforces `RESET SPANYX DATA` confirmation + admin session, preserves `admins`, `admin_sessions`, `email_templates`, `blogs`, `career_postings`, and `system_settings`, and logs to `admin_audit_logs`.
- **Gaps Identified:**
  1. `xlsx@0.18.5` in `admin/reports/export/route.ts` (high-severity advisory).
  2. In-memory rate limiter (`backend/src/http/rateLimit.ts`) is not persistent across restarts.
  3. Blog upload (`admin/blogs/upload/route.ts`) lacks magic-byte verification and permits `http://` external URLs.
  4. `/api/health` (`server.ts:271`) does not verify SQLite read/write readiness.

---

## 10. Performance Findings (Verified 3-Run Median Lighthouse)

Measured via Lighthouse `13.8.0` + headless Chrome against `NODE_ENV=production NEXT_PUBLIC_SITE_URL=https://spanyx.in next build && next start` (JSON reports in `/reports`):

- **Passing >= 95 Performance:** `/` (M: 95, D: 100), `/about` (D: 99), `/services` (D: 100), `/industries` (M: 95), `/xsearch` (M: 100, D: 100), `/careers` (M: 100, D: 100), `/blog` (D: 98), `/contact` (M: 100, D: 100), `/what-we-create/ai-agents` (M: 100, D: 100), `/privacy-policy` (M: 100, D: 100).
- **Below 95 Performance:**
  - `/about` Mobile: **86** (`LCP 4.15s`) — `globals.css` render-blocking (~420 ms) + font/hydration.
  - `/services` Mobile: **84** (`LCP 4.56s`) — `globals.css` render-blocking + first card image discovery.
  - `/blog` Mobile: **91** (`LCP 3.48s`) — client-side `/api/blogs` fetch.
  - `/industries` Desktop: **91** (`SI 3.9s`), `/industries/real-estate` (M: 92, D: 92, `SI 7.7s/3.2s`) — 6s idle consent modal paint.

---

## 11. Security Findings

- **Verified Strong Controls:**
  - `RESEND_API_KEY` and `GEMINI_API_KEY` are strictly server-side (`frontend/` secret scan returned `CLEAN_FRONTEND`).
  - Admin auth uses `HttpOnly`, `SameSite` cookies (`secure` on HTTPS), SHA-256 session tokens, and IP brute-force rate limiting (`10` attempts / 15 min).
  - Production CORS in `backend/src/server.ts` restricts origins to `https://spanyx.in` and `https://www.spanyx.in`.
  - Resend webhook (`/api/webhooks/resend`) supports Svix HMAC-SHA256 signature verification (`RESEND_WEBHOOK_SECRET`).
  - Email service sanitizes headers against CRLF injection and enforces `Idempotency-Key`.
- **Verified Vulnerabilities / Risks:**
  - `xlsx@0.18.5` high-severity advisory (`backend/package.json`).
  - `postcss` moderate/high advisories (`frontend/package.json`).
  - `blogs/upload/route.ts` allows `http://` external URLs and lacks magic-byte inspection.
  - Resend webhook signature check is bypassed if `RESEND_WEBHOOK_SECRET` is unset (`if (webhookSecret && ...)` — must be set in production `.env`).

---

## 12. Missing Features & Hidden Problems

1. Missing `frontend/app/error.tsx` and `frontend/app/global-error.tsx`.
2. Missing `loading.tsx` skeletons for `/blog` and `/admin/*`.
3. `spanyx.in` DNS, Certbot HTTPS, and Resend SPF/DKIM/DMARC verification not yet activated.
4. `RESEND_WEBHOOK_SECRET` not yet configured in `backend/.env`.
5. No `/case-studies` page, approved testimonials, phone/WhatsApp, or office address (awaiting user inputs).
6. No honeypot/duplicate-submission protection on public forms.
7. Email templates still reference `spanyx-final.vercel.app` for the header logo.
8. Automated S3 backup cron & restore drill on EC2 `13.200.155.107` should be re-verified after `SCHEMA_USER_VERSION = 2` migration.

---

## 13. Recommended Implementation Roadmap

| ID | Phase | Description | Severity | Page / File | Solution | Expected Benefit | Complexity |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `EXC-01` | Phase 1: Critical | Verify `spanyx.in` DNS, Certbot HTTPS & Resend domain | Critical | `deploy/nginx/spanyx.conf`, `backend/.env` | Point DNS A records, run Certbot, enable Section (B), verify SPF/DKIM/DMARC in Resend | Enables live external email & HTTPS | Low |
| `EXC-02` | Phase 1: Critical | Add `error.tsx` and `global-error.tsx` | Critical | `frontend/app/error.tsx`, `global-error.tsx` | Create branded recovery UI with reset + Home link | Eliminates unbranded crash screens | Low |
| `EXC-03` | Phase 1: Critical | Replace `spanyx-final.vercel.app` email logo URL | Critical | `backend/src/email/templates/*.ts` | Point logo to `https://spanyx.in/logos/logo.webp` post-DNS | Removes Vercel preview dependency | Low |
| `EXC-04` | Phase 3: Backend/Sec | Replace `xlsx@0.18.5` with `exceljs` | Critical | `backend/src/routes/admin/reports/export/route.ts` | Migrate export to `exceljs` and remove `xlsx` | Eliminates high-severity CVE | Medium |
| `EXC-07` | Phase 3: Backend/Sec | Add magic-byte check & HTTPS-only URLs on blog upload | High | `backend/src/routes/admin/blogs/upload/route.ts` | Validate binary file signatures; block `http://` URLs | Prevents spoofed uploads & mixed content | Low |
| `EXC-08` | Phase 3: Backend/Sec | Add honeypot + duplicate-lead guard + `RESEND_WEBHOOK_SECRET` | High | `leads/route.ts`, `careers/apply/route.ts`, `backend/.env` | Add hidden honeypot field, 5-min dedupe, and webhook secret | Stops bot spam & spoofing | Low |
| `EXC-05` | Phase 4: Perf/SEO | Split route-specific CSS out of `globals.css` | High | `frontend/app/globals.css` | Move `/about`, `/services`, `/industries`, `/blog`, `/careers` CSS into route stylesheets | Raises mobile LCP to >= 95 across all pages | Medium |
| `EXC-06` | Phase 4: Perf/SEO | SSR initial published blogs on `/blog` | High | `frontend/app/blog/page.tsx`, `BlogPageContent.tsx` | Fetch initial blogs server-side and pass as props | Improves `/blog` mobile LCP & SEO indexing | Low |
| `EXC-09` | Phase 2: UI/UX | Add `loading.tsx` skeletons & compact consent bar | Medium | `frontend/app/blog/loading.tsx`, `CookieConsentBanner.tsx` | Add route skeletons; replace idle full-screen consent sheet with compact bottom bar | Better Speed Index & perceived speed | Medium |
| `EXC-11` | Phase 5: Conversion | Add verified NAP, social `sameAs`, `/case-studies`, GSC/GA4 | Medium | `siteConfig.ts`, `schema.ts`, `app/case-studies/` | Populate once user provides verified business details | Stronger E-E-A-T, Local SEO & trust | Medium |
| `EXC-15` | Phase 6: Polish | Upgrade `/api/health` + add `apple-icon.png` | Low | `backend/src/server.ts`, `frontend/app/` | Add SQLite `SELECT 1` health check and `180x180` Apple touch icon | Production monitoring & iOS polish | Low |
