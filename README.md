# SPANYX Official

Production codebase for **SPANYX** (`spanyx.in`), organized into two independent packages:

- **`frontend/`** — Next.js 15 (App Router), React 19, TypeScript, and GSAP web application with categorized static media assets.
- **`backend/`** — Standalone Node.js + TypeScript HTTP API server powered by `node:sqlite`, `bcryptjs` session authentication, lead scoring, report exports (`xlsx`), and Google Gemini AI analytics.

---

## Project Structure

```text
spanyx-official/
├── frontend/
│   ├── app/                  # Next.js App Router pages, layouts, metadata, and styles
│   ├── components/           # UI, navigation, analytics, cookie consent, admin, and SEO components
│   ├── data/                 # Static showcase, service, industry, and career datasets
│   ├── lib/                  # SEO schemas, image prewarming, and backend SSR API client
│   ├── public/
│   │   ├── images/
│   │   │   ├── hero/         # Hero card backgrounds and device mockups
│   │   │   ├── services/     # What We Create showcase visuals and glass card textures
│   │   │   ├── industries/   # Responsive WebP/AVIF/PNG visuals for all 16 industries
│   │   │   ├── team/         # Leadership and engineering team portraits
│   │   │   └── clients/      # Partner and academic institution logos
│   │   ├── videos/           # Showcase video loops (desktop & mobile)
│   │   ├── icons/            # App favicons, touch icon, and 16 industry SVG icons
│   │   └── logos/            # Primary SPANYX brand logos
│   ├── scripts/              # Dev server & clean build process guardians
│   ├── .env.example
│   ├── next.config.mjs
│   ├── package.json
│   └── tsconfig.json
├── backend/
│   ├── database/
│   │   └── migrations/       # SQLite schema migration definitions
│   ├── scripts/              # Backend dev server process guardian
│   ├── src/
│   │   ├── ai/               # Google Gemini lead & analytics insights engine
│   │   ├── analytics/        # Dynamic lead scoring engine
│   │   ├── auth/             # Admin session authentication & rate-limit helpers
│   │   ├── data/             # Career postings dataset
│   │   ├── db/               # SQLite initialization, schema, and query layer
│   │   ├── http/             # Web-standard Request/Response & Cookie compatibility layer
│   │   ├── routes/           # All 30 /api/* route modules (public & admin)
│   │   └── server.ts         # HTTP server entrypoint
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
├── .gitignore
└── README.md
```

---

## Prerequisites

- **Node.js** `>= 22.6.0` (uses built-in `node:sqlite` and native TypeScript execution)
- **npm** `>= 10.0.0`

---

## Installation

Install dependencies independently in both folders:

```bash
cd backend && npm install
```

```bash
cd frontend && npm install
```

---

## Environment Configuration

1. **Backend (`backend/.env`)**:
   Copy `backend/.env.example` to `backend/.env` and configure your credentials:

   ```bash
   cp backend/.env.example backend/.env
   ```

   | Variable | Default | Description |
   | :--- | :--- | :--- |
   | `PORT` | `4000` | Port for the backend HTTP API server |
   | `FRONTEND_URL` | `http://localhost:9001` | Allowed frontend origin(s) for CORS & cookie credentials |
   | `ADMIN_INITIAL_PASSWORD` | — | Initial superadmin password for `admin@spanyx.in` |
   | `GEMINI_API_KEY` | — | Google Gemini API key for AI lead & dashboard analysis |
   | `NODE_ENV` | `development` | Runtime environment (`development` or `production`) |

2. **Frontend (`frontend/.env.local`)**:
   Copy `frontend/.env.example` to `frontend/.env.local`:

   ```bash
   cp frontend/.env.example frontend/.env.local
   ```

   | Variable | Default | Description |
   | :--- | :--- | :--- |
   | `BACKEND_URL` | `http://127.0.0.1:4000` | Backend API base URL for Next.js `/api/*` rewrites and SSR |
   | `NEXT_PUBLIC_SITE_URL` | `https://spanyx.in` | Canonical domain for SEO metadata and OpenGraph URLs |

> **Security Note:** Never commit `.env` or `.env.local` files to Git. Both root and package `.gitignore` files exclude all environment secret files and runtime SQLite databases.

---

## Running in Development

Start the **backend** and **frontend** independently in two terminals:

### Terminal 1 — Backend API (`http://localhost:4000`)

```bash
cd backend
npm run dev
```

### Terminal 2 — Frontend Web App (`http://localhost:9001`)

```bash
cd frontend
npm run dev
```

In development and production, `frontend/next.config.mjs` transparently proxies `/api/*` and `/uploads/*` requests to `BACKEND_URL`, preserving HTTP-only session cookies (`spx_admin_token`) and same-origin client fetches.

---

## Production Build & Deployment

- **Frontend**:
  ```bash
  cd frontend
  npm run build
  npm run start
  ```
  When deploying to **Vercel**, set the Vercel **Root Directory** to `frontend` and set the `BACKEND_URL` environment variable to your deployed backend URL.

- **Backend**:
  ```bash
  cd backend
  npm run build
  npm run start
  ```
  Deploy `backend/` on any Node.js `>= 22.6` runtime with persistent disk attached to `backend/data/` (or serverless environments, where SQLite automatically falls back to `/tmp/spanyx_data`).
