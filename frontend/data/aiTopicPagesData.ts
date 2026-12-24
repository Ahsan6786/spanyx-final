export interface AiTopicCapability {
  id: string;
  label: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface AiTopicModelCard {
  badge: string;
  title: string;
  desc: string;
  items: string[];
}

export interface AiTopicStackLayer {
  id: string;
  label: string;
  title: string;
  summary: string;
  items: string[];
}

export interface AiTopicProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface AiTopicFaq {
  q: string;
  a: string;
}

export interface AiTopicPageContent {
  slug: string;
  eyebrow: string;
  heroHeadline: string;
  heroSub: string;
  explorerHeading: string;
  explorerIntro: string;
  capabilities: AiTopicCapability[];
  modelsHeading: string;
  modelsIntro: string;
  models: AiTopicModelCard[];
  stackHeading: string;
  stackIntro: string;
  stackLayers: AiTopicStackLayer[];
  processHeading: string;
  processIntro: string;
  processSteps: AiTopicProcessStep[];
  industriesHeading: string;
  industriesIntro: string;
  industries: { title: string; desc: string }[];
  faqs: AiTopicFaq[];
}

const SHARED_INDUSTRIES = [
  {
    title: 'FinTech & Banking',
    desc: 'Automated KYC/AML document verification, fraud anomaly scoring, and compliant client advisory workflows.',
  },
  {
    title: 'Healthcare & Life Sciences',
    desc: 'Patient triage assistants, clinical note summarization, and HIPAA-aligned medical knowledge retrieval.',
  },
  {
    title: 'Enterprise ERP & Supply Chain',
    desc: 'Demand forecasting, automated procurement approvals, invoice reconciliation, and vendor portals.',
  },
  {
    title: 'E-Commerce & Retail',
    desc: 'Conversational product discovery, semantic catalog search, order support automation, and churn prediction.',
  },
  {
    title: 'Real Estate & PropTech',
    desc: 'Instant lead qualification, automated property matching, lease abstraction, and multi-channel booking.',
  },
  {
    title: 'Education & EdTech',
    desc: 'Curriculum-grounded AI tutors, automated grading workflows, and admissions inquiry automation.',
  },
];

export const AI_TOPIC_PAGES: Record<string, AiTopicPageContent> = {
  'ai-development': {
    slug: 'ai-development',
    eyebrow: 'SpanyXAi — AI Development Services',
    heroHeadline: 'Custom AI Development Built for Enterprise Production',
    heroSub:
      'SPANYX engineers production-ready AI applications, custom machine learning models, RAG pipelines, and autonomous workflows designed for reliability, security, and full IP ownership.',
    explorerHeading: 'END-TO-END AI DEVELOPMENT CAPABILITIES',
    explorerIntro:
      'We bridge the gap between experimental prototypes and resilient production systems—embedding custom AI directly into your core software stack.',
    capabilities: [
      {
        id: 'custom-ml',
        label: 'Custom ML & Deep Learning',
        title: 'Custom Machine Learning & Predictive Engineering',
        description:
          'We train and deploy custom supervised, unsupervised, and time-series models tailored to your operational data for forecasting, anomaly detection, and decision intelligence.',
        deliverables: [
          'Feature engineering & clean data pipeline orchestration',
          'Demand, churn, and risk scoring models',
          'Automated drift monitoring & scheduled retraining',
        ],
      },
      {
        id: 'llm-rag',
        label: 'LLM & RAG Engineering',
        title: 'Enterprise LLM & Retrieval-Augmented Generation',
        description:
          'Ground frontier and open-weight language models in your verified corporate documents, databases, and internal wikis with strict citation accuracy and zero hallucination tolerance.',
        deliverables: [
          'Hybrid vector + keyword search with role-based permissions',
          'Document chunking, metadata tagging & citation verification',
          'Multi-provider routing across OpenAI, Anthropic, and Gemini',
        ],
      },
      {
        id: 'computer-vision',
        label: 'Computer Vision & OCR',
        title: 'Intelligent Document Processing & Vision Systems',
        description:
          'Automate extraction from scanned invoices, KYC IDs, shipping manifests, and inspection imagery with schema-validated OCR and visual classification pipelines.',
        deliverables: [
          'Structured JSON extraction from PDFs and scans',
          'Automated quality inspection & defect detection',
          'Confidence scoring with human-review escalation',
        ],
      },
      {
        id: 'legacy-integration',
        label: 'Legacy System Integration',
        title: 'AI Integration Into Existing ERP, CRM & Cloud Stacks',
        description:
          'Embed intelligence directly inside your existing Tally, SAP, Odoo, Salesforce, or custom PostgreSQL applications without disrupting daily operations.',
        deliverables: [
          'Typed REST & GraphQL microservice wrappers',
          'Event-driven webhooks and background job queues',
          'Zero-downtime rollout with audit logging',
        ],
      },
    ],
    modelsHeading: 'AI MODELS, FRAMEWORKS & COMPLIANCE STANDARDS',
    modelsIntro:
      'Every system is architected with open, modular foundations so you never face vendor lock-in.',
    models: [
      {
        badge: 'Foundation LLMs',
        title: 'Frontier & Open-Weight Models',
        desc: 'Best-fit model selection balancing reasoning depth, latency, and unit token economics.',
        items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini', 'Llama / Mistral'],
      },
      {
        badge: 'Orchestration',
        title: 'Agent & Pipeline Frameworks',
        desc: 'Deterministic state machines, tool schemas, and observable multi-step execution.',
        items: ['LangGraph', 'LlamaIndex', 'TypeScript SDKs', 'Python FastAPI'],
      },
      {
        badge: 'Compliance',
        title: 'Security & Governance Readiness',
        desc: 'Built from day one to align with global enterprise security and privacy controls.',
        items: ['ISO/IEC 42001', 'ISO/IEC 27001', 'SOC 2 Controls', 'HIPAA / GDPR'],
      },
    ],
    stackHeading: 'PRODUCTION AI ENGINEERING STACK',
    stackIntro:
      'A four-layer architecture engineered for predictable latency, strict data isolation, and maintainable code.',
    stackLayers: [
      {
        id: 'data',
        label: '01. Data & Ingestion',
        title: 'Clean Data Pipelines & Vector Indexing',
        summary: 'Automated ETL connectors sync your databases, documents, and APIs into permission-aware indexes.',
        items: ['PostgreSQL + pgvector', 'Hybrid BM25 + Dense Search', 'PII Redaction'],
      },
      {
        id: 'models',
        label: '02. Model & Routing',
        title: 'Multi-Model Gateway & Fine-Tuning',
        summary: 'Route simple queries to ultra-fast models and complex reasoning to frontier LLMs with automatic fallbacks.',
        items: ['Model Router', 'LoRA Fine-Tuning', 'Semantic Caching'],
      },
      {
        id: 'guardrails',
        label: '03. Guardrails & Evals',
        title: 'Automated Evaluation & Safety Gates',
        summary: 'Every release is validated against golden test sets for accuracy, latency, and prompt-injection defense.',
        items: ['Schema Validation', 'Prompt-Injection Defense', 'Regression Benchmarks'],
      },
      {
        id: 'ops',
        label: '04. MLOps & Cloud',
        title: 'Private VPC & Scalable Deployment',
        summary: 'Deploy inside your own AWS, GCP, or on-premise VPC with real-time cost and latency observability.',
        items: ['AWS / GCP VPC', 'Docker & Kubernetes', '100% Source IP Ownership'],
      },
    ],
    processHeading: 'OUR AI DEVELOPMENT METHODOLOGY',
    processIntro:
      'Structured delivery from technical discovery to production deployment in 8–24 weeks.',
    processSteps: [
      {
        step: '01',
        title: 'Discovery & Data Readiness',
        desc: 'Audit data sources, integration constraints, compliance boundaries, and high-ROI workflows.',
      },
      {
        step: '02',
        title: 'Architecture & Model Selection',
        desc: 'Design system blueprints, select optimal models, and establish measurable accuracy KPIs.',
      },
      {
        step: '03',
        title: 'Custom Build & Integration',
        desc: 'Develop RAG pipelines, custom models, and typed API integrations with your core software.',
      },
      {
        step: '04',
        title: 'Evaluation, Hardening & Launch',
        desc: 'Run automated eval suites, security reviews, and phased production rollouts with full monitoring.',
      },
    ],
    industriesHeading: 'INDUSTRIES WE TRANSFORM WITH CUSTOM AI',
    industriesIntro:
      'Tailored AI engineering built for regulated and high-volume sectors worldwide.',
    industries: SHARED_INDUSTRIES,
    faqs: [
      {
        q: 'How long does it take to build a custom AI application?',
        a: 'Focused AI workflows and RAG copilots typically launch in 6 to 10 weeks, while multi-system enterprise AI platforms take 12 to 24 weeks depending on data readiness and compliance scope.',
      },
      {
        q: 'How does SPANYX protect our proprietary enterprise data?',
        a: 'We deploy inside your private cloud or VPC, enforce role-based access controls on vector indexes, use zero-data-retention model endpoints, and align with ISO 27001, SOC 2, GDPR, and HIPAA practices.',
      },
      {
        q: 'Do we own the source code and fine-tuned models?',
        a: 'Yes. Every SPANYX engagement includes 100% client ownership of all custom source code, prompts, evaluation harnesses, and fine-tuned model weights.',
      },
      {
        q: 'Can you integrate AI into our existing ERP or CRM?',
        a: 'Yes. We connect cleanly with Odoo, SAP, Tally, Salesforce, HubSpot, and custom PostgreSQL/Node.js systems via secure REST and GraphQL APIs.',
      },
    ],
  },

  'ai-consulting': {
    slug: 'ai-consulting',
    eyebrow: 'SpanyXAi — AI Consulting Services',
    heroHeadline: 'Strategic AI Consulting That Turns Roadmaps Into ROI',
    heroSub:
      'SPANYX partners with executive and engineering leaders to audit data readiness, prioritize high-impact AI use cases, design vendor-neutral architectures, and establish enterprise AI governance.',
    explorerHeading: 'AI CONSULTING & ADVISORY SERVICES',
    explorerIntro:
      'We eliminate guesswork—helping you invest only in AI initiatives with verifiable operational and financial returns.',
    capabilities: [
      {
        id: 'readiness',
        label: 'AI Readiness & Data Audits',
        title: 'Comprehensive Data & Infrastructure Readiness Assessment',
        description:
          'We evaluate 20+ data dependencies—quality, accessibility, lineage, and security constraints—before writing a single line of model code.',
        deliverables: [
          'Data quality & pipeline gap analysis',
          'Infrastructure & latency bottleneck audit',
          'Build-vs-buy cost and TCO modeling',
        ],
      },
      {
        id: 'use-cases',
        label: 'Use Case Prioritization',
        title: 'ROI-Ranked AI Use Case & Business Case Mapping',
        description:
          'Filter competing AI ideas through a structured feasibility and financial impact matrix so your first release delivers measurable board-level value.',
        deliverables: [
          'Scored opportunity matrix across departments',
          'One-page executive business cases with KPIs',
          '90-day pilot-to-production roadmap',
        ],
      },
      {
        id: 'architecture',
        label: 'Vendor-Neutral Architecture',
        title: 'Modular Architecture & Model Selection Blueprints',
        description:
          'Avoid costly vendor lock-in with clean abstraction layers that let your team switch seamlessly across OpenAI, Anthropic, Gemini, and self-hosted open models.',
        deliverables: [
          'Reference architecture diagrams & API contracts',
          'Token economics & cloud cost projections',
          'Security & VPC deployment specifications',
        ],
      },
      {
        id: 'governance',
        label: 'AI Governance & Risk',
        title: 'Enterprise AI Governance & Compliance Frameworks',
        description:
          'Establish practical acceptable-use policies, risk-tiering, PII tagging, and human-in-the-loop approval gates that accelerate safe adoption.',
        deliverables: [
          'Risk-tiering framework & approval workflows',
          'Alignment with NIST AI RMF, GDPR, HIPAA & ISO 42001',
          'Shadow-AI mitigation & audit logging standards',
        ],
      },
    ],
    modelsHeading: 'FRAMEWORKS & STANDARDS WE ADVISE ON',
    modelsIntro:
      'Vendor-neutral technology evaluation across frontier models, orchestration layers, and global compliance standards.',
    models: [
      {
        badge: 'Model Strategy',
        title: 'Multi-Provider Model Evaluation',
        desc: 'Benchmark accuracy, latency, and cost across commercial and open-weight models.',
        items: ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'Self-Hosted Open LLMs'],
      },
      {
        badge: 'Risk & Compliance',
        title: 'Regulatory & Risk Frameworks',
        desc: 'Practical governance controls mapped to your industry and regional mandates.',
        items: ['NIST AI RMF', 'ISO/IEC 42001', 'GDPR & CCPA', 'HIPAA / PCI DSS'],
      },
      {
        badge: 'ROI & KPIs',
        title: 'Operational Value Metrics',
        desc: 'Board-ready KPIs tied to cycle time, containment rate, and revenue impact.',
        items: ['Unit Economics', 'Accuracy Benchmarks', 'Latency SLAs', 'Adoption Tracking'],
      },
    ],
    stackHeading: 'FOUR-STAGE ADVISORY FRAMEWORK',
    stackIntro:
      'A structured consulting cadence designed to cut technology selection time by up to 40% while eliminating dead-end pilots.',
    stackLayers: [
      {
        id: 'discover',
        label: '01. Discover',
        title: 'Stakeholder Workshops & Workflow Mapping',
        summary: 'Shadow key teams to uncover manual bottlenecks, data silos, and high-frequency decision loops.',
        items: ['Executive Alignment', 'Process Bottleneck Audit', 'Data Inventory'],
      },
      {
        id: 'evaluate',
        label: '02. Evaluate',
        title: 'Technical Feasibility & Model Benchmarking',
        summary: 'Test candidate models on real anonymized samples from your business to validate accuracy before committing.',
        items: ['Benchmark Dataset', 'Cost Simulation', 'Latency Testing'],
      },
      {
        id: 'govern',
        label: '03. Govern',
        title: 'Security, Privacy & Risk Controls',
        summary: 'Define role permissions, PII masking, and human-approval thresholds for every AI touchpoint.',
        items: ['Risk Tiering', 'Access Policies', 'Compliance Mapping'],
      },
      {
        id: 'execute',
        label: '04. Execute',
        title: 'Phased Implementation Roadmap',
        summary: 'Deliver a sprint-by-sprint engineering plan with clear milestones, team structure, and ROI checkpoints.',
        items: ['Milestone Plan', 'Architecture Specs', 'PoC Execution'],
      },
    ],
    processHeading: 'HOW OUR CONSULTING ENGAGEMENTS WORK',
    processIntro:
      'Clear deliverables at every stage—from initial assessment to production handoff.',
    processSteps: [
      {
        step: '01',
        title: 'Executive & Tech Discovery',
        desc: 'Align business goals, existing systems, and regulatory constraints.',
      },
      {
        step: '02',
        title: 'Data & Architecture Audit',
        desc: 'Inspect data quality, APIs, and security readiness across core repositories.',
      },
      {
        step: '03',
        title: 'Prototype & Benchmark',
        desc: 'Validate top use cases with rapid, measurable proof-of-concepts.',
      },
      {
        step: '04',
        title: 'Roadmap & Governance Handoff',
        desc: 'Deliver complete blueprints, TCO models, and governance playbooks.',
      },
    ],
    industriesHeading: 'SECTORS WE ADVISE GLOBALLY',
    industriesIntro:
      'Trusted AI strategy for regulated enterprises, SaaS leaders, and institutional teams.',
    industries: SHARED_INDUSTRIES,
    faqs: [
      {
        q: 'How do you prevent AI vendor lock-in?',
        a: 'We design modular gateway abstractions and open vector/orchestration layers so you can swap underlying LLM providers—or move to self-hosted models—without rewriting your core application.',
      },
      {
        q: 'How do we measure the ROI of an AI consulting engagement?',
        a: 'Before implementation begins, we define concrete operational KPIs such as ticket containment rate, hours saved per workflow, error reduction, and unit token cost against baseline operations.',
      },
      {
        q: 'Can SPANYX also build the systems recommended in the roadmap?',
        a: 'Yes. Our consulting blueprints are written by the same senior engineers who build and ship production AI platforms, ensuring seamless transition from strategy to engineering.',
      },
      {
        q: 'Do you help with AI compliance for healthcare and finance?',
        a: 'Yes. Our governance frameworks explicitly address HIPAA, PCI DSS, GDPR, SOC 2, and NIST AI RMF controls from day one.',
      },
    ],
  },

  'ai-chatbot-development': {
    slug: 'ai-chatbot-development',
    eyebrow: 'SpanyXAi — Conversational AI & Chatbot Development',
    heroHeadline: 'Enterprise AI Chatbots That Resolve, Book & Convert',
    heroSub:
      'Move beyond rigid scripted bots. SPANYX builds context-aware conversational AI assistants integrated with your CRM, ERP, WhatsApp, and web apps to automate support and qualify leads 24/7.',
    explorerHeading: 'CONVERSATIONAL AI & CHATBOT SOLUTIONS',
    explorerIntro:
      'Intelligent assistants grounded in your verified knowledge base and connected directly to live business actions.',
    capabilities: [
      {
        id: 'support-bots',
        label: 'Omnichannel Support AI',
        title: '24/7 Grounded Customer Support Assistants',
        description:
          'Resolve tier-1 and tier-2 customer inquiries instantly across Web Chat, WhatsApp, iOS, and Android with verified knowledge-base citations and seamless human agent handoff.',
        deliverables: [
          'RAG-grounded answers with zero policy hallucination',
          'Multilingual support across English, Arabic, Hindi & European languages',
          'Full transcript & sentiment handoff to live support desks',
        ],
      },
      {
        id: 'sales-qualification',
        label: 'Lead Qualification & Booking',
        title: 'Conversational Sales & Appointment Assistants',
        description:
          'Engage inbound visitors naturally, qualify budget and requirements, book calendar slots automatically, and sync structured lead records straight into your CRM.',
        deliverables: [
          'Automated lead scoring & CRM enrichment',
          'Real-time calendar & demo scheduling',
          'Custom product & service recommendations',
        ],
      },
      {
        id: 'transactional',
        label: 'Transactional & ERP Bots',
        title: 'Action-Taking Bots Connected to Backend Systems',
        description:
          'Go beyond Q&A—let authenticated users check order status, download invoices, trigger refunds, or query internal ERP metrics directly inside chat.',
        deliverables: [
          'OAuth / OTP authenticated user sessions',
          'Live order, shipment & billing API lookups',
          'Strict role-based action permissions',
        ],
      },
      {
        id: 'voice-ai',
        label: 'Voice & Internal Copilots',
        title: 'Voice-Enabled Assistants & Employee Helpdesks',
        description:
          'Deploy low-latency speech-to-speech support lines or internal Slack/Teams copilots for HR, IT, and operations teams.',
        deliverables: [
          'Low-latency ASR & natural TTS voice pipelines',
          'Internal HR policy & IT ticket deflection',
          'Automated ticket creation in Jira / Zendesk',
        ],
      },
    ],
    modelsHeading: 'CONVERSATIONAL AI STACK & CHANNELS',
    modelsIntro:
      'Engineered for sub-second response streaming, omnichannel consistency, and enterprise security.',
    models: [
      {
        badge: 'NLP & LLMs',
        title: 'Intent, Context & Memory',
        desc: 'Combines semantic intent routing with verified RAG retrieval and session memory.',
        items: ['Streaming LLMs', 'Hybrid RAG', 'Sentiment Detection', 'Guardrail Filters'],
      },
      {
        badge: 'Channels',
        title: 'Omnichannel Deployment',
        desc: 'One unified conversational brain across every customer touchpoint.',
        items: ['Web Widget', 'WhatsApp Business API', 'iOS & Android SDK', 'Slack / Teams'],
      },
      {
        badge: 'Integrations',
        title: 'Live Business Actions',
        desc: 'Direct, permissioned hooks into your operational tools and payment flows.',
        items: ['HubSpot / Salesforce', 'Odoo / ERPNext', 'Razorpay / Stripe', 'Zendesk / Freshdesk'],
      },
    ],
    stackHeading: 'CHATBOT ARCHITECTURE LAYERS',
    stackIntro:
      'Designed to prevent off-topic drift, enforce tone consistency, and escalate gracefully to human teams.',
    stackLayers: [
      {
        id: 'channel',
        label: '01. Channel Gateway',
        title: 'Unified Web, Mobile & WhatsApp Messaging',
        summary: 'Normalize incoming text, attachments, and voice notes across all user channels with sub-second streaming.',
        items: ['WebSocket Streaming', 'WhatsApp Webhook', 'Session Persistence'],
      },
      {
        id: 'nlu',
        label: '02. Intent & RAG',
        title: 'Context Retrieval & Grounded Reasoning',
        summary: 'Fetch verified product docs, pricing rules, and order records before generating any response.',
        items: ['Vector Knowledge Base', 'Citation Checks', 'Language Detection'],
      },
      {
        id: 'actions',
        label: '03. Tool Execution',
        title: 'Authenticated Backend API Actions',
        summary: 'Execute schema-validated CRM updates, bookings, and lookups with confirmation prompts.',
        items: ['CRM Sync', 'Calendar Booking', 'Order Status API'],
      },
      {
        id: 'handoff',
        label: '04. Human Handoff',
        title: 'Smart Escalation & Analytics',
        summary: 'Transfer complex or sensitive conversations to human agents with full AI-summarized context.',
        items: ['Live Agent Transfer', 'Containment Metrics', 'CSAT Tracking'],
      },
    ],
    processHeading: 'CHATBOT DELIVERY LIFECYCLE',
    processIntro:
      'From conversation design to live omnichannel launch in 4–8 weeks.',
    processSteps: [
      {
        step: '01',
        title: 'Use Case & KPI Scoping',
        desc: 'Define target intents, containment goals, and escalation rules.',
      },
      {
        step: '02',
        title: 'Conversation & UX Design',
        desc: 'Design natural dialog flows, fallback handling, and brand tone.',
      },
      {
        step: '03',
        title: 'RAG & API Integration',
        desc: 'Connect knowledge bases, CRM/ERP APIs, and WhatsApp or web widgets.',
      },
      {
        step: '04',
        title: 'QA Testing & Continuous Tuning',
        desc: 'Test edge cases, latency, and safety guardrails before launch.',
      },
    ],
    industriesHeading: 'INDUSTRIES USING SPANYX CONVERSATIONAL AI',
    industriesIntro:
      'High-containment, compliant assistants tailored to your domain workflows.',
    industries: SHARED_INDUSTRIES,
    faqs: [
      {
        q: 'How is an AI chatbot different from a traditional rule-based chatbot?',
        a: 'Rule-based bots follow rigid decision trees and break on unexpected phrasing. Conversational AI understands intent, context, and multi-part questions using LLMs and RAG, and can take real actions in your CRM or ERP.',
      },
      {
        q: 'Can the chatbot integrate with WhatsApp and our existing mobile app?',
        a: 'Yes. We deploy a single unified AI backend connected simultaneously to your website, WhatsApp Business API, and native iOS/Android applications.',
      },
      {
        q: 'How do you stop the chatbot from making up wrong answers?',
        a: 'Every factual response is grounded in your approved knowledge base via Retrieval-Augmented Generation (RAG) with strict system guardrails and automatic fallback to human support when confidence is low.',
      },
      {
        q: 'Can a human agent take over the conversation anytime?',
        a: 'Yes. Our chatbots support instant human handoff triggered by user request, sentiment detection, or high-value lead rules, passing the full summary to your support team.',
      },
    ],
  },

  'generative-ai-development': {
    slug: 'generative-ai-development',
    eyebrow: 'SpanyXAi — Generative AI Development',
    heroHeadline: 'Production Generative AI Systems Engineered for Real Work',
    heroSub:
      'Go beyond standalone chat demos. SPANYX builds custom generative AI pipelines, fine-tuned LLMs, and enterprise RAG architectures that automate document workflows, search, and content operations.',
    explorerHeading: 'GENERATIVE AI DEVELOPMENT SERVICES',
    explorerIntro:
      'Custom GenAI applications engineered with verifiable grounding, predictable token costs, and enterprise security.',
    capabilities: [
      {
        id: 'rag-systems',
        label: 'Enterprise RAG Pipelines',
        title: 'High-Accuracy Retrieval-Augmented Generation',
        description:
          'Connect LLMs dynamically to SharePoint, Notion, PostgreSQL, PDFs, and internal wikis so teams get instant, source-cited answers without costly model retraining.',
        deliverables: [
          'Document parsing for complex PDFs, tables & scans',
          'Access-controlled retrieval respecting user roles',
          'Inline source citations & hallucination filtering',
        ],
      },
      {
        id: 'fine-tuning',
        label: 'Custom LLM Fine-Tuning',
        title: 'Domain-Specific Model Fine-Tuning & Distillation',
        description:
          'Train compact or frontier models on your proprietary datasets to master specialized legal, clinical, financial, or brand formatting requirements.',
        deliverables: [
          'Dataset curation, cleaning & synthetic augmentation',
          'LoRA / QLoRA fine-tuning & evaluation benchmarks',
          'Distilled small models for low-latency, low-cost inference',
        ],
      },
      {
        id: 'doc-automation',
        label: 'Document & Proposal AI',
        title: 'Automated Drafting, Summarization & Extraction',
        description:
          'Generate compliance-checked contracts, RFP responses, clinical summaries, and structured JSON reports directly from multi-source enterprise inputs.',
        deliverables: [
          'Template-driven document generation pipelines',
          'Multi-document comparison & clause risk flagging',
          'Export to PDF, DOCX, and ERP records',
        ],
      },
      {
        id: 'multimodal',
        label: 'Multimodal & Copilots',
        title: 'Embedded Product Copilots & Multimodal AI',
        description:
          'Embed natural-language query, speech transcription, and visual analysis capabilities directly inside your SaaS product or internal dashboard.',
        deliverables: [
          'Natural-language-to-SQL & analytics copilots',
          'Audio transcription & meeting action extraction',
          'Image/document classification & tagging',
        ],
      },
    ],
    modelsHeading: 'RAG VS. FINE-TUNING & MODEL ECOSYSTEM',
    modelsIntro:
      'We help you combine RAG, fine-tuning, and prompt engineering for the best accuracy-to-cost ratio.',
    models: [
      {
        badge: 'RAG Architecture',
        title: 'Dynamic Knowledge Grounding',
        desc: 'Best for fast-changing facts, policies, catalogs, and auditable source citations.',
        items: ['Hybrid Vector Search', 'Re-Ranking Models', 'Live DB Sync', 'Zero Retraining Cost'],
      },
      {
        badge: 'Fine-Tuning',
        title: 'Specialized Behavior & Tone',
        desc: 'Best for strict output schemas, domain jargon, and high-volume cost optimization.',
        items: ['LoRA Adapters', 'Structured JSON Output', 'Domain Syntax', 'Model Distillation'],
      },
      {
        badge: 'Safety & IP',
        title: 'Enterprise Privacy Controls',
        desc: 'Private inference endpoints ensuring your prompts and data never train public models.',
        items: ['Private VPC Hosting', 'Zero-Retention APIs', 'PII Masking', 'Audit Trails'],
      },
    ],
    stackHeading: 'GENERATIVE AI ARCHITECTURE STACK',
    stackIntro:
      'Modular engineering from document ingestion to production observability.',
    stackLayers: [
      {
        id: 'ingest',
        label: '01. Ingestion',
        title: 'Multimodal Parsing & Chunking',
        summary: 'Extract clean text, tables, and metadata from PDFs, DOCX, HTML, and SQL databases.',
        items: ['Table-Aware Parsing', 'Semantic Chunking', 'Incremental Sync'],
      },
      {
        id: 'retrieve',
        label: '02. Retrieval',
        title: 'Hybrid Search & Permission Filtering',
        summary: 'Combine dense embeddings with keyword matching and user-level access control lists.',
        items: ['pgvector / Qdrant', 'Cross-Encoder Rerank', 'RBAC Filters'],
      },
      {
        id: 'generate',
        label: '03. Generation',
        title: 'Prompt Orchestration & Fine-Tuned Models',
        summary: 'Execute structured generation with streaming responses and automatic model fallbacks.',
        items: ['JSON Schema Enforcement', 'Streaming SSE', 'Prompt Versioning'],
      },
      {
        id: 'evaluate',
        label: '04. Evaluation',
        title: 'Groundedness & Cost Telemetry',
        summary: 'Continuously measure faithfulness, relevance, latency, and per-request token cost.',
        items: ['Faithfulness Checks', 'Token Budgeting', 'Human Feedback Loop'],
      },
    ],
    processHeading: 'GENERATIVE AI DELIVERY PROCESS',
    processIntro:
      'From validated prototype to hardened enterprise deployment.',
    processSteps: [
      {
        step: '01',
        title: 'Data & Use-Case Alignment',
        desc: 'Identify high-value workflows and determine RAG, fine-tuning, or hybrid architecture.',
      },
      {
        step: '02',
        title: 'Pipeline & Index Engineering',
        desc: 'Build clean ingestion, chunking, and permission-aware retrieval pipelines.',
      },
      {
        step: '03',
        title: 'Application & UI Integration',
        desc: 'Embed streaming GenAI copilots seamlessly into your web, mobile, or ERP interfaces.',
      },
      {
        step: '04',
        title: 'Eval Harness & Production Scale',
        desc: 'Validate accuracy against golden datasets and deploy with full cost observability.',
      },
    ],
    industriesHeading: 'GENERATIVE AI ACROSS INDUSTRIES',
    industriesIntro:
      'Production GenAI workflows tailored for speed, compliance, and accuracy.',
    industries: SHARED_INDUSTRIES,
    faqs: [
      {
        q: 'Should we choose RAG or LLM fine-tuning?',
        a: 'Choose RAG when your model needs up-to-date, verifiable facts from internal documents or databases. Choose fine-tuning when you need a specific style, domain syntax, or compact model efficiency. Many enterprise systems combine both.',
      },
      {
        q: 'Will our company data be used to train public AI models?',
        a: 'No. We use enterprise zero-retention APIs or deploy open-weight models inside your private cloud VPC so your proprietary data never leaves your control.',
      },
      {
        q: 'How do you control generative AI hallucinations?',
        a: 'We pair hybrid RAG retrieval with strict citation requirements, schema validation, and automated groundedness checks that flag unsupported claims before display.',
      },
      {
        q: 'How do you keep token and cloud costs predictable at scale?',
        a: 'Through semantic caching, model tiering (routing routine tasks to fast lightweight models), prompt compression, and per-tenant usage quotas.',
      },
    ],
  },

  'generative-ai-consulting': {
    slug: 'generative-ai-consulting',
    eyebrow: 'SpanyXAi — Generative AI Consulting',
    heroHeadline: 'Enterprise Generative AI Strategy, Governance & Scale',
    heroSub:
      'Turn GenAI experimentation into governed production value. SPANYX helps leadership teams prioritize high-ROI GenAI use cases, design secure RAG architectures, and embed practical AI governance.',
    explorerHeading: 'GENERATIVE AI CONSULTING PILLARS',
    explorerIntro:
      'Clear ownership, measurable business cases, and compliance-ready governance that accelerate rather than slow delivery.',
    capabilities: [
      {
        id: 'genai-roadmap',
        label: 'Enterprise GenAI Strategy',
        title: 'Sequenced GenAI Roadmaps & Business Cases',
        description:
          'We evaluate readiness across 20+ data dependencies and distill shortlisted GenAI initiatives into clear one-page business cases with target users, metrics, and timelines.',
        deliverables: [
          'Department-by-department GenAI opportunity scoring',
          'Build vs. buy vs. fine-tune decision matrix',
          'Phased 90-day & 12-month implementation roadmap',
        ],
      },
      {
        id: 'governance-policy',
        label: 'GenAI Governance & Policy',
        title: 'Actionable AI Governance Without Bottlenecks',
        description:
          'Governance only slows teams down when ownership is ambiguous. We establish clear approval tiers, automated PII checks, and enforceable guardrails inside your CI/CD pipelines.',
        deliverables: [
          'Enterprise AI acceptable-use & data-handling policies',
          'Automated PII redaction & shadow-IT controls',
          'Tiered human-review vs. autonomous approval rules',
        ],
      },
      {
        id: 'model-economics',
        label: 'Model & Cost Architecture',
        title: 'Foundation Model Selection & TCO Optimization',
        description:
          'Compare commercial APIs and self-hosted open models across accuracy, latency, data residency, and long-term unit economics.',
        deliverables: [
          'Head-to-head model benchmarks on your real tasks',
          'Token volume & GPU infrastructure cost forecasting',
          'Multi-model fallback & caching architecture',
        ],
      },
      {
        id: 'pilot-to-prod',
        label: 'Pilot-to-Production Rescue',
        title: 'Scaling Stalled GenAI Pilots Into Core Systems',
        description:
          'Fix isolated proofs-of-concept that failed to launch by designing production RAG connectors, evaluation harnesses, and user-adoption workflows.',
        deliverables: [
          'Root-cause audit of existing GenAI prototypes',
          'Production integration plan for CRM, ERP & data lakes',
          'Automated evaluation & regression testing setup',
        ],
      },
    ],
    modelsHeading: 'GOVERNANCE & ARCHITECTURE STANDARDS',
    modelsIntro:
      'Aligning rapid GenAI innovation with global regulatory, security, and operational standards.',
    models: [
      {
        badge: 'Regulations',
        title: 'Global Compliance Alignment',
        desc: 'Structured controls mapped to regional privacy and AI risk mandates.',
        items: ['GDPR & CCPA', 'HIPAA', 'NIST AI RMF', 'EU AI Act Readiness'],
      },
      {
        badge: 'Security',
        title: 'LLM Threat & Data Defense',
        desc: 'Proactive guardrails against data leakage and adversarial inputs.',
        items: ['Prompt-Injection Defense', 'PII Tagging', 'Zero-Retention APIs', 'RBAC Indexing'],
      },
      {
        badge: 'Velocity',
        title: 'Governance Inside Pipelines',
        desc: 'Automated policy checks integrated directly into engineering workflows.',
        items: ['CI/CD Eval Gates', 'Clear Role Ownership', 'Audit Logging', 'Cost Guardrails'],
      },
    ],
    stackHeading: 'GENAI GOVERNANCE & STRATEGY FRAMEWORK',
    stackIntro:
      'Four practical pillars that take organizations from ad-hoc AI usage to governed enterprise scale.',
    stackLayers: [
      {
        id: 'assess',
        label: '01. Assess',
        title: 'Readiness, Data & Shadow-AI Audit',
        summary: 'Map current AI usage, data sensitivity, and integration readiness across business units.',
        items: ['Data Dependency Audit', 'Shadow-AI Discovery', 'Security Baseline'],
      },
      {
        id: 'prioritize',
        label: '02. Prioritize',
        title: 'High-Impact Use Case Selection',
        summary: 'Rank initiatives by ROI, technical feasibility, and time-to-value.',
        items: ['ROI Modeling', 'Executive Business Cases', 'KPI Definitions'],
      },
      {
        id: 'govern',
        label: '03. Govern',
        title: 'Policies, Guardrails & Ownership',
        summary: 'Assign clear risk tiers, data boundaries, and human-in-the-loop sign-off rules.',
        items: ['Risk Tiering', 'Policy Playbook', 'Compliance Sign-Off'],
      },
      {
        id: 'scale',
        label: '04. Scale',
        title: 'Production Architecture & Enablement',
        summary: 'Guide engineering teams from pilot to resilient, monitored multi-team adoption.',
        items: ['Reference Architecture', 'Eval Benchmarks', 'Team Enablement'],
      },
    ],
    processHeading: 'CONSULTING ENGAGEMENT TIMELINE',
    processIntro:
      'Focused advisory sprints designed for clarity and rapid execution.',
    processSteps: [
      {
        step: '01',
        title: 'Discovery & Risk Mapping',
        desc: 'Interview business and tech leads to map goals, workflows, and compliance obligations.',
      },
      {
        step: '02',
        title: 'Model & Architecture Selection',
        desc: 'Benchmark candidate models and design secure RAG/agent integration blueprints.',
      },
      {
        step: '03',
        title: 'Governance Framework Design',
        desc: 'Establish enforceable policies, PII controls, and approval workflows.',
      },
      {
        step: '04',
        title: 'Roadmap & Pilot Launch',
        desc: 'Deliver prioritized execution plans and support initial production rollout.',
      },
    ],
    industriesHeading: 'REGULATED & ENTERPRISE SECTORS',
    industriesIntro:
      'Practical GenAI consulting built for organizations where accuracy and compliance matter.',
    industries: SHARED_INDUSTRIES,
    faqs: [
      {
        q: 'Why do so many enterprise generative AI pilots fail to reach production?',
        a: 'Most pilots stall because they are built as isolated demos disconnected from live ERP/CRM data, lack automated evaluation benchmarks, or omit clear security and governance ownership.',
      },
      {
        q: 'How can AI governance avoid slowing down our engineering teams?',
        a: 'By embedding automated PII checks, model access rules, and evaluation gates directly into the CI/CD pipeline and pre-defining which low-risk workflows can ship autonomously.',
      },
      {
        q: 'What compliance standards do your GenAI consulting frameworks cover?',
        a: 'We align architectures and governance policies with GDPR, HIPAA, CCPA/CPRA, SOC 2, ISO/IEC 42001, and the NIST AI Risk Management Framework.',
      },
      {
        q: 'How do you help us estimate GenAI infrastructure and token costs?',
        a: 'We model expected request volumes, average context sizes, caching hit rates, and model tiering to project realistic monthly operating costs before full-scale rollout.',
      },
    ],
  },

  'agentic-ai': {
    slug: 'agentic-ai',
    eyebrow: 'SpanyXAi — Agentic AI & Multi-Agent Systems',
    heroHeadline: 'Autonomous Agentic AI Built With Bounded Control',
    heroSub:
      'SPANYX architects multi-agent AI systems that perceive operational context, reason across complex goals, call enterprise APIs, and execute multi-step workflows with full observability and human oversight.',
    explorerHeading: 'AGENTIC AI & MULTI-AGENT CAPABILITIES',
    explorerIntro:
      'Purpose-built autonomous agents that coordinate across departments while remaining observable, reversible, and accountable.',
    capabilities: [
      {
        id: 'multi-agent',
        label: 'Multi-Agent Orchestration',
        title: 'Coordinated Specialized Agent Swarms',
        description:
          'Deploy specialized agents for data retrieval, compliance verification, drafting, and execution—communicating through structured state graphs to complete complex cross-department tasks.',
        deliverables: [
          'Role-specialized agents with shared persistent memory',
          'Deterministic routing & exception recovery loops',
          'Parallel task execution across APIs & databases',
        ],
      },
      {
        id: 'tool-calling',
        label: 'Enterprise Tool & API Execution',
        title: 'Schema-Validated Tool Calling Across Core Software',
        description:
          'Give agents safe, typed access to update CRM records, reconcile ERP invoices, trigger procurement approvals, and query live analytics databases.',
        deliverables: [
          'Strict JSON schema contracts for every tool call',
          'Idempotent execution & rollback safeguards',
          'Model Context Protocol (MCP) & REST/GraphQL connectors',
        ],
      },
      {
        id: 'hitl-governance',
        label: 'Bounded Autonomy & HITL',
        title: 'Human-in-the-Loop Approvals & Auditability',
        description:
          'Keep humans firmly in control of high-stakes decisions with configurable confidence thresholds, Slack/dashboard approval gates, and immutable action logs.',
        deliverables: [
          'Approval gates for financial or customer-facing actions',
          'Step-by-step reasoning & tool-call audit trails',
          'Role-based IAM permissions per agent identity',
        ],
      },
      {
        id: 'rpa-modernization',
        label: 'Intelligent Process Automation',
        title: 'Replacing Brittle RPA With Adaptive AI Agents',
        description:
          'Upgrade fragile screen-scraping scripts to resilient AI agents that handle unstructured emails, varying PDF layouts, and dynamic exceptions automatically.',
        deliverables: [
          'Unstructured email, PDF & ticket triage automation',
          'Cross-system reconciliation without brittle UI selectors',
          'Real-time SLA monitoring & escalation alerts',
        ],
      },
    ],
    modelsHeading: '6-LAYER AGENTIC AI ARCHITECTURE',
    modelsIntro:
      'Every autonomous system SPANYX builds is grounded in six clearly separated engineering layers.',
    models: [
      {
        badge: 'Orchestration & Memory',
        title: 'Planning, State & Context',
        desc: 'LangGraph state machines and persistent memory tracking multi-step goals and past decisions.',
        items: ['LangGraph / CrewAI', 'State Checkpointing', 'Short & Long-Term Memory', 'Retry Policies'],
      },
      {
        badge: 'Perception & Tooling',
        title: 'RAG & Enterprise Connectors',
        desc: 'Unified data retrieval paired with typed API hooks into your CRM, ERP, and cloud tools.',
        items: ['MCP Servers', 'Enterprise RAG', 'Typed Tool Schemas', 'Webhook Triggers'],
      },
      {
        badge: 'Governance',
        title: 'Safety, IAM & Compliance',
        desc: 'Bounded authority ensuring every agent action is observable, reversible, and compliant.',
        items: ['HITL Approvals', 'SOC 2 / ISO 42001', 'Prompt-Injection Guard', 'Immutable Audit Logs'],
      },
    ],
    stackHeading: 'AGENTIC SYSTEM ARCHITECTURE STACK',
    stackIntro:
      'Built so autonomy never becomes a black box—every step is traceable and testable.',
    stackLayers: [
      {
        id: 'experience',
        label: '01. Experience',
        title: 'Dashboards, Chat & Event Triggers',
        summary: 'Initiate agent workflows from web portals, Slack/Teams, scheduled jobs, or incoming webhooks.',
        items: ['Operator Console', 'Approval Queue UI', 'Webhook Triggers'],
      },
      {
        id: 'orchestrator',
        label: '02. Orchestrator',
        title: 'Task Planners & Multi-Agent Graphs',
        summary: 'Decompose macro goals into deterministic sub-tasks with bounded loops and timeout guards.',
        items: ['State Graphs', 'Supervisor Agents', 'Loop & Budget Caps'],
      },
      {
        id: 'tools',
        label: '03. Data & Tools',
        title: 'RAG Context & Authenticated APIs',
        summary: 'Read verified enterprise records and execute permissioned writes across business systems.',
        items: ['CRM / ERP Tools', 'Vector Memory', 'Schema Validation'],
      },
      {
        id: 'governance',
        label: '04. Governance',
        title: 'Guardrails, HITL & Audit Trails',
        summary: 'Enforce policy checks, human sign-off on sensitive actions, and full replayable traces.',
        items: ['IAM Scoping', 'Human Escalation', 'Trace Replay'],
      },
    ],
    processHeading: 'AGENTIC AI DELIVERY PROCESS',
    processIntro:
      'From workflow mapping to production-hardened autonomous operations in 8–24 weeks.',
    processSteps: [
      {
        step: '01',
        title: 'Workflow & Authority Scoping',
        desc: 'Define what agents can do autonomously vs. where human approval is mandatory.',
      },
      {
        step: '02',
        title: 'Tooling & Memory Design',
        desc: 'Build typed API connectors, RAG indexes, and persistent state schemas.',
      },
      {
        step: '03',
        title: 'Agent Graph & Guardrail Build',
        desc: 'Implement multi-agent orchestration with loop caps, fallbacks, and safety filters.',
      },
      {
        step: '04',
        title: 'Simulation, Eval & Rollout',
        desc: 'Stress-test edge cases in sandboxed environments before phased production launch.',
      },
    ],
    industriesHeading: 'AGENTIC AI ACROSS ENTERPRISE SECTORS',
    industriesIntro:
      'Autonomous workflows engineered for high-reliability business operations.',
    industries: SHARED_INDUSTRIES,
    faqs: [
      {
        q: 'How do multi-agent systems coordinate complex workflows?',
        a: 'Using structured state-graph orchestration (such as LangGraph), specialized agents handle distinct roles—like retrieval, validation, execution, and review—sharing context via persistent memory while passing tasks cleanly.',
      },
      {
        q: 'How do you keep autonomous AI agents safe in live production?',
        a: 'We enforce bounded autonomy: strict IAM permissions per agent, JSON-schema-validated tool calls, loop and spend caps, human-in-the-loop approval gates for sensitive actions, and full audit logging.',
      },
      {
        q: 'How is Agentic AI different from traditional RPA or chatbots?',
        a: 'Chatbots only answer prompts and RPA breaks when UI layouts change. Agentic AI reasons over unstructured inputs, adapts to exceptions, and calls backend APIs directly to complete end-to-end tasks.',
      },
      {
        q: 'What compliance frameworks can SPANYX agentic systems support?',
        a: 'Our architectures are designed to align with SOC 2, ISO/IEC 27001, ISO/IEC 42001, NIST AI RMF, GDPR, HIPAA, and PCI DSS requirements.',
      },
    ],
  },
};

export function getAiTopicPageContent(slug: string): AiTopicPageContent | undefined {
  return AI_TOPIC_PAGES[slug];
}
