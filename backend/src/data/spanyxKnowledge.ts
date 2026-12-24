export interface SpanyxCatalogRoute {
  url: string;
  title: string;
  category: 'Service' | 'Industry' | 'Client Work' | 'Company';
  summary: string;
  mediaType?: 'video' | 'image';
  mediaUrl?: string;
  posterUrl?: string;
}

export const SPANYX_CANONICAL_ROUTES: SpanyxCatalogRoute[] = [
  // Core Company Pages
  {
    url: '/about',
    title: 'About SPANYX',
    category: 'Company',
    summary:
      'Independent software engineering company delivering custom software, enterprise systems, and 100% code ownership.',
    mediaType: 'image',
    mediaUrl: '/images/hero/long1.webp',
  },
  {
    url: '/about#team',
    title: 'The Minds Behind SPANYX',
    category: 'Company',
    summary:
      'Meet the core engineering, design, and strategy leadership team behind SPANYX.',
    mediaType: 'image',
    mediaUrl: '/images/team/ahsan-imam-khan.webp',
  },
  {
    url: '/services',
    title: 'Services & Digital Solutions',
    category: 'Service',
    summary:
      'Complete overview of SPANYX custom software, AI agents, SaaS, ERP, web, and fintech capabilities.',
    mediaType: 'video',
    mediaUrl: '/videos/ai.mp4',
    posterUrl: '/images/services/ai-poster.webp',
  },
  {
    url: '/industries',
    title: 'Industries We Serve',
    category: 'Industry',
    summary:
      'Tailored digital platforms across 16 sectors including Finance, Education, Healthcare, Real Estate, and E-Commerce.',
    mediaType: 'image',
    mediaUrl: '/images/industries/real-estate.webp',
  },
  {
    url: '/careers',
    title: 'Careers at SPANYX',
    category: 'Company',
    summary:
      'Engineering and UI/UX design opportunities and remote internships at SPANYX.',
    mediaType: 'image',
    mediaUrl: '/images/hero/short-clean.webp',
  },
  {
    url: '/blog',
    title: 'SPANYX Engineering Blog & AI Insights',
    category: 'Company',
    summary:
      'In-depth technical articles on AI agents, Enterprise RAG, private VPC LLM deployment, MLOps, GEO, and custom ERP architecture.',
    mediaType: 'image',
    mediaUrl: '/images/hero/long1.webp',
  },
  {
    url: '/events',
    title: 'Events & Conferences',
    category: 'Company',
    summary:
      'SPANYX engineering showcases, technology events, and industry conferences.',
    mediaType: 'image',
    mediaUrl: '/images/hero/short-clean.webp',
  },

  // SpanyXAi Dedicated AI Engineering Suite
  {
    url: '/what-we-create/ai-agents/ai-services-solutions',
    title: 'SpanyXAi — AI Services & Solutions',
    category: 'Service',
    summary:
      'End-to-end enterprise AI architecture, cloud VPC deployments (AWS, Azure, GCP), MLOps evaluation harnesses, and workflow automation.',
    mediaType: 'video',
    mediaUrl: '/videos/covers/software.mp4',
    posterUrl: '/images/services/ai-poster.webp',
  },
  {
    url: '/what-we-create/ai-agents/ai-development',
    title: 'SpanyXAi — AI Development',
    category: 'Service',
    summary:
      'Custom AI software engineering, enterprise copilots, computer vision OCR, predictive analytics, and production MLOps pipelines.',
    mediaType: 'video',
    mediaUrl: '/videos/covers/ai-dev-video-new.mp4',
    posterUrl: '/images/services/ai-poster.webp',
  },
  {
    url: '/what-we-create/ai-agents/ai-chatbot-development',
    title: 'SpanyXAi — AI Chatbot Development',
    category: 'Service',
    summary:
      'Grounded RAG chatbots, WhatsApp Business & CRM/ERP integrations, Whisper voice assistants, and omnichannel lead qualification.',
    mediaType: 'video',
    mediaUrl: '/videos/covers/ai-assisant.mp4',
    posterUrl: '/images/services/ai-poster.webp',
  },
  {
    url: '/what-we-create/ai-agents/generative-ai-development',
    title: 'SpanyXAi — Generative AI Development',
    category: 'Service',
    summary:
      'Enterprise RAG pipelines, custom LoRA/QLoRA fine-tuning, model distillation, document drafting, and NL-to-SQL copilots.',
    mediaType: 'video',
    mediaUrl: '/videos/covers/ai-video.mp4',
    posterUrl: '/images/services/ai-poster.webp',
  },
  {
    url: '/what-we-create/ai-agents/agentic-ai',
    title: 'SpanyXAi — Agentic AI',
    category: 'Service',
    summary:
      'Bounded autonomous multi-agent systems using LangGraph, CrewAI, AutoGen, MCP tool calling, HITL approvals, and audit logging.',
    mediaType: 'video',
    mediaUrl: '/videos/covers/ai-rpa.mp4',
    posterUrl: '/images/services/ai-poster.webp',
  },

  // 8 Core "What We Create" Service Detail Pages
  {
    url: '/what-we-create/ai-agents',
    title: 'AI Agents',
    category: 'Service',
    summary:
      'Autonomous AI agents, RAG knowledge retrieval, custom LLM workflows, and 24/7 operational automation.',
    mediaType: 'video',
    mediaUrl: '/videos/ai.mp4',
    posterUrl: '/images/services/ai-poster.webp',
  },
  {
    url: '/what-we-create/saas-platforms',
    title: 'SaaS Platforms',
    category: 'Service',
    summary:
      'Multi-tenant cloud software, automated Stripe/Razorpay subscription billing, and scalable product dashboards.',
    mediaType: 'video',
    mediaUrl: '/videos/saas.mp4',
    posterUrl: '/images/services/saas-poster.webp',
  },
  {
    url: '/what-we-create/erp-solutions',
    title: 'ERP Solutions',
    category: 'Service',
    summary:
      'Custom operational management software unifying staff roles, attendance, inventory, approvals, and one-click reports.',
    mediaType: 'image',
    mediaUrl: '/images/services/ltcc.webp',
  },
  {
    url: '/what-we-create/business-websites',
    title: 'Business Websites',
    category: 'Service',
    summary:
      'High-conversion, fast-loading corporate websites built for SEO visibility, trust, and direct customer inquiries.',
    mediaType: 'video',
    mediaUrl: '/videos/business-vid.mp4',
    posterUrl: '/images/services/business-vid-poster.webp',
  },
  {
    url: '/what-we-create/scroll-driven-animations',
    title: 'Scroll-Driven Animations',
    category: 'Service',
    summary:
      'GPU-accelerated 60fps interactive scroll storytelling, stacked card stages, and smooth product reveals.',
    mediaType: 'video',
    mediaUrl: '/videos/scroll.mp4',
    posterUrl: '/images/services/scroll-poster.webp',
  },
  {
    url: '/what-we-create/brand-portfolio-websites',
    title: 'Brand & Portfolio Websites',
    category: 'Service',
    summary:
      'Bespoke editorial brand showcases and high-resolution case study galleries crafted for agencies and luxury brands.',
    mediaType: 'image',
    mediaUrl: '/images/services/brand.webp',
  },
  {
    url: '/what-we-create/web-applications',
    title: 'Web Applications',
    category: 'Service',
    summary:
      'End-to-end custom web apps, client & partner self-service portals, booking systems, and cloud backends.',
    mediaType: 'image',
    mediaUrl: '/images/services/WEBAPPS.webp',
  },
  {
    url: '/what-we-create/trading-fintech-platforms',
    title: 'Trading & FinTech Platforms',
    category: 'Service',
    summary:
      'Low-latency web trading terminals, live WebSocket market charts, trader analytics, and fintech portals like TradeMax.',
    mediaType: 'video',
    mediaUrl: '/videos/crypto.mp4',
    posterUrl: '/images/services/crypto-poster.webp',
  },

  // Highlighted Client & Platform Work Routes
  {
    url: '/what-we-create/trading-fintech-platforms',
    title: 'TradeMax — Trading & Market Platform',
    category: 'Client Work',
    summary:
      'Live market charts, WebSocket price feeds, trader performance dashboards, and trading education portals built by SPANYX.',
    mediaType: 'video',
    mediaUrl: '/videos/crypto.mp4',
    posterUrl: '/images/services/crypto-poster.webp',
  },
  {
    url: '/what-we-create/erp-solutions',
    title: 'LTC & Institutional ERP Systems',
    category: 'Client Work',
    summary:
      'Unified institutional ERP operations covering batch tracking, room bookings, attendance, role logins, and automated reports.',
    mediaType: 'image',
    mediaUrl: '/images/services/ltcc.webp',
  },
  {
    url: '/about',
    title: 'MIT-WPU, Rural Immersion & Revial — Client Partners',
    category: 'Client Work',
    summary:
      'Organizations, academic institutions, and digital product brands partnering with SPANYX for custom engineering.',
    mediaType: 'image',
    mediaUrl: '/images/clients/rural-immersion.webp',
  },

  // 16 Industry Vertical Pages
  {
    url: '/industries/real-estate',
    title: 'Real Estate Software',
    category: 'Industry',
    summary:
      'Property portals, MLS/IDX sync, broker CRM & commission splits, digital leases, and tenant self-service portals.',
    mediaType: 'image',
    mediaUrl: '/images/industries/real-estate.webp',
  },
  {
    url: '/industries/banking-finance',
    title: 'Banking & Finance',
    category: 'Industry',
    summary:
      'Secure financial dashboards, real-time market interfaces, compliant customer onboarding, and transaction workflows.',
    mediaType: 'image',
    mediaUrl: '/images/industries/banking-finance.webp',
  },
  {
    url: '/industries/school-education',
    title: 'School & Education',
    category: 'Industry',
    summary:
      'Academic ERP portals, LMS & video course platforms, batch & attendance management, and student dashboards.',
    mediaType: 'image',
    mediaUrl: '/images/industries/school-education.webp',
  },
  {
    url: '/industries/medical-doctors',
    title: 'Medical & Doctors',
    category: 'Industry',
    summary:
      'Clinic & hospital management portals, patient appointment scheduling, electronic records, and billing workflows.',
    mediaType: 'image',
    mediaUrl: '/images/industries/medical-doctors.webp',
  },
  {
    url: '/industries/e-commerce',
    title: 'E-Commerce Platforms',
    category: 'Industry',
    summary:
      'High-conversion online storefronts, inventory & order fulfillment sync, payment gateways, and mobile checkout.',
    mediaType: 'image',
    mediaUrl: '/images/industries/e-commerce.webp',
  },
  {
    url: '/industries/b2b',
    title: 'B2B Platforms & Wholesale',
    category: 'Industry',
    summary:
      'Distributor & partner ordering portals, tiered pricing catalogs, bulk quoting, and ERP supply-chain integration.',
    mediaType: 'image',
    mediaUrl: '/images/industries/b2b.webp',
  },
  {
    url: '/industries/b2c',
    title: 'B2C Platforms & Retail',
    category: 'Industry',
    summary:
      'Consumer web and mobile platforms engineered for speed, retention, personalization, and high traffic.',
    mediaType: 'image',
    mediaUrl: '/images/industries/b2c.webp',
  },
  {
    url: '/industries/hotels-restaurants',
    title: 'Hotels & Restaurants',
    category: 'Industry',
    summary:
      'Hospitality booking engines, room & table reservation management, digital menus, and luxury brand showcases.',
    mediaType: 'image',
    mediaUrl: '/images/industries/hotels-restaurants.webp',
  },
  {
    url: '/industries/tours-travel',
    title: 'Tours & Travel',
    category: 'Industry',
    summary:
      'Custom itinerary builders, tour booking engines, availability calendars, and partner agency portals.',
    mediaType: 'image',
    mediaUrl: '/images/industries/tours-travel.webp',
  },
  {
    url: '/industries/jobs-recruiters',
    title: 'Jobs & Recruiters',
    category: 'Industry',
    summary:
      'Recruitment portals, applicant tracking systems (ATS), resume parsing workflows, and employer dashboards.',
    mediaType: 'image',
    mediaUrl: '/images/industries/jobs-recruiters.webp',
  },
  {
    url: '/industries/food-beverage',
    title: 'Food & Beverage',
    category: 'Industry',
    summary:
      'Direct-to-consumer ordering, kitchen & delivery dispatch operations, subscription boxes, and distributor tracking.',
    mediaType: 'image',
    mediaUrl: '/images/industries/food-beverage.webp',
  },
  {
    url: '/industries/health-beauty',
    title: 'Health & Beauty',
    category: 'Industry',
    summary:
      'Appointment & membership booking, wellness D2C storefronts, and editorial brand experiences.',
    mediaType: 'image',
    mediaUrl: '/images/industries/health-beauty.webp',
  },
  {
    url: '/industries/jewelry-fashion',
    title: 'Jewelry & Luxury Fashion',
    category: 'Industry',
    summary:
      'Editorial luxury showcases, high-resolution lookbooks, bespoke consultation booking, and secure commerce.',
    mediaType: 'image',
    mediaUrl: '/images/industries/jewelry-fashion.webp',
  },
  {
    url: '/industries/matrimonial',
    title: 'Matrimonial Platforms',
    category: 'Industry',
    summary:
      'Verified member profiles, privacy-first matchmaking filters, secure messaging, and subscription plans.',
    mediaType: 'image',
    mediaUrl: '/images/industries/matrimonial.webp',
  },
  {
    url: '/industries/community-web-design',
    title: 'Community & Non-Profit',
    category: 'Industry',
    summary:
      'Member directories, event & program portals, donor management, and transparent impact reporting.',
    mediaType: 'image',
    mediaUrl: '/images/industries/community-web-design.webp',
  },
  {
    url: '/industries/news-blogs-publications',
    title: 'News, Blogs & Publications',
    category: 'Industry',
    summary:
      'Fast editorial publishing platforms, custom CMS workflows, paid reader memberships, and SEO architecture.',
    mediaType: 'image',
    mediaUrl: '/images/industries/news-blogs-publications.webp',
  },
];

export const SPANYX_KNOWLEDGE_DOCUMENT = `
# SPANYX — VERIFIED COMPANY KNOWLEDGE BASE

## 1. Company Identity & Positioning
- **Name**: SPANYX (Tagline: "Beyond What's Possible" — Custom Software Development & Enterprise Digital Engineering)
- **Website**: https://spanyx.in
- **Contact Email**: spanyx.ai@gmail.com
- **Response Time**: Within 24 hours
- **Location & Markets Served**: Independent software engineering company based in India, serving clients across **India, Dubai / UAE, the GCC, the Middle East, Europe, and global remote markets**.
- **What SPANYX Does**: SPANYX engineers custom AI agents, SpanyXAi enterprise AI platforms, multi-tenant SaaS products, enterprise cloud ERP systems, corporate & editorial websites, mobile apps (Android & iOS), and FinTech/trading software.
- **Core Delivery Commitments**:
  1. **Full Lifecycle Delivery**: From initial system architecture, data modeling, and UI/UX design to full-stack development, deployment, and long-term post-launch support.
  2. **100% Code & IP Ownership**: Clients own their custom software, prompts, vector indexes, and fine-tuned weights without off-the-shelf template bloat or vendor lock-in.
  3. **Custom Modular Architecture**: Maintainable, clean code designed specifically around how each client's organization actually operates.
  4. **Direct Senior Engineer Collaboration**: Transparent sprint milestones and direct communication with the senior engineers building the system—zero agency handoffs.
- **4 Core Values**:
  - *01 Direct Collaboration*: Work directly with senior full-stack and AI engineers across India and the UAE with clear sprint milestones and transparent architecture decisions.
  - *02 Operational Clarity*: Transform fragmented spreadsheets, manual approvals, and disconnected legacy tools into unified ERP dashboards, client portals, and dependable digital workflows.
  - *03 Seamless Integration*: Connect reliably with existing CRMs, Tally/SAP accounting, Razorpay/UPI/Stripe payment gateways, REST/GraphQL APIs, and cloud databases.
  - *04 Disciplined Engineering*: Clean TypeScript, Next.js, Node.js, Python, and PostgreSQL/SQLite architectures backed by role-based security, Core Web Vitals speed, and full IP ownership.
- **Leadership & Core Team ("The Minds Behind SPANYX", /about#team)**:
  - **Ahsan Khan** (Co-Founder & Systems Architect)
  - **Poonam Bhosale**
  - **Shiv Sutar**
- **Engineering Blog & Insights (/blog)** & **Events (/events)**:
  - SPANYX publishes in-depth technical articles on AI Agents, Enterprise AI, Enterprise RAG Architecture, Private VPC LLM Deployment, Intelligent Document Processing (IDP/OCR), MLOps Evaluation Harnesses, Generative Engine Optimization (GEO), Custom ERP vs. Packaged ERP, and Zero-Downtime Data Migration—authored by Ahsan Khan, Poonam Bhosale, and Shiv Sutar.

## 2. Verified Clients & Highlighted Platform Work (STRICT FACTUAL BOUNDARY)
SPANYX is trusted by leading organizations, academic institutions, and high-growth businesses. Publicly featured client partners and platforms on the SPANYX website include:
- **MIT-WPU**: Academic university partner featured in SPANYX's client roster (/about).
- **LTC**: Institutional & operational ERP partner featured on /about and /what-we-create/erp-solutions (custom management dashboards for daily operations, batches, room occupancy, attendance, and reporting).
- **TradeMax**: Trading & FinTech platform featured on /about and /what-we-create/trading-fintech-platforms—combining browser trading screens, live market charts & WebSocket price feeds, trader performance stats, trading education/course portals, and the TradeMax mobile interface.
- **Rural Immersion**: Institutional program partner featured in SPANYX's client roster (/about).
- **Revial**: Digital product & dashboard web application featured in SPANYX's client roster (/about).

CRITICAL GROUNDING RULE: NEVER invent client names, fake project names, unverified revenue numbers, headcount figures, awards, or pricing packages that are not listed above. If a visitor asks for case studies in a confidential or unlisted domain (e.g., private AI agent deployments), highlight the real partners above where relevant, explain the exact systems SPANYX builds in that domain, and offer a direct consultation/walkthrough with SPANYX engineers.

## 3. Core Services & Engineering Capabilities (/what-we-create/[slug] & /services)

### A. SpanyXAi — Enterprise AI Engineering Suite
SPANYX's dedicated AI division (**SpanyXAi**) comprises six specialized production engineering offerings:
1. **AI Services & Solutions (/what-we-create/ai-agents/ai-services-solutions)**:
   - End-to-end enterprise AI engineering: readiness & feasibility audits, custom AI/ML development, computer vision & OCR, data science & warehouse pipelines, responsible/explainable AI, and private VPC cloud deployments across **AWS (Bedrock, SageMaker, ECS/EKS)**, **Microsoft Azure (Azure OpenAI, Entra ID SSO)**, and **Google Cloud (Vertex AI, Gemini, BigQuery)**.
2. **AI Development (/what-we-create/ai-agents/ai-development)**:
   - Custom AI product engineering, enterprise AI copilots (hybrid vector + SQL search, row-level permissions, citation verification), predictive analytics, anomaly detection, and production MLOps pipelines using **Anthropic Claude, DeepSeek, BERT, DALL-E, AutoGen, CrewAI, AWS Bedrock, ChromaDB, Databricks, Apache Airflow, Spark, Docker, DVC, and Arize AI**.
3. **AI Chatbot Development (/what-we-create/ai-agents/ai-chatbot-development)**:
   - Grounded RAG chatbots (zero rigid decision trees) integrated with **WhatsApp Business API, Salesforce, HubSpot, Zoho, SAP, Odoo, Freshdesk, and Twilio**.
   - 10 intelligent layers: Contextual AI Engines, Whisper Voice & Multilingual NLU (English, Hindi, Arabic, European/Asian languages), Multimodal Document/Image OCR, LLMs, NLP/NLU, ML Adaptive Routing, Knowledge Graphs, RLHF tone alignment, and real-time Sentiment Escalation to human agents.
   - Foundation models & frameworks: **Anthropic Claude, Google Gemini, Meta Llama 3, Mistral AI, Google Gemma, OpenAI Whisper, LangChain Agents, Microsoft AutoGen, BERT & RoBERTa, Google T5 / FLAN, Phi-2, XLM-RoBERTa**.
   - Full-stack chatbot infrastructure: **React, Next.js, TypeScript, Vue.js, Angular, Svelte, Python, FastAPI, Node.js, Go, WebSockets, GraphQL, gRPC, Kafka, Weaviate, Pinecone, Qdrant, Milvus, FAISS, Redis, Kubernetes, OAuth 2.0, OIDC, SAML 2.0, RBAC/ABAC, AES-256**.
4. **Generative AI Development (/what-we-create/ai-agents/generative-ai-development)**:
   - Enterprise RAG pipelines vs. custom **LoRA / QLoRA fine-tuning & model distillation** (cutting inference latency and token costs while keeping data inside private VPCs).
   - Capabilities: automated document, contract & proposal drafting; code & DevOps copilots; Natural-Language-to-SQL BI analytics; multimodal image/audio generation; synthetic QA data; and deep learning stacks (**PyTorch, TensorFlow, Keras, FastAI, Hugging Face, Transformers, NVIDIA CUDA, GANs, CycleGAN, VAEs, CNN/RNN/ResNet/EfficientNet**).
5. **Agentic AI (/what-we-create/ai-agents/agentic-ai)**:
   - Bounded autonomous multi-agent systems engineered with **LangGraph, CrewAI, Microsoft AutoGen, Semantic Kernel, LangSmith, AWS Bedrock Agents, Azure AI Studio, and Google Vertex AI**.
   - Core safeguards: **Model Context Protocol (MCP)** & JSON-schema-validated tool calling, persistent episodic/semantic memory, sandboxed dry-run evaluation before autonomy, **Human-in-the-Loop (HITL)** approval gates in Slack/Teams/dashboards, least-privilege IAM scoping, loop/budget caps, and immutable replayable audit logs—replacing brittle RPA scripts.
6. **AI Agent Development (/what-we-create/ai-agents)**:
   - Autonomous AI agents, RAG knowledge retrieval, 24/7 customer & operations automation, and mobile one-tap approval hubs.
- **Delivery Approach**: 1) Discover & Map Workflows -> 2) Architect Knowledge, MCP Tools & Guardrails -> 3) Sandbox Eval & Fine-Tuning -> 4) Private VPC Deploy & Continuous Monitoring.

### B. SaaS Platforms (/what-we-create/saas-platforms)
- **Summary**: Complete Software-as-a-Service product engineering built to launch fast, convert trials into paying subscribers, and scale recurring revenue.
- **Key Capabilities**:
  - Multi-Tenant Workspaces & Team Roles (isolated company workspaces, team invites, owner/admin/member RBAC permissions).
  - Automated Subscriptions & Billing (Stripe & Razorpay integrations for monthly/annual plans, free trials, usage-based tiers, upgrades, renewals, and invoices).
  - Interactive Dashboards & Analytics (customizable widgets, visual charts, and real-time product usage metrics).
  - Smooth Onboarding & Self-Service Flows (guided setup, social logins/SSO, clean empty states so users reach value in minutes).
  - Super-Admin Control Center (tenant management, MRR & active usage tracking, feature flags, support tools).
  - Documented APIs, Webhooks & Integrations (Slack, CRMs, email tools, AI features) + mobile-responsive SaaS workspaces.
- **Delivery Approach**: 1) Define Core Value & Plans -> 2) Design Clean Product Screens -> 3) Engineer Multi-Tenant Backend & Billing -> 4) Launch, Monitor & Iterate.

### C. ERP Solutions (/what-we-create/erp-solutions)
- **Summary**: Custom operational management software replacing fragmented Excel spreadsheets and WhatsApp messages with one unified system for institutes, hospitals, factories, and growing enterprises.
- **Key Capabilities**:
  - Daily Work & Task Automation (digital forms, instant manager approval workflows with mobile one-tap approvals, full audit trails).
  - Clear Admin Dashboards (live attendance trends, active batches, revenue/counts, and important alerts).
  - Granular Staff Roles & Permissions (separate logins for Super Admins, managers, and staff so sensitive data stays protected).
  - Room, Stock & Resource Tracking (real-time occupancy of rooms/halls, inventory thresholds, equipment & shared asset scheduling).
  - Automatic Emails & Deadline Alerts (instant notifications on submissions, scheduled owner summaries, warning flags).
  - Easy Excel/CSV Data Import & One-Click PDF/Excel Report Downloads.
- **Delivery Approach**: 1) Understand Your Daily Flow -> 2) Design Simple Screens -> 3) Build & Connect Everything -> 4) Move Your Data & Go Live.

### D. Business Websites (/what-we-create/business-websites)
- **Summary**: Custom-designed, fast corporate websites engineered to establish instant credibility, rank on Google, and turn desktop and mobile visitors into direct customer inquiries.
- **Key Capabilities**:
  - 100% custom company website design around brand identity (never cheap templates).
  - Conversion-focused service pages, clear CTAs, one-tap click-to-call, and direct WhatsApp/email/CRM inquiry routing.
  - Sub-second mobile loading on 4G/5G connections and thumb-friendly responsive touch architecture.
  - Easy CMS/admin content updates without coding knowledge.
  - Technical Google Search (SEO) setup (Core Web Vitals optimization, semantic HTML, OpenGraph metadata, XML sitemaps).

### E. Web Applications (/what-we-create/web-applications)
- **Summary**: Full-stack custom web applications, customer & partner self-service portals, booking platforms, and internal operational tools engineered for speed, security, and high concurrency.
- **Key Capabilities**:
  - Complete frontend UI and resilient backend database/API architecture.
  - Secure user accounts, authentication, and multi-device session security.
  - Real-time multi-user updates, document sharing, ticket tracking, online payments, and third-party API/AI connections.

### F. Trading & FinTech Platforms (/what-we-create/trading-fintech-platforms)
- **Summary**: Modern financial dashboards, browser trading terminals, market alert systems, and trading education platforms (such as TradeMax) built for speed, accuracy, and day/night visual clarity.
- **Key Capabilities**:
  - Browser-based Web Trading Terminals with watchlists and zero-lag controls.
  - Live stock, forex, or crypto candlestick charts and real-time WebSocket price feeds.
  - Trader Performance Dashboards (P&L, win ratios, trade history, risk metrics).
  - Trading Academy & Course Portals (structured video courses, batch tracking, student progress dashboards).
  - Custom Market Scanners & Instant Signal Alerts via Telegram, email, or web notifications.
  - Secure Member Logins, Biometric/MFA support, and Paid Subscription Plans.

### G. Brand & Portfolio Websites (/what-we-create/brand-portfolio-websites)
- **Summary**: Editorial-grade digital showcases for creative agencies, architecture firms, luxury & hospitality brands, and founders.
- **Key Capabilities**: Bespoke visual identity & typography, dedicated case study pages with before/after sliders, fast lossless high-resolution photo/video galleries, brand story & team timelines, fluid page transitions, and effortless CMS portfolio updates.

### H. Scroll-Driven Animations (/what-we-create/scroll-driven-animations)
- **Summary**: Locked-60fps GPU-accelerated interactive web storytelling (like the SPANYX website itself) that keeps visitors engaged across desktop trackpads and mobile touchscreens.
- **Key Capabilities**: Full-screen pinned story sections, layered 3D stacked card showcases, step-by-step product reveals, subtle hardware-accelerated canvas/starfield backgrounds, fluid morphing modal transitions, and performance tuning of existing laggy animated sites without scroll hijacking.

### I. Mobile Application Development (Android & iOS)
- Featured in SPANYX's core hero capabilities alongside ERP, Portfolios, and Custom Websites—delivering responsive cross-device mobile apps and native-feel mobile interfaces connected to unified cloud backends.

## 4. Technologies & Engineering Stack
- **Frontend & Interactive UI**: React, Next.js, TypeScript, modern CSS3 / Tailwind CSS, GSAP & ScrollTrigger, HTML5 Canvas / GPU-accelerated 60fps animations, Figma design systems, Core Web Vitals optimization.
- **Backend, Databases & Infrastructure**: Node.js, TypeScript, Python, REST & GraphQL APIs, WebSockets (real-time data & market feeds), PostgreSQL, SQLite, Redis caching, Docker, cloud-native multi-tenant deployments, automated backups.
- **AI & Data Engineering**: Google Gemini & custom Enterprise LLMs, LangChain, Retrieval-Augmented Generation (RAG), Vector Databases, PyTorch / TensorFlow, autonomous tool-calling agents, prompt guardrails & observability.
- **Payments, Security & Integrations**: Stripe, Razorpay, RBAC, SSO / MFA, Encrypted Document Vaults, WhatsApp Business, Slack, Telegram bots, Google Workspace, MLS/IDX property feeds, CRMs, and ERPs.

## 5. Industries Served (/industries & /industries/[slug])
SPANYX builds domain-specific platforms across 16 industries:
1. Real Estate (/industries/real-estate) — MLS/IDX sync, broker CRM, digital leases, tenant/owner portals.
2. Banking & Finance (/industries/banking-finance) — Fintech dashboards, trading portals, KYC/compliance workflows.
3. School & Education (/industries/school-education) — Academic ERPs, LMS course portals, attendance & batch management.
4. Medical & Doctors (/industries/medical-doctors) — Clinic/hospital management, appointments, patient records & billing.
5. E-Commerce (/industries/e-commerce) — Custom storefronts, inventory sync, fast mobile checkout & payment gateways.
6. B2B Platforms & Wholesale (/industries/b2b) — Distributor portals, tiered catalogs, bulk quoting & ERP sync.
7. B2C Platforms & Retail (/industries/b2c) — High-concurrency consumer web & mobile apps.
8. Hotels & Restaurants (/industries/hotels-restaurants) — Direct booking engines, table/room management, hospitality showcases.
9. Tours & Travel (/industries/tours-travel) — Itinerary builders, tour reservation engines & agency portals.
10. Jobs & Recruiters (/industries/jobs-recruiters) — Job boards, ATS pipelines & employer portals.
11. Food & Beverage (/industries/food-beverage) — Ordering systems, dispatch logistics & subscription commerce.
12. Health & Beauty (/industries/health-beauty) — Salon/clinic booking, memberships & D2C wellness commerce.
13. Jewelry & Luxury Fashion (/industries/jewelry-fashion) — Editorial luxury lookbooks, consultation booking & commerce.
14. Matrimonial (/industries/matrimonial) — Verified profiles, privacy-first matchmaking & subscriptions.
15. Community & Non-Profit (/industries/community-web-design) — Member portals, events & donor impact platforms.
16. News, Blogs & Publications (/industries/news-blogs-publications) — High-speed editorial CMS & reader subscriptions.

## 6. Project Enquiry & Engagement Process
- Visitors can start an enquiry directly inside XSearch (by clicking the project brief action or Contact Us) or email **spanyx.ai@gmail.com**.
- SPANYX responds personally within **24 hours** to review requirements, recommend a clear technical architecture, and scope milestones.
- Typical engagement flow: Discovery & Workflow Mapping -> UI/UX Architecture & Prototyping -> Full-Stack Iterative Engineering (with live preview links) -> Testing, Data Migration, Launch & Long-Term Support.

## 7. Frequently Asked Questions Across SPANYX Services
- **AI Agents**: Unlike basic scripted chatbots, SPANYX engineers autonomous agents connected to your databases, CRMs, WhatsApp Business, Slack, Google Workspace, and ERPs via RAG over internal documents, role-based access boundaries, and human-in-the-loop mobile approvals—with 100% ownership of all custom code and prompt pipelines.
- **SaaS Platforms**: Clients receive 100% codebase and IP ownership from day one. We architect isolated multi-tenant workspaces with RBAC (owner, admin, member), integrate Stripe and Razorpay (monthly/annual plans, free trials, per-seat or usage-based billing, GST/tax invoices), and build modular MVPs that scale smoothly.
- **ERP Solutions**: Unlike rigid off-the-shelf software with per-user licensing fees, SPANYX builds custom ERPs matching your exact daily workflows (batches, room occupancy, attendance, approvals), migrates existing Excel/CSV spreadsheets with one-click Excel/PDF exports, provides mobile-responsive manager approvals, and enforces Super Admin vs staff role permissions with audit logs.
- **Business Websites**: Custom-coded from scratch (never cheap templates) with sub-second mobile load times, direct WhatsApp and click-to-call inquiry routing, semantic SEO HTML + XML sitemaps + WebP/AVIF assets + strong Core Web Vitals, and simple CMS/admin controls for non-technical updates.
- **Scroll-Driven Animations**: Built with GPU-accelerated transforms, GSAP ScrollTrigger, and lazy-loaded media for locked 60fps performance and clean crawlable SEO HTML; tuned for natural iOS/Android touch scrolling without scroll hijacking; SPANYX can also optimize existing laggy animated websites.
- **Brand & Portfolio Websites**: High-resolution media converted to WebP/AVIF and fast-start MP4 streams pre-buffered ahead of scroll; effortless case study updates without code; tuned OpenGraph preview metadata for WhatsApp and LinkedIn executive sharing.
- **Web Applications**: Full-stack React/Next.js frontend + Node.js/Python backend, relational databases, encrypted authentication, role permissions, parameterized queries, automated backups, third-party API/AI integrations, and live staging preview links during milestone delivery.
- **Trading & FinTech Platforms**: Live stock/forex/crypto WebSocket price feeds and lag-free candlestick charts; combined academy/course portals with batch tracking (like TradeMax); automated market scanners and instant Telegram/email/in-app alerts; crisp light and dark financial modes with MFA-ready accounts and subscriptions.
`;
