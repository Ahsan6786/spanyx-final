# SPANYX Technical SEO, Performance & Accessibility Audit Report

**Audit Date:** 2026-12-15  
**Target Production Domain:** `https://spanyx.in` (not yet live)  
**Staging / Current Server:** `http://13.200.155.107/`  
**Target Market:** India (`en-IN`)  
**Audit Scope:** Read-only full codebase audit (`frontend/`, `backend/`, `deploy/`).  
**Live Browser / Lighthouse Status:** **UNVERIFIED** — Neither `lighthouse` nor `chromium`/`google-chrome` is installed locally, local dev server (`localhost:9001`) is stopped, and SSH to `13.200.155.107:22` timed out from the current IP. All Lighthouse scores and CWV timings below are clearly labeled **ESTIMATES** derived from static code, bundle, asset, and Nginx configuration analysis.

---

## Business, Offerings & Audience (Inferred from Codebase)

- **Business:** **SPANYX** (`SPANYX` — Custom Software Development & Enterprise Digital Engineering studio targeting Indian enterprises, institutions, startups, and global clients from India).
- **Core Services (`/what-we-create/[slug]`):**
  1. AI Agents (`/what-we-create/ai-agents`)
  2. SaaS Platforms (`/what-we-create/saas-platforms`)
  3. Scroll-Driven Animations (`/what-we-create/scroll-driven-animations` + interactive demo `/what-we-create/scroll-driven-animations/demo`)
  4. ERP Solutions (`/what-we-create/erp-solutions`)
  5. Business Websites (`/what-we-create/business-websites`)
  6. Web Applications (`/what-we-create/web-applications`)
  7. Trading & FinTech Platforms (`/what-we-create/trading-fintech-platforms`)
  8. Brand & Portfolio Websites (`/what-we-create/brand-portfolio-websites`)
- **Industries Served (`/industries/[slug]`):** 16 verticals (`real-estate`, `jobs-recruiters`, `matrimonial`, `b2b`, `b2c`, `e-commerce`, `banking-finance`, `school-education`, `medical-doctors`, `hotels-restaurants`, `tours-travel`, `food-beverage`, `jewelry-fashion`, `health-beauty`, `community-web-design`, `news-blogs-publications`).
- **Additional Features:** `XSearch` conversational AI discovery (`/xsearch`), Engineering Blog (`/blog`), Careers & Internships (`/careers`), Admin Intelligence Console (`/admin/*`, `noindex`).
- **Audience:** Founders, CTOs, SMEs, academic institutions, enterprises, and job/internship applicants primarily in India (`en_IN`).

---

## 1. SITE INVENTORY

### Architecture & Hosting Stack
- **Frontend Framework:** Next.js `15.5.28` (App Router, React `19.0.0`, TypeScript `5.7.0`).
- **Backend API:** Node.js (`>=22.6.0`) native HTTP server (`backend/src/server.ts`) + SQLite (`better-sqlite3`/native SQLite at `/var/lib/spanyx/data/spanyx_intelligence.db`).
- **Reverse Proxy & Process Manager:** Nginx `1.24.0` (`deploy/nginx/spanyx.conf`) + PM2 (`deploy/pm2/ecosystem.config.cjs`) on AWS EC2 `t4g.micro` (`arm64`, Ubuntu 24.04).
- **Rendering Types:**
  - **Static / SSG:** `/`, `/about`, `/services`, `/industries`, `/what-we-create/[slug]` (8 SSG), `/industries/[slug]` (16 SSG), `/careers/[slug]` (SSG), `/privacy-policy`, `/terms-and-conditions`, `/xsearch`, `/what-we-create/scroll-driven-animations/demo`.
  - **Dynamic SSR (`force-dynamic` / dynamic):** `/blog`, `/blog/[slug]`, `/sitemap.xml`.
  - **Client-Rendered Content Caveat (Crawler Risk):**
    - `/xsearch` (`frontend/components/XSearchExperience.tsx`): `'use client'` interactive AI discovery; crawlers only see `"Hey there!"`, quick-starter buttons, and static metadata — zero knowledge-base answers on initial HTML.
    - `/careers` (`frontend/components/CareersPageContent.tsx`) & `/blog` (`frontend/components/BlogPageContent.tsx`): verify whether job/article lists hydrate from initial server props or client fetches; empty states render in JSX.
    - `/what-we-create/scroll-driven-animations/demo`: renders `<iframe src="/demo/gemini-supply/index.html">` with **0 visible text** and **0 headings** in Next.js HTML (`frontend/app/what-we-create/scroll-driven-animations/demo/page.tsx`).

### Route Inventory
| Route | Source File | Rendering | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `frontend/app/page.tsx` | Static + Client | Main landing page (Hero, 8-card Showcase, About preview, Industries preview, Contact, Footer) |
| `/about` | `frontend/app/about/page.tsx` | Static | Company engineering philosophy, values, clients, team (`#team`) |
| `/about-us` | `frontend/app/about-us/page.tsx` | Redirect (308) | `permanentRedirect('/about')` |
| `/team` | `frontend/app/team/page.tsx` | Redirect (307) | `redirect('/about#team')` |
| `/services` | `frontend/app/services/page.tsx` | Static | Overview of all 8 digital solutions |
| `/what-we-create` | `frontend/app/what-we-create/page.tsx` | Redirect (307) | `redirect('/#what-we-create')` |
| `/what-we-create/[slug]` | `frontend/app/what-we-create/[slug]/page.tsx` | SSG (8 routes) | Individual service landing pages + FAQs |
| `/what-we-create/scroll-driven-animations/demo` | `frontend/app/what-we-create/scroll-driven-animations/demo/page.tsx` | Static + Iframe | Interactive WebGL2 scroll demo |
| `/industries` | `frontend/app/industries/page.tsx` | Static | Overview of 16 industry verticals |
| `/industries/[slug]` | `frontend/app/industries/[slug]/page.tsx` | SSG (16 routes) | Industry-specific solutions + FAQs |
| `/xsearch` | `frontend/app/xsearch/page.tsx` | Static + Client | AI discovery assistant (`XSearch`) |
| `/careers` | `frontend/app/careers/page.tsx` | Static/SSR | Open roles & internships |
| `/careers/[slug]` | `frontend/app/careers/[slug]/page.tsx` | SSG + Dynamic | Role detail & application form |
| `/blog` | `frontend/app/blog/page.tsx` | Dynamic SSR | Technical articles index |
| `/blog/[slug]` | `frontend/app/blog/[slug]/page.tsx` | Dynamic SSR | Individual blog article |
| `/privacy-policy` | `frontend/app/privacy-policy/page.tsx` | Static | Privacy policy (+ client tab switch to Terms) |
| `/privacy` | `frontend/app/privacy/page.tsx` | Redirect (307) | `redirect('/privacy-policy')` |
| `/terms-and-conditions` | `frontend/app/terms-and-conditions/page.tsx` | Static | Terms & conditions (+ client tab switch to Privacy) |
| `/terms` | `frontend/app/terms/page.tsx` | Redirect (307) | `redirect('/terms-and-conditions')` |
| `/robots.txt` | `frontend/app/robots.ts` | Static | Crawler directives |
| `/sitemap.xml` | `frontend/app/sitemap.ts` | Dynamic | XML sitemap |
| `/admin/*` | `frontend/app/admin/**` | Client/Static | Admin console (`robots: noindex, nofollow`) |

---

## 2. PER-PAGE ON-PAGE TABLE

*(Note: `| SPANYX` template suffix adds 9 chars from `app/layout.tsx:45` unless `title.absolute` is used. Word counts are source JSX/data estimates excluding JS code.)*

| URL | Title + Chars | Meta Description + Chars | H1 Text + Count | Heading Outline Issues | Est. Words | Primary Keyword | Imgs / Missing Alt | Int / Ext Links | Canonical | Robots | Lang | OG / TW / JSON-LD | Key Issues |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | `SPANYX — Custom Software Development & Enterprise Digital Engineering` (68) | `Spanyx engineers robust custom web applications...` (156) | `CUSTOM SOFTWARE, WEB PLATFORMS & ENTERPRISE AI SYSTEMS` (1) | H1 -> H2 -> H3 (clean) | ~450+ | custom software development | ~18 / 0 missing alt | 6+ / 0 | `https://spanyx.in` | index,follow | `en` | Y / Y / Y (Org, WebSite) | Title slightly long (>60 chars); `lang="en"` instead of `en-IN`; `viewport` blocks zoom |
| `/about` | `About Us — Engineering Team & Digital Vision \| SPANYX` (53) | `Learn how Spanyx builds scalable, resilient software platforms...` (138) | `About us` (1) | H1 -> H2 -> H3 (clean) | ~480 | engineering team / custom software | 9 / 0 missing alt (6 missing w/h) | 2+ / 0 | `https://spanyx.in/about` | index,follow | `en` | Y / Y / Y (Breadcrumb) | `H1` is generic (`About us`); 6 `<img>` missing `width`/`height` |
| `/services` | `Services & Digital Solutions \| SPANYX` (37) | `Explore SPANYX digital solutions and custom software...` (162) | `Services & Digital Solutions` (1) | H1 -> H2 (clean) | ~320 | digital solutions / custom software | 8 / 0 | 9+ / 0 | `https://spanyx.in/services` | index,follow | `en` | Y / Y / Y (Breadcrumb) | Description >160 chars; lacks `ItemList`/`Service` schema |
| `/what-we-create/[slug]` (8 pages) | e.g. `Custom ERP Software Development & Enterprise Management Systems \| SPANYX` (72) | e.g. `Scalable enterprise resource planning (ERP) systems...` (146) | Dynamic service title (1) | H1 -> H2 -> H3 (clean) | ~500 each | Service slug keyword | 2–3 / 0 | 4+ / 0 | `https://spanyx.in/what-we-create/[slug]` | index,follow | `en` | Y / Y / Y (Service, Breadcrumb, FAQ?) | Titles >60 chars on several slugs; check `FAQPage` JSON-LD presence |
| `/what-we-create/scroll-driven-animations/demo` | `SPANYX Supply — Scroll-Driven Interactive Demo \| SPANYX` (55) | `Interactive WebGL2 and kinetic scroll-driven storefront showcase...` (86) | **None (0)** | Missing H1 | **~3** | scroll-driven demo | 0 in shell | 1 / 0 | **Missing** | default (index) | `en` | **N / N / N** | Thin/empty Next.js shell (`<iframe>`), missing OG/TW/canonical/H1, URL path has `gemini-supply` |
| `/industries` | `Industries We Serve — Specialized Software Engineering \| SPANYX` (63) | `Explore specialized software engineering, portals...` (164) | `Industries We Serve` (1) | H1 -> H2 (clean) | ~350 | industry software engineering | 16 / 0 (missing w/h) | 17+ / 0 | `https://spanyx.in/industries` | index,follow | `en` | Y / Y / Y (Breadcrumb) | 16 `<img>` missing `width`/`height`; title >60 chars |
| `/industries/[slug]` (16 pages) | e.g. `Real Estate Software & Property Portal Development \| SPANYX` (59) | `High-performance property portals, broker workflow systems...` (142) | Dynamic industry title (1) | H1 -> H2 -> H3 (clean) | ~850–950 each | `[Industry] software development` | 1–2 / 0 | 2+ / 0 | `https://spanyx.in/industries/[slug]` | index,follow | `en` | Y / Y / Y | Strong content depth; lacks India/city local modifiers |
| `/xsearch` | `XSearch – Intelligence by SPANYX \| AI Solution & Project Discovery \| SPANYX` (76) | `Explore SPANYX engineering capabilities, AI agents...` (154) | `Hey there!` (1) | H1 -> H3 (skips H2!) | ~220 static | AI solution discovery | 0 / 0 | 6 / 0 | `https://spanyx.in/xsearch` | index,follow | `en` | Y / Y / Y (Breadcrumb) | **H1 `Hey there!` has zero SEO value**; skips H2 -> H3; title 76 chars (`\| SPANYX` doubled!); thin SSR text |
| `/careers` | `Careers & Internship Opportunities — Software Engineering Squad \| SPANYX` (73) | `Join the Spanyx engineering squad...` (138) | `Careers & Opportunities` (1) | H1 -> H3 (skips H2!) | ~300+ | software engineering careers | 0 / 0 | 3+ / 0 | `https://spanyx.in/careers` | index,follow | `en` | Y / Y / Y | Title 73 chars; skips H2 -> H3 |
| `/careers/[slug]` | Dynamic posting title | Dynamic posting summary | Posting title (1) | Clean | ~400+ | `[Role] internship / job` | 0 / 0 | 2+ / 0 | Dynamic | index,follow | `en` | Y / Y / Y (`JobPosting`) | `JobPosting` schema checks salary ranges cleanly |
| `/blog` | `Engineering Blog & Technical Publications \| SPANYX` (50) | `Deep architectural explorations, system design blueprints...` (128) | `Blog` (1) | H1 -> H2 -> H3 | ~150+ | engineering blog | Dynamic (missing w/h) | 6+ / 0 | `https://spanyx.in/blog` | index,follow | `en` | Y / Y / Y (Breadcrumb) | H1 `Blog` too generic; cover `<img>` missing `width`/`height` |
| `/blog/[slug]` | Dynamic article title | Dynamic excerpt | Article title (1) | Clean | Dynamic | Article topic | Cover `<img>` (missing w/h) | 2+ / 0 | Dynamic | index,follow | `en` | Y / Y / Y | Cover `<img>` missing `width`/`height` |
| `/privacy-policy` | `Privacy Policy — Data Protection & Privacy Practices \| SPANYX` (61) | `Learn how Spanyx collects, uses, and protects...` (113) | `Privacy Policy` (1) | H1 -> H2 -> H3 (clean) | ~900 | privacy policy | 0 / 0 | 1+ / 0 | `https://spanyx.in/privacy-policy` | index,follow | `en` | Y / Y / Y (Breadcrumb) | `siteConfig.email` vs `UnifiedLegalPage` email mismatch if stale build; shares client component with Terms |
| `/terms-and-conditions` | `Terms & Conditions — Website & Client Terms of Service \| SPANYX` (63) | `Review the terms governing the use of the Spanyx website...` (106) | `Terms & Conditions` (1) | H1 -> H2 -> H3 (clean) | ~900 | terms and conditions | 0 / 0 | 1+ / 0 | `https://spanyx.in/terms-and-conditions` | index,follow | `en` | Y / Y / Y (Breadcrumb) | Same as above |

---

## 3. KEYWORD ANALYSIS

### Observed On-Site Keyword Distribution
- **Homepage (`/`):** Strongly targets *custom software*, *web platforms*, *enterprise AI systems*, *ERP*, *SaaS*. Appears in `title`, `H1`, first 100 words, and showcase cards. **Gap:** Zero India/city keywords in visible H1/hero copy despite targeting India (`en_IN`).
- **Service Pages (`/what-we-create/[slug]`):** Well-aligned keyword targeting per slug (`ai-agents`, `saas-platforms`, `erp-solutions`, `trading-fintech-platforms`, etc.).
- **Industry Pages (`/industries/[slug]`):** 16 rich pages (`~14,859` words total across `industriesData.ts`). Good vertical coverage, missing India-specific compliance/market terms (e.g., UPI/GST/DPDP/Indian SMB & enterprise modifiers).
- **Weak/Mismatched Pages:**
  - `/xsearch`: `H1` is `"Hey there!"` instead of `"XSearch — AI Solution & Software Discovery by SPANYX"`. Title duplicates `| SPANYX` (`XSearch – Intelligence by SPANYX | ... | SPANYX`).
  - `/about`: `H1` is `"About us"` (misses `"Custom Software Engineering Studio"`).
  - `/blog`: `H1` is `"Blog"` (misses `"Engineering Blog & Software Architecture"`).

### Keyword Recommendations (Verify exact search volumes in Google Keyword Planner)
| Page | Primary Keyword (Intent) | 5 Secondary Keywords | 5 Long-Tail Keywords |
| :--- | :--- | :--- | :--- |
| `/` | custom software development company India (Commercial) | enterprise software engineering, SaaS development agency, custom ERP development, AI agent development, web application development | custom software development studio for startups in India, enterprise web platform engineering company India, custom ERP and SaaS development services, AI workflow automation agency for businesses, full cycle software development partner India |
| `/about` | software engineering company India (Commercial) | custom software team, enterprise digital engineering, dedicated software developers, software architecture firm, digital product studio | independent software engineering studio in India, custom software architecture and delivery team, dependable enterprise software partner India, full stack engineering company for institutions, B2B software development studio |
| `/services` | enterprise digital solutions India (Commercial) | custom web apps, SaaS product engineering, ERP software solutions, FinTech platform development, AI automation services | end to end custom software and SaaS services, enterprise ERP and AI integration solutions, high conversion business website development, interactive scroll driven web experiences, custom trading dashboard development services |
| `/what-we-create/[slug]` | `[service]` development company India (Transactional) | custom `[service]` architecture, `[service]` engineering services, enterprise `[service]` platform, `[service]` UI UX design, `[service]` integration | custom `[service]` development for Indian enterprises, scalable `[service]` built with Next.js and cloud, hire `[service]` engineering team India, bespoke `[service]` vs off the shelf software, production ready `[service]` delivery timeline |
| `/industries/[slug]` | `[industry]` software development India (Commercial) | `[industry]` portal development, custom `[industry]` web app, `[industry]` CRM ERP, `[industry]` digital platform, `[industry]` automation | custom `[industry]` website and portal development India, scalable `[industry]` management software for businesses, B2B `[industry]` platform engineering company, `[industry]` software with payment and analytics integration, modern `[industry]` digital transformation partner |
| `/xsearch` | AI software project discovery tool (Informational) | SPANYX XSearch AI, interactive software consultant, SaaS ERP AI advisor, scope custom software project, technical discovery assistant | interactive AI assistant to scope custom software projects, discover enterprise ERP and SaaS solutions with AI, estimate custom web application requirements online, ask AI about SPANYX software architecture, conversational project discovery for software builds |
| `/careers` | software engineering internships India (Transactional) | web development intern remote, frontend developer fresher jobs, backend Node.js internship, Next.js developer careers, engineering squad openings | paid web development internship remote India, Next.js React frontend internship for freshers, Node.js TypeScript backend engineering role, remote software engineering internships at SPANYX, full stack developer fresher opportunities India |
| `/blog` | software engineering architecture blog (Informational) | Next.js production guides, enterprise system design, AI agent engineering notes, SQLite production scaling, SaaS architecture blog | practical system architecture guides for SaaS platforms, engineering notes on custom ERP and AI systems, production web performance optimization Next.js, building fast scroll driven web applications, technical case studies from SPANYX engineers |

---

## 4. CONTENT QUALITY

1. **Thin Pages (<300 words):**
   - `/what-we-create/scroll-driven-animations/demo`: ~3 visible words (`Back to SPANYX` link inside Next.js shell; all demo text lives inside the `<iframe>`).
   - `/xsearch`: ~220 static words on initial load; conversational answers are dynamic client-side only.
   - `/blog`: depends on DB articles (currently 1 published blog on production SQLite DB).
2. **Trust & Contact Inconsistency:**
   - `frontend/lib/seo/siteConfig.ts:8` still specifies `email: 'contact@spanyx.in'`, whereas UI components (`ContactSection.tsx`, `MobileFullscreenMenu.tsx`, `UnifiedLegalPage.tsx`) and `spanyxKnowledge.ts` were updated to `spanyx.ai@gmail.com`. Schema (`Organization`) therefore emits the old email!
   - Missing physical business address (only `addressCountry: 'IN'` in `siteConfig.ts:14`) and missing phone number (`telephone` absent in `Organization` schema and `ContactSection.tsx`).
   - Missing client testimonials / named case study metrics on `/about` and `/`.
3. **Readability & Tone:** Clear, authoritative B2B engineering tone well suited for CTOs/founders. Zero lorem ipsum found.
4. **Missing Recommended Pages:**
   - Dedicated `/contact` route (currently Contact is only a modal overlay `ContactOverlay` + footer section `#contact`, meaning searchers looking for `/contact` or direct link sharing have no standalone `/contact` URL).
   - Dedicated `/case-studies` or `/work` hub page (currently client work is embedded inside `/about` and `/xsearch`).
   - Dedicated `/faq` hub page (currently FAQs are distributed across service & industry pages).

---

## 5. TECHNICAL SEO

1. **`robots.txt` (`frontend/app/robots.ts`):**
   - Exists and is valid (`allow: '/'`, `disallow: '/api/'`, `sitemap: 'https://spanyx.in/sitemap.xml'`).
   - **Issue:** `/admin/` and `/what-we-create/scroll-driven-animations/demo` are not disallowed in `robots.ts` (`/admin/*` has `robots: noindex` in `app/admin/layout.tsx`, which still works, though disallowing `/admin/` or leaving crawlable with `noindex` is standard; `/demo/` should be reviewed). Also while live on `http://13.200.155.107/`, `robots.ts` still emits `host: https://spanyx.in`.
2. **`sitemap.xml` (`frontend/app/sitemap.ts`):**
   - Dynamic (`force-dynamic`), includes static routes, 8 services, 16 industries, dynamic published careers & blogs.
   - **Issue:** Does not exclude `/xsearch`? (`/xsearch` is included — fine if intended, but needs stronger H1/copy). Does not list `/what-we-create/scroll-driven-animations/demo` (acceptable if treated as non-indexable interactive widget, in which case add `robots: { index: false, follow: true }` on `demo/page.tsx`).
3. **Redirects & Status Codes:**
   - `app/about-us/page.tsx`: `permanentRedirect('/about')` (308 — good).
   - `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/team/page.tsx`, `app/what-we-create/page.tsx`: use `redirect(...)` (**307 Temporary Redirect** instead of `permanentRedirect` 308!).
   - `app/not-found.tsx`: sets `robots: { index: false, follow: true }` cleanly. Live HTTP 404 status code on `13.200.155.107` is **UNVERIFIED** due to SSH timeout.
4. **Hardcoded Localhost / IP References (`grep` verified):**
   - `frontend/lib/api/backendClient.ts:67`: `'http://127.0.0.1:4000'` (server-side fallback — safe when `BACKEND_URL` env is set).
   - `frontend/next.config.mjs:5`: `'http://127.0.0.1:4000'` (server-side rewrite — safe).
   - `backend/src/server.ts:139-142`: CORS allowlist includes `http://localhost:9001`, `http://localhost:3000`.
   - **Nginx (`deploy/nginx/spanyx.conf:9-11`):** Listens ONLY on `port 80` (`listen 80 default_server`) with `server_name spanyx.in www.spanyx.in _;` — **no HTTPS (`listen 443 ssl http2`)** yet (pending DNS), and **no IP-to-domain or `www` -> apex canonical redirect**.
5. **URL Structure:** Clean kebab-case URLs across services, industries, blogs, and careers; zero query parameters on indexable pages. **Exception:** `/demo/gemini-supply/index.html` asset path still contains `"gemini-supply"`.
6. **Favicon, Manifest, Viewport, Charset:**
   - Icons configured in `app/layout.tsx:96-104` (`/icons/favicon-48.png`, `/icons/icon-192.png`, `/icons/apple-touch-icon.png`).
   - **Missing:** `manifest.webmanifest` / `manifest.json`.
   - **Accessibility/SEO Flag:** `app/layout.tsx:107-114`, `app/xsearch/page.tsx:5-13`, and `app/admin/layout.tsx:22-28` set `maximumScale: 1, userScalable: false`.
7. **Server Security Headers (`deploy/nginx/spanyx.conf`):**
   - Gzip enabled (`gzip_comp_level 5`).
   - **Missing in Nginx & Next.js (`next.config.mjs`):** `Strict-Transport-Security` (HSTS), `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN` (note: allow `SAMEORIGIN` so `/what-we-create/scroll-driven-animations/demo` iframe works!), `Content-Security-Policy`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `http2`.

---

## 6. STRUCTURED DATA AND SOCIAL

- **Existing JSON-LD (`frontend/lib/seo/schema.ts` & `layout.tsx`):**
  - Root `layout.tsx:134` injects `Organization` + `WebSite` on every page.
  - Subpages inject `BreadcrumbList`, `Service` (`/what-we-create/[slug]`), and `JobPosting` (`/careers/[slug]`).
  - **Bugs / Gaps:**
    1. `Organization.email` uses `SITE_CONFIG.email` = `'contact@spanyx.in'` (`siteConfig.ts:8`) instead of `'spanyx.ai@gmail.com'`.
    2. `Organization.sameAs` is missing (no Instagram/LinkedIn/GitHub URLs linked in schema).
    3. `Organization.address` only has `addressCountry: 'IN'` (missing city/region/postalCode for `LocalBusiness` / Indian local SEO).
    4. `WebSite` schema lacks `potentialAction` (`SearchAction` pointing to `https://spanyx.in/xsearch?q={search_term_string}`).
    5. `FAQPage` schema (`buildFaqSchema`?) — verify whether `/what-we-create/[slug]` and `/industries/[slug]` render `FAQPage` JSON-LD for their visible FAQ accordions.
    6. `Article` / `BlogPosting` JSON-LD on `/blog/[slug]` — verify completeness.
- **Open Graph & Twitter Cards:**
  - Configured in `app/layout.tsx:63-84` and overridden on main pages using `/images/hero/long1.webp` (`1200x630`).
  - **Missing:** `app/what-we-create/scroll-driven-animations/demo/page.tsx` has **no** `openGraph`, `twitter`, or `canonical`.

---

## 7. PERFORMANCE (Core Web Vitals — ESTIMATES)

*Note: Real Lighthouse/CrUX measurements are **UNVERIFIED** (no local Chrome/Lighthouse; EC2 SSH timed out). Estimates below are based on code/asset inspection:*

- **Estimated Page Weights & Asset Risks:**
  - `frontend/public/images/` = **40.8 MB** (153 files). Largest files: `brand-mob.png` (**1,975.7 KB**), `brand.jpeg` (**1,857.9 KB**), `trading.png` (**1,847.3 KB**), `web-app-mob.png` (**1,841.4 KB**), `we.png` (**1,839.3 KB**). Check if these unreferenced legacy PNG/JPEG files can be removed or converted to WebP/AVIF.
  - `frontend/public/logos/small-logo.png` = **555.8 KB** (used directly in `SITE_CONFIG.logoUrl` instead of compressed WebP/small PNG).
  - `frontend/public/videos/` = **10.5 MB** (`scroll.mp4` 3.0 MB, `scroll-2.mp4` 2.3 MB, `saas.mp4` 1.05 MB). Properly served with `Accept-Ranges: bytes` in Nginx.
  - **CLS / Image Dimensions:** 13 `<img>` tags in `AboutPageContent.tsx`, `BlogDetailContent.tsx`, `BlogPageContent.tsx`, `IndustriesPageContent.tsx`, `IndustriesPreview.tsx`, `TeamSection.tsx`, and `XSearchExperience.tsx` lack `width` and `height` HTML attributes (potential **CLS** shift when loading).
  - **Fonts:** Self-hosted WOFF2 (`dm-sans-latin.woff2` 61.1 KB, `inter-latin.woff2` 47.3 KB, `jetbrains-mono-500-latin.woff2` 21.3 KB) with `display: swap` and `preload: true` on primary fonts — **excellent**.
  - **CSS Size & Animations:** `frontend/app/globals.css` is **10,690 lines** loaded globally on every route (including `/xsearch` which also loads `xsearch.css` and `/admin` which loads `admin.css`). Heavy `gsap` animations + pinned `StackedShowcase` run on `/`.
  - **Caching Policy:** Strong immutable 1-year caching for `/_next/static/`, 7d–30d for `/images/`, `/logos/`, `/videos/` in both `next.config.mjs` and `deploy/nginx/spanyx.conf`.

---

## 8. ACCESSIBILITY AND BEST PRACTICES

1. **Pinch-to-Zoom Disabled (WCAG 1.4.4 Failure — High Severity):**
   - `frontend/app/layout.tsx:110-111`: `maximumScale: 1, userScalable: false`
   - `frontend/app/xsearch/page.tsx:8-9`: `maximumScale: 1, userScalable: false`
   - `frontend/app/admin/layout.tsx:25-26`: `maximumScale: 1, userScalable: false`
   - Blocks visually impaired users from zooming on mobile. (Prevent iOS auto-zoom using `font-size: 16px` on inputs instead of blocking user zoom!)
2. **Missing Focus Outlines (`WCAG 2.4.7`):**
   - `outline: none;` appears in `frontend/app/globals.css` at lines `2122, 4800, 4813, 5779, 7781, 7933, 8558, 9355, 9866` — ensure `:focus-visible` ring styles exist on every interactive control.
3. **Missing Skip-to-Content Link (`WCAG 2.4.1`):**
   - `app/layout.tsx` has no `<a href="#main-content" className="skip-link">Skip to content</a>` before `<Header />`.
4. **Heading Hierarchy Skips (`WCAG 1.3.1`):**
   - `/xsearch`: `<h1>Hey there!</h1>` jumps directly to `<h3>` inside solution cards (missing `<h2>`).
   - `/careers`: `<h1>Careers & Opportunities</h1>` jumps directly to `<h3>` inside empty/card states (missing `<h2>`).
5. **Library Versions (`package.json`):**
   - `next: ^15.2.0` (installed `15.5.28`), `react: ^19.0.0`, `gsap: ^3.15.0`, `xlsx: ^0.18.5` (backend — note `xlsx` `0.18.5` on npm has known prototype pollution / ReDoS advisories; restrict to trusted admin use or replace with `exceljs`).
6. **Popup Accessibility & UX:**
   - `XSearchWelcomeModal.tsx` triggers after 10 seconds with `role="dialog" aria-modal="true"`, Escape-key dismissal, and `sessionStorage` frequency cap. (Note: verify focus trap / initial focus move into modal on open for screen-reader compliance.)

---

## 9. MOBILE AND UX

- **360px / 380px Mobile View:**
  - `globals.css`, `xsearch.css`, and `admin.css` include `@media (max-width: 768px)` and `@media (max-width: 640px)` breakpoints, `overflow-x: clip`, and `16px` mobile form inputs.
  - **Intrusive Popups:** `XSearchWelcomeModal` appears full-screen after 10s (capped to once per session) AND `CookieConsentBanner` appears on first visit — on a fresh mobile visit, users can encounter both overlays sequentially.
  - **Tap Targets:** Verify `.xs-quick-btn` (`height: 36px`) and `.admin-topbar-actions` (`height: 34px`) meet 44×44px recommended touch target sizing if aiming for strict 100/100 mobile usability.

---

## 10. LOCAL AND AUTHORITY SIGNALS

- **NAP Consistency:**
  - **Name:** `SPANYX` (consistent).
  - **Address:** Missing city/street address everywhere (only `India` in `siteConfig.ts`).
  - **Phone:** Missing from `ContactSection.tsx`, `Footer.tsx`, and `Organization` schema.
  - **Email:** **Inconsistent** — UI shows `spanyx.ai@gmail.com` while `siteConfig.ts` (`Organization` JSON-LD) still outputs `contact@spanyx.in`.
- **Social Links:** Instagram link exists in `MobileFullscreenMenu.tsx` / `XSearchExperience.tsx`, but is missing from `Organization.sameAs` schema.
- **Analytics & Search Console:** First-party analytics (`VisitorTracker.tsx`) is implemented; no Google Search Console verification meta tag or Google Analytics tag observed.

---

## 11. SCORECARD *(ESTIMATED — Live Lighthouse UNVERIFIED)*

| Category | Est. Mobile | Est. Desktop | What Is Needed to Reach 100 |
| :--- | :---: | :---: | :--- |
| **Lighthouse SEO** *(Est.)* | 88 | 88 | Remove `userScalable: false`, fix `demo/page.tsx` metadata/H1, add `SearchAction`, align `siteConfig.email`, convert 307 redirects to 308 |
| **Lighthouse Performance** *(Est.)* | 72 | 86 | Add `width`/`height` to 13 `<img>` elements, trim/WebP-compress multi-MB PNGs in `public/images/`, lazy-split `globals.css` |
| **Lighthouse Accessibility** *(Est.)* | 76 | 84 | **Remove `userScalable: false` / `maximumScale: 1`**, add skip-to-content link, fix `H1 -> H3` skips on `/xsearch` & `/careers`, restore `:focus-visible` |
| **Lighthouse Best Practices** *(Est.)* | 82 | 85 | Enable HTTPS + HTTP/2, add HSTS/CSP/`X-Content-Type-Options`/`Referrer-Policy` headers, audit `xlsx` usage |
| **On-Page SEO** | 82 | 82 | Fix `/xsearch` H1 (`Hey there!`), `/about` & `/blog` generic H1s, shorten >65-char titles |
| **Technical SEO** | 78 | 78 | Add HTTPS + IP-to-domain redirect in Nginx, add `manifest.webmanifest`, change 307s to 308s |
| **Content** | 84 | 84 | Add standalone `/contact` & `/case-studies` pages, add named testimonials + local India context |
| **Keywords** | 76 | 76 | Add India/city commercial modifiers and keyword-rich H1s on `/xsearch`, `/about`, `/blog` |
| **Schema** | 80 | 80 | Fix `siteConfig.email`, add `sameAs`, `LocalBusiness` / full `PostalAddress`, `WebSite.SearchAction` |
| **Social / OG** | 88 | 88 | Add OG/Twitter tags to `scroll-driven-animations/demo/page.tsx` |
| **Security Headers** | 45 | 45 | Add HTTPS + HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `CSP` |

---

## 12. PRIORITIZED ISSUE LIST

| ID | Severity | Page / File | What Is Wrong (Current Value) | Why It Matters | Effort | Impact |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **SEO-01** | **Critical** | `frontend/app/layout.tsx:110-111`, `xsearch/page.tsx:8-9`, `admin/layout.tsx:25-26` | `maximumScale: 1, userScalable: false` | Fails WCAG 1.4.4 zoom requirement; drops Lighthouse Accessibility score | 5 min | +10–15 A11y |
| **SEO-02** | **Critical** | `deploy/nginx/spanyx.conf:9-11` | HTTP-only port 80; no SSL, no HTTP/2, no IP->domain redirect (`13.200.155.107` -> `spanyx.in`), no security headers | Mixed security/ranking penalty; duplicate IP indexing risk | 30 min | +15 BP / Tech SEO |
| **SEO-03** | **High** | `frontend/lib/seo/siteConfig.ts:8` | `email: 'contact@spanyx.in'` | Emits outdated email in `Organization` JSON-LD across all 81 routes instead of `spanyx.ai@gmail.com` | 2 min | Schema accuracy |
| **SEO-04** | **High** | `frontend/components/XSearchExperience.tsx:1033` & `app/xsearch/page.tsx:20` | `H1` is `"Hey there!"`, skips `H2` -> `H3`, title is 76 chars (`| SPANYX` doubled) | Wastes main heading & truncates SERP title on flagship AI page | 10 min | +5–8 SEO |
| **SEO-05** | **High** | `frontend/app/what-we-create/scroll-driven-animations/demo/page.tsx` | Missing `canonical`, OG, Twitter, H1; `<iframe>` hides all content from crawlers; path `/demo/gemini-supply/` | Crawlers see 0 content; old `"gemini-supply"` slug exposed in URL | 20 min | +5 SEO |
| **SEO-06** | **High** | `AboutPageContent`, `BlogPageContent`, `BlogDetailContent`, `IndustriesPageContent`, `IndustriesPreview`, `TeamSection`, `XSearchExperience` | 13 `<img>` elements missing `width` and `height` | Causes Cumulative Layout Shift (CLS) on load | 20 min | +5–10 Perf |
| **SEO-07** | **Medium** | `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/team/page.tsx`, `app/what-we-create/page.tsx` | Use `redirect()` (307 Temporary) instead of `permanentRedirect()` (308) | Link equity does not pass cleanly via 307 redirects | 5 min | +2 Tech SEO |
| **SEO-08** | **Medium** | `frontend/public/images/services/` & `public/logos/small-logo.png` | Unused/heavy 1.8–1.97 MB PNG/JPEG files + 555.8 KB `small-logo.png` | Bloats repo & transfer weight if referenced | 20 min | +5 Perf |
| **SEO-09** | **Medium** | `frontend/app/globals.css` (9 lines) & `app/layout.tsx` | `outline: none` without universal `:focus-visible` + no skip-to-content link | Keyboard navigation accessibility gap (WCAG 2.4.1 / 2.4.7) | 20 min | +5–8 A11y |
| **SEO-10** | **Medium** | `frontend/app/` | Missing `manifest.webmanifest` and dedicated `/contact` page | Incomplete PWA metadata; no shareable `/contact` URL | 30 min | +2–4 SEO |
| **SEO-11** | **Low** | `backend/package.json:17` | `xlsx: ^0.18.5` | Known advisory on `xlsx@0.18.5`; mitigate or replace with `exceljs` | 1 hr | Security |

---

## 13. INPUTS NEEDED FROM YOU

1. **Official Business Address:** Street/city/state/PIN code in India (for `LocalBusiness` / `PostalAddress` JSON-LD and footer NAP).
2. **Official Phone / WhatsApp Number:** For click-to-call `tel:` and `ContactPoint` schema.
3. **Final Contact Email Confirmation:** Confirm `spanyx.ai@gmail.com` should also update `SITE_CONFIG.email` (`siteConfig.ts:8`).
4. **Target Cities / Regions in India:** e.g., Mumbai, Bengaluru, Pune, Delhi NCR, Hyderabad, or pan-India remote.
5. **Verified Social Profile URLs:** Instagram, LinkedIn, GitHub, X/Twitter URLs for `Organization.sameAs`.
6. **Testimonials & Client Approvals:** 3–5 real client quotes/names/metrics we are allowed to publish on `/` and `/about`.
7. **Google Search Console / GA4 Property IDs:** If you want verification meta tags or GA4 wired alongside first-party analytics.
8. **DNS Cutover Confirmation (`spanyx.in`):** Pointing `A` record to `13.200.155.107` so Certbot HTTPS + HTTP/2 + HSTS can be activated.

---

## RAW FACTS FOR FIX PLANNING

### A. File Tree Summary
- `frontend/app/`: `layout.tsx`, `globals.css`, `not-found.tsx`, `page.tsx`, `robots.ts`, `sitemap.ts`, `fonts/` (3 `.woff2`), `about/`, `about-us/`, `team/`, `services/`, `industries/`, `industries/[slug]/`, `what-we-create/`, `what-we-create/[slug]/`, `what-we-create/scroll-driven-animations/demo/`, `xsearch/`, `careers/`, `careers/[slug]/`, `blog/`, `blog/[slug]/`, `privacy/`, `privacy-policy/`, `terms/`, `terms-and-conditions/`, `admin/*` (23 pages + `layout.tsx` + `admin.css`).
- `frontend/components/`: `Header.tsx`, `DynamicIslandNav.tsx`, `MobileFullscreenMenu.tsx`, `Footer.tsx`, `ContactSection.tsx`, `ContactOverlay.tsx`, `HomePageClient.tsx`, `HeroSection.tsx`, `ServiceGlassCards.tsx`, `StackedShowcase.tsx`, `AboutPreview.tsx`, `IndustriesPreview.tsx`, `AboutPageContent.tsx`, `TeamSection.tsx`, `ServicesPageContent.tsx`, `ServiceDetailPage.tsx`, `IndustriesPageContent.tsx`, `IndustryDetailPage.tsx`, `WhatWeOfferStack.tsx`, `ImpactPerformanceGraph.tsx`, `LiquidGlassCategoryNav.tsx`, `LiquidGlassLegalTabs.tsx`, `UnifiedLegalPage.tsx`, `LegalPageLayout.tsx`, `CareersPageContent.tsx`, `CareerDetailPage.tsx`, `BlogPageContent.tsx`, `BlogDetailContent.tsx`, `XSearchExperience.tsx`, `XSearchWelcomeModal.tsx`, `NotFoundContent.tsx`, `StorytellingSection.tsx`, `DynamicThemeColor.tsx`, `admin/*`, `analytics/*`, `blog/*`, `cookies/*`, `navigation/*`, `seo/*`.
- `backend/src/`: `server.ts`, `ai/` (`gemini.ts`, `xsearch.ts`), `analytics/`, `auth/`, `data/` (`careersData.ts`, `spanyxKnowledge.ts`), `db/` (`index.ts`, `queries.ts`), `http/` (`nextCompat.ts`, `rateLimit.ts`), `routes/**`.
- `deploy/`: `nginx/spanyx.conf`, `pm2/ecosystem.config.cjs`, `scripts/backup-sqlite-s3.sh`, `scripts/setup-ec2.sh`.

### B. Root `<head>` & Page Metadata Configuration
- `frontend/app/layout.tsx`:
  - `lang="en"`, `<meta name="mobile-web-app-capable" content="yes" />`, `<meta name="apple-mobile-web-app-capable" content="yes" />`, `<meta name="apple-mobile-web-app-status-bar-style" content="default" />`, `<JsonLd schema={[buildOrganizationSchema(), buildWebSiteSchema()]} />`
  - `viewport`: `{ width: 'device-width', initialScale: 1, maximumScale: 1, userScalable: false, viewportFit: 'cover', themeColor: '#ffffff' }`
  - `metadata.metadataBase`: `new URL('https://spanyx.in')`
  - `title.template`: `'%s | SPANYX'`
- `frontend/app/page.tsx`: `title.absolute: 'SPANYX — Custom Software Development & Enterprise Digital Engineering'`, `canonical: 'https://spanyx.in'`
- `frontend/app/about/page.tsx`: `'About Us — Engineering Team & Digital Vision'`, `canonical: 'https://spanyx.in/about'`
- `frontend/app/services/page.tsx`: `'Services & Digital Solutions | SPANYX'`, `canonical: 'https://spanyx.in/services'`
- `frontend/app/industries/page.tsx`: `'Industries We Serve — Specialized Software Engineering'`, `canonical: 'https://spanyx.in/industries'`
- `frontend/app/xsearch/page.tsx`: `'XSearch – Intelligence by SPANYX | AI Solution & Project Discovery'`, `canonical: 'https://spanyx.in/xsearch'`, overrides `viewport` with `interactiveWidget: 'resizes-content', maximumScale: 1, userScalable: false`
- `frontend/app/careers/page.tsx`: `'Careers & Internship Opportunities — Software Engineering Squad'`, `canonical: 'https://spanyx.in/careers'`
- `frontend/app/blog/page.tsx`: `'Engineering Blog & Technical Publications'`, `canonical: 'https://spanyx.in/blog'`
- `frontend/app/privacy-policy/page.tsx`: `'Privacy Policy — Data Protection & Privacy Practices'`, `canonical: 'https://spanyx.in/privacy-policy'`
- `frontend/app/terms-and-conditions/page.tsx`: `'Terms & Conditions — Website & Client Terms of Service'`, `canonical: 'https://spanyx.in/terms-and-conditions'`
- `frontend/app/what-we-create/scroll-driven-animations/demo/page.tsx`: `title: 'SPANYX Supply — Scroll-Driven Interactive Demo | SPANYX'`, no OG/Twitter/canonical.

### C. Nginx Configuration (`deploy/nginx/spanyx.conf`)
- Listens on port `80` (`server_name spanyx.in www.spanyx.in _;`), `client_max_body_size 5m`, `gzip on` (`gzip_comp_level 5`), blocks `\.(db|db-wal|db-shm|sqlite|env)$` and hidden dotfiles, serves `/_next/static/` (`1y immutable`), `/(images|icons|logos)/` (`7d`), `/videos/` (`30d` + `Accept-Ranges: bytes`), `/uploads/blogs/` (`/var/lib/spanyx/uploads/blogs/`), `/api/xsearch` (`proxy_buffering off`), rate limits `/api/admin/auth/login` (`10r/m`), `/api/(leads|careers/apply)` (`20r/m`), `/api/` (`120r/m`), proxies `/` to `http://127.0.0.1:3000`.

### D. Dependencies (`package.json`)
- **Frontend (`frontend/package.json`):** `gsap ^3.15.0`, `next ^15.2.0` (`15.5.28`), `react ^19.0.0`, `react-dom ^19.0.0`; dev: `@types/node ^22.0.0`, `@types/react ^19.0.0`, `@types/react-dom ^19.0.0`, `typescript ^5.7.0`.
- **Backend (`backend/package.json`):** `bcryptjs ^3.0.3`, `xlsx ^0.18.5`; dev: `@types/bcryptjs ^2.4.6`, `@types/node ^22.0.0`, `typescript ^5.7.0`.

---

*Audit Confirmation: Read-only audit completed. No application, configuration, database, or deployment source files were modified, created, or deleted — only `/Users/ahsanimamkhan/Desktop/spanyx-official/SEO_AUDIT_REPORT.md` was written.*
