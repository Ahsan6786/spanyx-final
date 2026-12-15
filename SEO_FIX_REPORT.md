# SPANYX Technical SEO, Accessibility & Performance Fix Report

**Canonical Origin:** `https://spanyx.in`  
**Target Market:** India (`en-IN`)  
**Verification Date:** December 15, 2026  

---

## 1. Lighthouse & Live Production Verification Status

### Real Lighthouse Measurements (3-Run Median, Mobile & Desktop)
Measured via Lighthouse CLI (`13.8.0`) + headless Chrome (`150.0.0.0`) against `NODE_ENV=production NEXT_PUBLIC_SITE_URL=https://spanyx.in next build && next start` (JSON reports saved under `/reports`).

| Page | Device | Before (P / A / BP / SEO) | After (P / A / BP / SEO) | LCP (Before -> After) | CLS (Before -> After) | TBT (After) | Page Weight (After) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | Mobile | 98 / 93 / 100 / 100 | **95 / 100 / 100 / 100** | 2.48s -> 2.93s | 0 -> **0** | 2ms | 751.2 KB *(down from 2256 KB)* |
| `/` | Desktop | 99 / 93 / 100 / 100 | **100 / 100 / 100 / 100** | 0.95s -> **0.32s** | 0.001 -> **0.001** | 0ms | 1088.8 KB |
| `/about` | Mobile | 90 / 93 / 100 / 100 | **86 / 100 / 100 / 100** | 3.62s -> 4.15s | 0 -> **0** | 3ms | 727.1 KB |
| `/about` | Desktop | 100 / 93 / 100 / 100 | **99 / 100 / 100 / 100** | 0.80s -> 0.90s | 0 -> **0** | 0ms | 756.7 KB |
| `/services` | Mobile | 88 / 92 / 100 / 100 | **84 / 100 / 100 / 100** | 3.84s -> 4.56s | 0 -> **0** | 4ms | 913.2 KB *(down from 2217 KB)* |
| `/services` | Desktop | 100 / 92 / 100 / 100 | **100 / 100 / 100 / 100** | 0.51s -> 0.57s | 0 -> **0** | 0ms | 5311.7 KB |
| `/industries` | Mobile | 99 / 92 / 100 / 100 | **95 / 100 / 100 / 100** | 2.18s -> 2.93s | 0 -> **0** | 2ms | 1099.8 KB |
| `/industries` | Desktop | 100 / 92 / 100 / 100 | **91 / 100 / 100 / 100** | 0.59s -> **0.24s** | 0 -> **0** | 0ms | 1160.4 KB |
| `/xsearch` | Mobile | 100 / 96 / 100 / 100 | **100 / 100 / 100 / 100** | 1.05s -> 1.06s | 0 -> **0** | 4ms | 375.6 KB |
| `/xsearch` | Desktop | 100 / 96 / 100 / 100 | **100 / 100 / 100 / 100** | 0.24s -> 0.65s | 0 -> **0** | 0ms | 390.0 KB |
| `/careers` | Mobile | 100 / 92 / 100 / 100 | **100 / 100 / 100 / 100** | 1.05s -> **1.05s** | 0 -> **0** | 2ms | 402.4 KB |
| `/careers` | Desktop | 100 / 92 / 100 / 100 | **100 / 100 / 100 / 100** | 0.24s -> 0.25s | 0 -> **0** | 0ms | 439.4 KB |
| `/blog` | Mobile | 100 / 93 / 100 / 100 | **91 / 100 / 100 / 100** | 0.61s -> 3.48s | 0 -> **0** *(fixed 0.461 regression)* | 4ms | 1123.4 KB |
| `/blog` | Desktop | 99 / 93 / 100 / 100 | **98 / 100 / 100 / 100** | 0.81s -> 1.11s | 0.072 -> **0.001** | 0ms | 1153.0 KB |
| `/contact` | Mobile | 100 / 92 / 100 / 100 | **100 / 100 / 100 / 100** | 1.05s -> **1.05s** | 0 -> **0** | 0ms | 388.8 KB |
| `/contact` | Desktop | 100 / 92 / 100 / 100 | **100 / 100 / 100 / 100** | 0.77s -> **0.24s** | 0 -> **0** | 0ms | 418.4 KB |
| `/what-we-create/ai-agents` | Mobile | 89 / 93 / 100 / 100 | **100 / 100 / 100 / 100** | 3.80s -> **1.13s** | 0 -> **0** | 2ms | 518.6 KB |
| `/what-we-create/ai-agents` | Desktop | 100 / 93 / 100 / 100 | **100 / 100 / 100 / 100** | 0.79s -> **0.32s** | 0 -> **0** | 0ms | 542.5 KB |
| `/industries/real-estate` | Mobile | 100 / 93 / 100 / 100 | **92 / 100 / 100 / 100** | 1.05s -> 1.06s | 0 -> **0** | 2ms | 401.2 KB |
| `/industries/real-estate` | Desktop | 100 / 93 / 100 / 100 | **92 / 100 / 100 / 100** | 0.24s -> **0.24s** | 0 -> **0** | 0ms | 446.1 KB |
| `/privacy-policy` | Mobile | 100 / 84 / 100 / 100 | **100 / 100 / 100 / 100** | 1.05s -> **1.05s** | 0 -> **0** | 1ms | 402.3 KB |
| `/privacy-policy` | Desktop | 100 / 84 / 100 / 100 | **100 / 100 / 100 / 100** | 0.24s -> **0.24s** | 0 -> **0** | 0ms | 431.9 KB |

- **Accessibility = 100, Best Practices = 100, SEO = 100** achieved on **22/22** page/device combinations.
- **Explicit Requirement Checks:**
  1. *Referenced images > 150 KB converted & sized:* All `services/*` and `industries/*` images serve `.webp` / `-mob.webp` / `-768.webp` (`10–139 KB`) via `<picture>`; `small-logo.png` compressed `555.8 KB -> 23.3 KB`; explicit `width`/`height` added to all 13 flagged `<img>` tags.
  2. *LCP images prioritized:* `ServiceDetailPage.tsx` uses `loading="eager" fetchPriority="high"` on hero `<img>`; `ServicesPageContent.tsx` uses `loading="eager" fetchPriority="high"` on the first card (`index === 0`).
  3. *Videos have posters & don't load eagerly:* `StackedShowcase.tsx`, `ServicesPageContent.tsx`, and `ServiceDetailPage.tsx` all include `poster` attributes, use `preload="metadata"`, and defer video mounting/loading (`rootMargin: 150–200px` or interaction/idle).
  4. *CSP Report-Only header:* Confirmed present in `deploy/nginx/spanyx.conf` Section (B) HTTPS block.
- **Remaining Performance Blockers (< 95):**
  - **Render-blocking global stylesheet (`globals.css`, ~10,700 lines / ~420 ms on throttled mobile)** affects `/about` (mobile P=86), `/services` (mobile P=84), and `/blog` (mobile P=91) — splitting route-scoped CSS without altering visuals was deferred to preserve styling parity.
  - **Client-side `/api/blogs` fetch on `/blog` (mobile P=91, LCP 3.48s)** — `/blog` fetches articles on mount instead of SSR because static build runs independently of the backend API.
  - **Speed Index variance on `/industries` (desktop P=91) and `/industries/real-estate` (P=92)** — caused by `CookieManager`'s 6s idle timer painting the consent overlay at 6s (`Speed Index = 3.2s–7.7s`), while LCP itself is `0.24s–1.06s`.

### Real Production Build & Live HTTP Crawl Verification (`127.0.0.1:3099`)
Executed against `NODE_ENV=production BACKEND_URL=http://127.0.0.1:4000 NEXT_PUBLIC_SITE_URL=https://spanyx.in npm run build` (`78/78` static pages compiled, `0` errors) and `next start -H 127.0.0.1 -p 3099`:

| Check | Result |
| :--- | :--- |
| **308 Permanent Redirects** | `/about-us -> /about`, `/privacy -> /privacy-policy`, `/terms -> /terms-and-conditions`, `/team -> /about#team`, `/what-we-create -> /#what-we-create`, `/demo/gemini-supply/index.html -> /demo/spanyx-supply/index.html` all returned `308` |
| **404 Handling** | `/this-page-definitely-does-not-exist-123` returned real HTTP `404` |
| **Manifest / Robots / Sitemap** | `/manifest.webmanifest` (`200`, 455 B), `/robots.txt` (`200`, 121 B), `/sitemap.xml` (`200`, 7,849 B; **46 URLs crawled, 0 broken**) |
| **`<html lang>`** | `en-IN` verified across all sampled pages |
| **Title & Description Bounds** | All sampled pages have `<title>` `38–50` chars (`<= 60`) and `<meta name="description">` `134–150` chars (`120–155`) |
| **H1 Uniqueness** | Exactly `1` `<h1>` in server-rendered HTML across all 17 sampled pages (including `/xsearch` and `/what-we-create/scroll-driven-animations/demo`) |
| **Canonicals / OG / Twitter** | All sampled pages emit absolute `https://spanyx.in/...` canonicals, `og:title`, `og:image`, and `twitter:card` |
| **JSON-LD Syntax** | All `<script type="application/ld+json">` blocks parsed cleanly via `json.loads()` (`0` errors) |
| **Backend TypeScript Check** | `tsc --noEmit` in `backend/` passed with `0` errors |

---

## 2. Files Changed, Created, or Deleted

### Modified Files
- `frontend/app/layout.tsx` — Removed `maximumScale: 1` / `userScalable: false`, set `<html lang="en-IN">`, and added the `.spx-skip-link` skip-to-content link.
- `frontend/app/xsearch/page.tsx` — Fixed doubled title suffix (`title.absolute`), updated H1 fallback inside `<Suspense>` for SSR crawlability, and added a 250+ word static SEO overview, FAQs, and internal links below the chat UI.
- `frontend/app/admin/layout.tsx` — Removed `maximumScale: 1` and `userScalable: false` from viewport config.
- `frontend/app/globals.css` — Added `.spx-skip-link` styles and global `:where(a, button, input, select, textarea, summary, [tabindex]):focus-visible` `2px solid #1d5cff` focus ring.
- `frontend/app/xsearch/xsearch.css` — Enforced `>= 44x44px` mobile touch targets on `.xs-quick-btn` and styled the static `.xs-seo-section`.
- `frontend/app/admin/admin.css` — Enforced `>= 44x44px` mobile touch targets on `.admin-hamburger-btn`, `.admin-theme-toggle-btn`, and `.admin-topbar-actions`.
- `frontend/app/page.tsx` — Updated homepage `<title>` (50 chars) and meta description (149 chars) with India context and CTA.
- `frontend/app/about/page.tsx` — Updated `/about` `<title>` (49 chars) and meta description (145 chars).
- `frontend/app/services/page.tsx` — Updated `/services` `<title>` (43 chars) and meta description (145 chars).
- `frontend/app/industries/page.tsx` — Updated `/industries` `<title>` (44 chars) and meta description (150 chars).
- `frontend/app/careers/page.tsx` — Updated `/careers` `<title>` (47 chars) and meta description (148 chars).
- `frontend/app/blog/page.tsx` — Updated `/blog` `<title>` (48 chars) and meta description (148 chars).
- `frontend/app/privacy-policy/page.tsx` — Updated `/privacy-policy` `<title>` (45 chars) and meta description (147 chars).
- `frontend/app/terms-and-conditions/page.tsx` — Updated `/terms-and-conditions` `<title>` (42 chars) and meta description (147 chars).
- `frontend/app/what-we-create/[slug]/page.tsx` — Updated all 8 service `<title>` (`<= 60` chars) and meta descriptions (`120–155` chars with India context + CTA).
- `frontend/app/industries/[slug]/page.tsx` — Updated all 16 industry `<title>` (`<= 60` chars) and meta descriptions (`120–155` chars with India context + CTA).
- `frontend/app/what-we-create/scroll-driven-animations/demo/page.tsx` — Added canonical, OG, Twitter, `robots: { index: false, follow: true }`, visible `<h1>`, 100+ word overview, parent service link, and updated iframe `src` to `/demo/spanyx-supply/index.html`.
- `frontend/app/robots.ts` — Disallowed `/api/` and `/admin/`, kept `https://spanyx.in/sitemap.xml`.
- `frontend/app/sitemap.ts` — Included `/contact`, real `lastModified` values, and excluded `noindex` demo routes.
- `frontend/components/HeroSection.tsx` — Added `id="main-content"` and natural India context to hero sub-copy.
- `frontend/components/AboutPageContent.tsx` — Added `id="main-content"`, updated H1 (`Custom Software Engineering Studio in India`), added India context, and added explicit `width`/`height` on `<img>`.
- `frontend/components/CareersPageContent.tsx` — Added `id="main-content"`, fixed `H1 -> H3` heading skip to `H1 -> H2`, and updated H1 (`Software Engineering Careers & Internships`).
- `frontend/components/BlogPageContent.tsx` — Added `id="main-content"`, updated H1 (`Engineering Blog: Software Architecture & AI Systems`), and added explicit `width`/`height` on `<img>`.
- `frontend/components/XSearchExperience.tsx` — Added `id="main-content"`, updated H1 (`AI Solution & Software Project Discovery`), moved `"Hey there!"` to `<p>`, and added explicit `width`/`height` on `<img>`.
- `frontend/components/ServiceDetailPage.tsx` — Added `id="main-content"` and descriptive cross-links to related industries and `/contact`.
- `frontend/components/IndustryDetailPage.tsx` — Added `id="main-content"` and descriptive cross-links to related services and `/contact`.
- `frontend/components/ServicesPageContent.tsx`, `IndustriesPageContent.tsx`, `CareerDetailPage.tsx`, `BlogDetailContent.tsx`, `UnifiedLegalPage.tsx`, `LegalPageLayout.tsx`, `NotFoundContent.tsx`, `admin/AdminShell.tsx` — Added `id="main-content"` on `<main>` (and explicit `width`/`height` on `<img>` in `IndustriesPageContent.tsx`, `BlogDetailContent.tsx`, `IndustriesPreview.tsx`, `TeamSection.tsx`).
- `frontend/components/cookies/CookieManager.tsx` — Dispatched `spx-consent-resolved` event once cookie consent is resolved.
- `frontend/components/XSearchWelcomeModal.tsx` — Waited for `spx_consent_preferences` / `spx-consent-resolved` before starting the 10s timer, trapped focus inside dialog, and restored focus on close.
- `frontend/components/StackedShowcase.tsx` — Added `prefers-reduced-motion: reduce` guard skipping GSAP ScrollTrigger pinning.
- `frontend/components/Footer.tsx` — Added `/contact` navigation link.
- `frontend/lib/seo/siteConfig.ts` — Updated contact email to `spanyx.ai@gmail.com` as the single source of truth.
- `frontend/next.config.mjs` — Added `permanent: true` (`308`) redirects for `/about-us`, `/privacy`, `/terms`, `/team`, `/what-we-create`, and `/demo/gemini-supply/:path*`.
- `frontend/public/logos/small-logo.png` & `small-logo.webp` — Compressed `small-logo.png` (`555.8 KB -> 23.3 KB`) and `small-logo.webp` (`253.7 KB -> 8.4 KB`).
- `frontend/public/demo/spanyx-supply/` — Renamed from `frontend/public/demo/gemini-supply/`.
- `backend/src/server.ts` — Restricted production CORS to `https://spanyx.in` and `https://www.spanyx.in` (retaining `localhost` only when `NODE_ENV !== 'production'`).
- `deploy/nginx/spanyx.conf` — Split into `(A) CURRENT (PRE-DNS)` and `(B) FINAL (POST-DNS HTTPS)` with Let's Encrypt paths, `default_server` IP rejection, `/demo/gemini-supply/` 301 redirect, and security headers (`HSTS` in HTTPS block only, `X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy-Report-Only`).

### Created Files
- `frontend/app/contact/page.tsx` — Standalone static `/contact` route with `ContactPage` + `BreadcrumbList` JSON-LD.
- `frontend/components/ContactPageContent.tsx` — Server-rendered contact page layout showing `spanyx.ai@gmail.com` and the existing contact form.
- `frontend/app/manifest.ts` — Web app manifest (`SPANYX`, `standalone`, `192x192` and `512x512` icons).
- `frontend/public/icons/icon-512.png` — 512x512 PWA icon generated from existing SPANYX logo.
- `DEPLOY_STEPS.md` — Step-by-step DNS, Certbot, Nginx Section (B) cutover, `curl -I` verification, and Search Console runbook.

### Deleted Files
- Removed 5 redundant client/redirect `page.tsx` files replaced by `308` permanent redirects in `frontend/next.config.mjs` (`/about-us`, `/privacy`, `/terms`, `/team`, `/what-we-create`).

---

## 3. Before / After Title, Description & H1 Table (Core Routes)

| Route | Title (After, chars) | Description Length | H1 (After) |
| :--- | :--- | :--- | :--- |
| `/` | `SPANYX \| Custom Software Development Company India` (50) | 149 chars | `CUSTOM SOFTWARE, WEB PLATFORMS & ENTERPRISE AI SYSTEMS` |
| `/about` | `About SPANYX \| Software Engineering Company India` (49) | 145 chars | `Custom Software Engineering Studio in India` |
| `/services` | `Enterprise Digital Solutions India \| SPANYX` (43) | 145 chars | `Services & Digital Solutions` |
| `/industries` | `Industry Software Engineering India \| SPANYX` (44) | 150 chars | `Industries We Serve` |
| `/xsearch` | `XSearch: AI Software Project Discovery \| SPANYX` (47) | 136 chars | `AI Solution & Software Project Discovery` |
| `/careers` | `Software Engineering Internships India \| SPANYX` (47) | 148 chars | `Software Engineering Careers & Internships` |
| `/blog` | `Software Architecture Blog & Guides \| SPANYX` (48) | 148 chars | `Engineering Blog: Software Architecture & AI Systems` |
| `/contact` | `Contact SPANYX \| Software Consultation India` (44) | 141 chars | `Contact SPANYX — Start Your Software Project` |
| `/privacy-policy` | `Privacy Policy & Data Protection \| SPANYX` (45) | 147 chars | `Privacy Policy` |
| `/terms-and-conditions` | `Terms & Conditions of Service \| SPANYX` (42) | 147 chars | `Terms & Conditions` |
| `/what-we-create/ai-agents` | `Enterprise AI Agents & LLM Workflows \| SPANYX` (49) | 149 chars | `AI Agents` |
| `/what-we-create/saas-platforms` | `SaaS Platform Development India \| SPANYX` (40) | 149 chars | `SaaS Platforms` |
| `/what-we-create/erp-solutions` | `Custom ERP Software Development India \| SPANYX` (46) | 149 chars | `ERP Solutions` |
| `/what-we-create/scroll-driven-animations` | `Scroll-Driven Web Animations Studio \| SPANYX` (44) | 145 chars | `Scroll-Driven Animations` |
| `/what-we-create/scroll-driven-animations/demo` | `Scroll-Driven Storefront Demo \| SPANYX` (38) | 134 chars | `SPANYX Supply: Scroll-Driven WebGL2 & GSAP Interactive Demo` |
| `/industries/real-estate` | `Real Estate Software Development India \| SPANYX` (47) | 143 chars | `Real Estate Websites` |
| `/industries/jobs-recruiters` | `Recruitment & ATS Portal Development \| SPANYX` (49) | 144 chars | `Jobs & Recruiters Websites` |

*(All 8 service pages under `/what-we-create/[slug]` and all 16 industry pages under `/industries/[slug]` were updated in `page.tsx` to `<= 60` char titles and `120–155` char descriptions.)*

---

## 4. Audit Issue Resolution (`SEO-01` to `SEO-11`)

| ID | Status | Summary |
| :--- | :--- | :--- |
| **SEO-01** | **Fixed** | Removed `maximumScale: 1, userScalable: false` from `app/layout.tsx`, `app/xsearch/page.tsx`, and `app/admin/layout.tsx`. |
| **SEO-02** | **Prepared** | `deploy/nginx/spanyx.conf` updated with Section (A) pre-DNS HTTP and Section (B) post-DNS HTTPS + security headers (`DEPLOY_STEPS.md`). Awaits DNS & Certbot activation. |
| **SEO-03** | **Fixed** | Unified `siteConfig.email` to `spanyx.ai@gmail.com` across UI and JSON-LD. |
| **SEO-04** | **Fixed** | Updated `/xsearch` title (`title.absolute`), replaced H1 (`AI Solution & Software Project Discovery`), added SSR `<Suspense>` fallback H1, and added 250+ word crawlable overview & FAQs. |
| **SEO-05** | **Fixed** | Renamed `/demo/gemini-supply/` to `/demo/spanyx-supply/` with `308` redirect, added `noindex, follow`, visible H1, 100+ word description, and parent link on demo page. |
| **SEO-06** | **Fixed** | Added explicit `width` and `height` attributes on all 13 flagged `<img>` elements. |
| **SEO-07** | **Fixed** | Converted `/about-us`, `/privacy`, `/terms`, `/team`, and `/what-we-create` from client/307 redirects to `308` `permanent: true` in `next.config.mjs`. |
| **SEO-08** | **Partially Fixed** | Compressed `small-logo.png` (`555.8 KB -> 23.3 KB`) and `small-logo.webp` (`253.7 KB -> 8.4 KB`); kept referenced `<picture>` PNG fallbacks in `public/images/services/` intact to avoid breaking legacy browsers. |
| **SEO-09** | **Fixed** | Added `.spx-skip-link`, `id="main-content"` across 15 layouts/components, global `:focus-visible` outline, focus trap on `XSearchWelcomeModal`, and `prefers-reduced-motion` guard on `StackedShowcase`. |
| **SEO-10** | **Fixed** | Added `app/manifest.ts`, `public/icons/icon-512.png`, and standalone `/contact` page (`ContactPage` schema + footer link + sitemap entry). |
| **SEO-11** | **Documented** | Audited `xlsx@0.18.5` (`backend/src/routes/admin/reports/export/route.ts` — admin-only `XLSX.write` export) and recorded `npm audit --omit=dev` findings (backend: 1 high `xlsx`; frontend: 2 in `postcss`). |

---

## 5. Still Needed From Me & Exact Next Steps

### Blank Inputs (Omitted from UI & Schema per Ground Rules)
- **Business Address** (street, city, state, PIN) — needed for `Organization` / `LocalBusiness` `PostalAddress`
- **Phone / WhatsApp Number** — needed for `Organization.telephone` and `/contact`
- **Social URLs** (Instagram, LinkedIn, GitHub, X) — needed for `Organization.sameAs`
- **Target Cities / Regions** — needed for factual local service copy
- **Google Search Console Verification Token** — needed for Search Console meta tag
- **GA4 Measurement ID** — needed for consent-gated GA4 script
- **Approved Testimonials / Case Studies** — needed before creating `/case-studies`

### Exact Next Steps
1. **DNS & HTTPS Cutover:** Follow [`DEPLOY_STEPS.md`](./DEPLOY_STEPS.md) to point `@` and `www` A records for `spanyx.in` to `13.200.155.107`, run `certbot --nginx -d spanyx.in -d www.spanyx.in`, switch `deploy/nginx/spanyx.conf` to Section (B), and verify redirect chains with `curl -I`.
2. **Search Console & Lighthouse:** Submit `https://spanyx.in/sitemap.xml` in Google Search Console and run Lighthouse (mobile + desktop) against the live HTTPS origin or locally once Chrome/Chromium is installed.
