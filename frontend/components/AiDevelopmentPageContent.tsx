'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import DynamicIslandNav from '@/components/DynamicIslandNav';
import SdpMobileMenuButton from '@/components/SdpMobileMenuButton';
import Footer from '@/components/Footer';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';
import RelatedBlogsSection from '@/components/RelatedBlogsSection';
import HomeCaseStudiesShowcase from '@/components/HomeCaseStudiesShowcase';
import ContactOverlay, { ContactOverlayHandle } from '@/components/ContactOverlay';
import { INDUSTRIES_SUMMARY } from '@/data/industriesSummary';

const AI_DEV_CAPABILITIES = [
  {
    id: 'consulting',
    title: 'AI Consulting & Strategy',
    icon: '/images/ai-dev/ai-consulting-new-icon_vpwl.svg',
    desc: 'Architecture audits, unit-economics modeling, and phased implementation roadmaps grounded in your existing data pipelines.',
    deliverables: ['Technical Feasibility Audit', 'Model Selection & Cost Model', 'Governance & Privacy Plan'],
  },
  {
    id: 'product-engineering',
    title: 'AI Product Engineering',
    icon: '/images/ai-dev/ai-product-engineering-new-icon_vpwl.svg',
    desc: 'Full-stack AI web and mobile products built with TypeScript, Python/FastAPI, and deterministic API contracts.',
    deliverables: ['Custom UI/UX & Streaming', 'Typed API & Queue Layer', 'Automated Eval Harnesses'],
  },
  {
    id: 'agent-dev',
    title: 'Autonomous AI Agents',
    icon: '/images/ai-dev/ai-agent-development-new-icon_vpwl.svg',
    desc: 'Multi-step agents that reason, call verified CRM/ERP tools, and escalate edge cases to human reviewers safely.',
    deliverables: ['Tool-Calling Guardrails', 'Human Approval Checkpoints', 'Audit & Action Logging'],
  },
  {
    id: 'copilot',
    title: 'Enterprise AI Copilots',
    icon: '/images/ai-dev/ai-copilot-solutions-new-icon_vpwl.svg',
    desc: 'Role-aware internal assistants connected to your documents, databases, and ticketing systems with source citations.',
    deliverables: ['Hybrid Vector + SQL Search', 'Row-Level Permissions', 'Citation Verification'],
  },
  {
    id: 'integration',
    title: 'AI System Integration',
    icon: '/images/ai-dev/ai-integration-new-icon_vpwl.svg',
    desc: 'Connect foundation models and ML classifiers directly into Salesforce, SAP, Tally, PostgreSQL, and custom APIs.',
    deliverables: ['REST & GraphQL Connectors', 'Webhook Event Pipelines', 'Zero Rip-and-Replace'],
  },
  {
    id: 'aiaas',
    title: 'AI-as-a-Service (AIaaS)',
    icon: '/images/ai-dev/aiaas-new-icon_vpwl.svg',
    desc: 'Managed private inference endpoints, multi-tenant token metering, and automatic fallback routing across providers.',
    deliverables: ['Multi-Provider Failover', 'Tenant Usage Metering', 'VPC-Isolated Hosting'],
  },
  {
    id: 'aiops',
    title: 'AIOps & Production MLOps',
    icon: '/images/ai-dev/aiops-new-icon_vpwl.svg',
    desc: 'Continuous telemetry for latency, hallucination rates, drift detection, and automated model retraining pipelines.',
    deliverables: ['Live Drift Monitoring', 'Canary Model Rollouts', 'Token Spend Optimization'],
  },
];

const FEATURE_PILLARS = [
  {
    title: 'Custom Model Training & Fine-Tuning',
    desc: 'Adapt open-weight and domain-specific models to your proprietary terminology, document formats, and classification standards without leaking sensitive records.',
    image: '/images/ai-dev/ai-dev-features-img1_vpwl.webp',
  },
  {
    title: 'Enterprise RAG & Grounded Knowledge',
    desc: 'Combine semantic vector search with structured SQL filters and strict access permissions so every generated answer cites verified internal sources.',
    image: '/images/ai-dev/ai-dev-services-tab-top-row-img_vpwl.webp',
  },
  {
    title: 'Multi-Agent Workflow Orchestration',
    desc: 'Coordinate specialized planner, extractor, and validator agents with deterministic schema checks, retry policies, and human-in-the-loop approvals.',
    image: '/images/ai-dev/ai-dev-features-img3_vpwl.webp',
  },
];

const AI_DEV_SOLUTIONS = [
  {
    num: '01',
    title: 'Predictive Analytics & Forecasting',
    desc: 'Time-series and regression pipelines that combine ERP history with live operational signals to forecast demand, churn, and inventory requirements.',
  },
  {
    num: '02',
    title: 'Conversational AI & Voice Assistants',
    desc: 'Low-latency text and voice agents capable of resolving customer inquiries, booking appointments, and updating CRM records in real time.',
  },
  {
    num: '03',
    title: 'Intelligent Document Processing (IDP)',
    desc: 'High-accuracy OCR and structured extraction for invoices, contracts, medical forms, and compliance filings with confidence-based review.',
  },
  {
    num: '04',
    title: 'Computer Vision & Quality Inspection',
    desc: 'Real-time object detection, visual defect screening, and KYC identity verification deployed across edge devices or cloud GPUs.',
  },
  {
    num: '05',
    title: 'Recommendation & Matching Engines',
    desc: 'Personalized ranking systems for e-commerce catalogs, recruitment platforms, and marketplaces tuned to live user behavior.',
  },
  {
    num: '06',
    title: 'Fraud Detection & Risk Scoring',
    desc: 'Real-time anomaly detection models that flag suspicious transactions and policy abuse before losses occur.',
  },
  {
    num: '07',
    title: 'Automated Workflow Orchestration',
    desc: 'Event-driven AI pipelines that triage inbound requests, draft responses, and synchronize state across ERP, Slack, and email.',
  },
  {
    num: '08',
    title: 'Custom Domain Copilots',
    desc: 'Internal engineering, legal, and operations assistants grounded in your private repositories and standard operating procedures.',
  },
];

const TECH_STACK_CATEGORIES = [
  {
    id: 'models',
    label: 'Foundation Models',
    items: [
      { name: 'Anthropic', icon: '/images/ai-dev/anthropic-icon_vpwl.svg' },
      { name: 'Claude', icon: '/images/ai-dev/claude-2_vpwl.svg' },
      { name: 'DeepSeek', icon: '/images/ai-dev/deepSeek_vpwl.svg' },
      { name: 'BERT', icon: '/images/ai-dev/bert-1_vpwl.svg' },
      { name: 'DALL-E', icon: '/images/ai-dev/dalle_vpwl.svg' },
    ],
  },
  {
    id: 'agents',
    label: 'Agent Frameworks',
    items: [
      { name: 'AutoGen', icon: '/images/ai-dev/autogen_vpwl.svg' },
      { name: 'CrewAI', icon: '/images/ai-dev/crewai_vpwl.svg' },
      { name: 'Bedrock Agents', icon: '/images/ai-dev/amazon-bedrock-agents_vpwl.svg' },
      { name: 'AWS Bedrock', icon: '/images/ai-dev/aws-bedrock-1_vpwl.svg' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Vector DBs',
    items: [
      { name: 'AWS SageMaker', icon: '/images/ai-dev/aws-sagemaker_vpwl.svg' },
      { name: 'Azure AI Studio', icon: '/images/ai-dev/azure-ai-studio_vpwl.svg' },
      { name: 'ChromaDB', icon: '/images/ai-dev/chromadb_vpwl.svg' },
      { name: 'Databricks', icon: '/images/ai-dev/databricks_vpwl.svg' },
    ],
  },
  {
    id: 'mlops',
    label: 'MLOps & Pipelines',
    items: [
      { name: 'Apache Airflow', icon: '/images/ai-dev/apache-airflow_vpwl.svg' },
      { name: 'Apache Spark', icon: '/images/ai-dev/apache-spark_vpwl.svg' },
      { name: 'Docker', icon: '/images/ai-dev/docker-1_vpwl.svg' },
      { name: 'DVC', icon: '/images/ai-dev/dvc_vpwl.svg' },
      { name: 'Arize AI', icon: '/images/ai-dev/arize-ai_vpwl.svg' },
      { name: 'Detectron', icon: '/images/ai-dev/detectron_vpwl.svg' },
    ],
  },
];

const DEV_LIFECYCLE_STEPS = [
  {
    step: '01',
    title: 'Discovery & Insight Gathering',
    desc: 'We map your target workflows, latency budgets, and measurable KPIs before selecting models or infrastructure.',
  },
  {
    step: '02',
    title: 'Data Acquisition & Preparation',
    desc: 'We build clean ingestion, deduplication, PII redaction, and chunking pipelines from your databases and documents.',
  },
  {
    step: '03',
    title: 'Architecture & Proof of Concept',
    desc: 'We validate model accuracy, retrieval precision, and token unit economics with an automated evaluation benchmark.',
  },
  {
    step: '04',
    title: 'Custom Engineering & Fine-Tuning',
    desc: 'Our engineers build agent workflows, typed tool schemas, guardrails, and responsive frontend interfaces.',
  },
  {
    step: '05',
    title: 'Deployment & System Integration',
    desc: 'We ship into your cloud VPC with CI/CD checks, rate limiting, and direct integration into your ERP and CRM.',
  },
  {
    step: '06',
    title: 'Monitoring & Lifecycle Support',
    desc: 'Continuous telemetry tracks drift, latency, and accuracy so your AI systems stay reliable as usage grows.',
  },
];

const AI_DEV_FAQS = [
  {
    q: 'How long does it take to build a custom AI application?',
    a: 'A focused proof of concept or internal RAG copilot typically ships in 3–5 weeks. Full production AI platforms with ERP/CRM integrations, automated evaluation suites, and custom UI usually take 8–14 weeks.',
  },
  {
    q: 'Do we retain full ownership of the codebase and models?',
    a: 'Yes. You retain 100% intellectual property ownership of all application code, prompt pipelines, fine-tuned weights, and infrastructure templates.',
  },
  {
    q: 'How do you keep our proprietary data private?',
    a: 'We deploy inside your isolated AWS, Azure, or GCP VPC using zero-data-retention enterprise endpoints or self-hosted open-weight models—so your data is never used to train external foundation models.',
  },
  {
    q: 'Can you integrate AI into our existing legacy software?',
    a: 'Yes. We expose AI capabilities through typed REST/GraphQL APIs and event queues that plug into your existing PostgreSQL, SAP, Tally, Salesforce, or custom backend without disrupting core operations.',
  },
  {
    q: 'How do you prevent hallucinations in production?',
    a: 'We combine hybrid vector + keyword retrieval, strict source-citation enforcement, structured JSON schema validation, and confidence thresholds that route uncertain cases to human review.',
  },
  {
    q: 'What does ongoing maintenance after launch include?',
    a: 'We monitor model latency, token costs, retrieval precision, and data drift—and handle prompt/model upgrades, index refreshes, and feature iterations under flexible support retainers.',
  },
];

export default function AiDevelopmentPageContent() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const [activeCapId, setActiveCapId] = useState<string>(AI_DEV_CAPABILITIES[0].id);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState<number>(0);
  const [activeStackTab, setActiveStackTab] = useState<string>(TECH_STACK_CATEGORIES[0].id);
  const [openLifecycleIdx, setOpenLifecycleIdx] = useState<number>(0);
  const [openFaqIndices, setOpenFaqIndices] = useState<Record<number, boolean>>({ 0: true });

  const handleOpenContact = (e?: React.MouseEvent<HTMLElement> | HTMLElement) => {
    if (e && 'preventDefault' in e) {
      e.preventDefault();
      e.stopPropagation();
      contactOverlayRef.current?.openFrom(e.currentTarget);
    } else if (e instanceof HTMLElement) {
      contactOverlayRef.current?.openFrom(e);
    } else {
      const fallbackBtn = (document.getElementById('navContactBtn') ||
        document.querySelector('.btn-contact-nav')) as HTMLElement | null;
      contactOverlayRef.current?.openFrom(fallbackBtn || document.body);
    }
  };

  const activeCap =
    AI_DEV_CAPABILITIES.find((c) => c.id === activeCapId) || AI_DEV_CAPABILITIES[0];
  const activeStack =
    TECH_STACK_CATEGORIES.find((t) => t.id === activeStackTab) || TECH_STACK_CATEGORIES[0];

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="sdp-page ind-has-top-banner">
      <DynamicIslandNav onOpenContact={(btn) => handleOpenContact(btn)} />

      <header className="sdp-header">
        <div className="sdp-header-inner">
          <div className="sdp-header-left">
            <Link
              href="/what-we-create/ai-agents"
              className="sdp-circle-back-btn"
              title="Back to AI Agent Development"
              aria-label="Back to AI Agent Development"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <div className="sdp-header-right">
            <button
              type="button"
              className="sdp-nav-contact-btn"
              onClick={handleOpenContact}
            >
              <span>Contact Us</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M4 12L12 4M12 4H5.5M12 4V10.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <SdpMobileMenuButton
              onOpenContact={(btn) => contactOverlayRef.current?.openFrom(btn)}
            />
          </div>
        </div>
      </header>

      <main id="main-content" className="sdp-main">
        {/* 1. COVER VIDEO HERO */}
        <section className="ind-cinematic-hero" aria-labelledby="aidev-hero-title">
          <div className="ind-cinematic-media" aria-hidden="true">
            <video
              className="ind-cinematic-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src="/videos/covers/ai-dev-video-new.mp4" type="video/mp4" />
            </video>
            <div className="ind-cinematic-scrim" />
          </div>

          <div className="ind-cinematic-content sdp-cinematic-content">
            <span className="ind-cinematic-eyebrow">AI Development</span>
            <h1 className="ind-cinematic-title" id="aidev-hero-title">
              Custom AI Software Development Built for Enterprise Scale
            </h1>
            <div className="spx-banner-actions">
              <button
                type="button"
                className="spx-banner-demo-btn"
                onClick={handleOpenContact}
              >
                Book a Free Demo
              </button>
              <WhatsAppCtaButton variant="banner" label="WhatsApp" />
              <Link href="/xsearch" className="spx-banner-xsearch-btn">
                Use XSearch AI
              </Link>
            </div>
          </div>
        </section>

        {/* 2. 7 CORE AI DEVELOPMENT CAPABILITIES */}
        <section className="spx-ais-dark-band" aria-labelledby="aidev-cap-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="aidev-cap-heading" className="spx-ais-heading-wht">
                End-to-End AI Development Services
              </h2>
              <p className="spx-ais-subhead-wht">
                From initial feasibility and custom model training to production MLOps, we engineer reliable AI systems built around your business logic.
              </p>
            </div>

            <div className="spx-aidev-explorer">
              <div className="spx-aidev-cap-list" role="tablist" aria-label="AI Development Services">
                {AI_DEV_CAPABILITIES.map((cap) => {
                  const isActive = cap.id === activeCap.id;
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`spx-aidev-cap-row${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveCapId(cap.id)}
                    >
                      <span className="spx-aidev-cap-title">{cap.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="spx-aidev-cap-detail" role="tabpanel">
                <div className="spx-aidev-cap-detail-head">
                  <h3 className="spx-aidev-cap-detail-title">{activeCap.title}</h3>
                </div>
                <p className="spx-aidev-cap-detail-desc">{activeCap.desc}</p>

                <div className="spx-aidev-deliverables-block">
                  <span className="spx-aidev-deliverables-label">Key Deliverables</span>
                  <div className="spx-aidev-deliverables-grid">
                    {activeCap.deliverables.map((d) => (
                      <div key={d} className="spx-aidev-deliverable-item">
                        <span className="spx-aidev-deliverable-check" aria-hidden="true">✓</span>
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="spx-aidev-detail-actions">
                  <button
                    type="button"
                    className="spx-banner-demo-btn"
                    onClick={handleOpenContact}
                  >
                    Discuss {activeCap.title}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CORE ENGINEERING PILLARS (PHOTO + INTERACTIVE DROPDOWN SPLIT) */}
        <section className="spx-ais-why-section" aria-labelledby="aidev-features-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-why-card">
              <div className="spx-ais-why-left">
                <h2 id="aidev-features-heading" className="spx-ais-why-title">
                  Core Engineering Pillars
                </h2>
                <p className="spx-ais-why-desc">
                  Every model we ship is backed by clean data pipelines, automated evaluation harnesses, and strict security boundaries.
                </p>
              </div>

              <div className="spx-ais-why-right">
                {FEATURE_PILLARS.map((pillar, idx) => {
                  const isOpen = activeFeatureIdx === idx;
                  return (
                    <div
                      key={pillar.title}
                      className={`spx-ais-why-item${isOpen ? ' is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="spx-ais-why-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setActiveFeatureIdx(idx)}
                      >
                        <span>{pillar.title}</span>
                        <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                      </button>
                      {isOpen && <p className="spx-ais-why-body">{pillar.desc}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. AI DEVELOPMENT SOLUTIONS (BLACK #000 STICKY STACKING SCROLL) */}
        <section className="spx-ais-solutions-band" aria-labelledby="aidev-solutions-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-solutions-sticky-header">
              <h2 id="aidev-solutions-heading" className="spx-ais-heading-black">
                AI Solutions We Build for Production Teams
              </h2>
              <p className="spx-ais-subhead-black">
                Targeted AI applications engineered to automate workflows, sharpen forecasting, and integrate cleanly with your existing stack.
              </p>
            </div>

            <div className="spx-ais-solutions-list">
              {AI_DEV_SOLUTIONS.map((sol, idx) => (
                <div
                  key={sol.num}
                  className="spx-ais-solution-row"
                  style={{ zIndex: idx + 1 }}
                >
                  <div className="spx-ais-solution-num">{sol.num}</div>
                  <div className="spx-ais-solution-body">
                    <h3 className="spx-ais-solution-name">{sol.title}</h3>
                    <p className="spx-ais-solution-desc">{sol.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. 16 INDUSTRIES WE EMPOWER (MATCHES /industries BENTO CARDS) */}
        <section className="spx-ais-dark-industries" aria-labelledby="aidev-industries-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="aidev-industries-heading" className="spx-ais-heading-wht">
                Industries We Serve With AI Development
              </h2>
              <p className="spx-ais-subhead-wht">
                Domain-tuned AI software built for compliance, speed, and measurable operational impact across 16 core industries.
              </p>
            </div>

            <div className="services-bento-grid industries-bento-grid spx-ais-ind-bento">
              {INDUSTRIES_SUMMARY.map((industry) => (
                <Link
                  key={industry.id}
                  href={`/industries/${industry.id}`}
                  className="services-bento-card"
                  title={`Explore ${industry.name}`}
                >
                  <div className="services-bento-card-inner">
                    <h3 className="services-bento-card-title">{industry.name}</h3>
                    <p className="services-bento-card-desc">{industry.subtitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 6. AI TECH STACK WITH REAL SVG LOGOS */}
        <section className="spx-aidev-stack-band" aria-labelledby="aidev-stack-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="aidev-stack-heading" className="spx-ais-heading-black">
                Production AI Stack &amp; Cloud Infrastructure
              </h2>
              <p className="spx-ais-subhead-black">
                We pair frontier and open-weight models with proven orchestration frameworks and cloud databases—engineered for predictable latency, strict data privacy, and controlled compute spend.
              </p>
            </div>

            <div className="spx-aidev-stack-tabs" role="tablist" aria-label="AI Stack Categories">
              {TECH_STACK_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={cat.id === activeStack.id}
                  className={`spx-aidev-stack-tab${cat.id === activeStack.id ? ' is-active' : ''}`}
                  onClick={() => setActiveStackTab(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="spx-aidev-stack-grid" role="tabpanel">
              {activeStack.items.map((tech) => (
                <div key={tech.name} className="spx-aidev-stack-card">
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="spx-aidev-stack-icon"
                    loading="lazy"
                   width={1200} height={800}/>
                  <span className="spx-aidev-stack-name">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. 6-STEP AI DEVELOPMENT LIFECYCLE (INTERACTIVE ACCORDION) */}
        <section className="spx-lifecycle-accordion-band" aria-labelledby="aidev-lifecycle-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="aidev-lifecycle-heading" className="spx-ais-heading-black">
                Our AI Development Lifecycle
              </h2>
              <p className="spx-ais-subhead-black">
                An agile, milestone-driven engineering methodology—from data discovery and model experimentation to monitored production deployment.
              </p>
            </div>

            <div className="spx-lifecycle-accordion-box">
              {DEV_LIFECYCLE_STEPS.map((item, idx) => {
                const isOpen = openLifecycleIdx === idx;
                return (
                  <div
                    key={item.step}
                    className={`spx-lifecycle-acc-item${isOpen ? ' is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="spx-lifecycle-acc-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenLifecycleIdx(isOpen ? -1 : idx)}
                    >
                      <span className="spx-lifecycle-acc-left">
                        <span className="spx-lifecycle-acc-num">[{idx + 1}]</span>
                        <span className="spx-lifecycle-acc-title">{item.title}</span>
                      </span>
                      <span className="spx-lifecycle-acc-chevron" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M4 6L8 10L12 6"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </button>
                    <div className="spx-lifecycle-acc-panel" aria-hidden={!isOpen}>
                      <div className="spx-lifecycle-acc-panel-inner">
                        <div className="spx-lifecycle-acc-body">
                          <p className="spx-lifecycle-acc-desc">{item.desc}</p>
                          <div className="spx-lifecycle-acc-icon" aria-hidden="true">
                            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <circle cx="12" cy="12" r="3" />
                              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. BLACK CTA BANNER WITH VISUAL */}
        <section className="spx-aidev-cta-section" aria-label="Start AI Development">
          <div className="spx-ais-container">
            <div className="spx-aidev-cta-card">
              <div className="spx-aidev-cta-copy">
                <h2 className="spx-aidev-cta-title">
                  Build Production AI Systems With Senior Engineers
                </h2>
                <p className="spx-aidev-cta-desc">
                  Discuss your workflows, data readiness, and timeline directly with our AI architects—and ship with 100% source-code ownership.
                </p>
                <button
                  type="button"
                  className="spx-ais-maturity-btn"
                  onClick={handleOpenContact}
                >
                  Schedule an AI Scoping Call →
                </button>
              </div>
              <div className="spx-aidev-cta-media">
                <img
                  src="/images/ai-dev/ai-dev-new-cta1_vpwl.webp"
                  alt="SPANYX AI Development Architecture"
                  className="spx-aidev-cta-img"
                  loading="lazy"
                 width={912} height={389}/>
              </div>
            </div>
          </div>
        </section>

        {/* 9. STANDARD SPANYX FAQ SECTION */}
        <HomeCaseStudiesShowcase />

        <section className="ind-faq-section spx-ais-faq-wrap" aria-labelledby="aidev-faq-heading">
          <div className="ind-faq-container">
            <div className="ind-faq-header">
              <h2 id="aidev-faq-heading" className="ind-section-title">
                Frequently Asked Questions
              </h2>
              <p className="ind-section-subtitle">
                Clear answers on timelines, data privacy, legacy integration, and ownership.
              </p>
            </div>

            <div className="ind-faq-columns">
              {[
                AI_DEV_FAQS.slice(0, Math.ceil(AI_DEV_FAQS.length / 2)),
                AI_DEV_FAQS.slice(Math.ceil(AI_DEV_FAQS.length / 2)),
              ].map((colFaqs, colIdx) => {
                const offset = colIdx === 0 ? 0 : Math.ceil(AI_DEV_FAQS.length / 2);
                return (
                  <div key={colIdx} className="ind-faq-col">
                    {colFaqs.map((faq, localIdx) => {
                      const idx = offset + localIdx;
                      const isOpen = Boolean(openFaqIndices[idx]);
                      return (
                        <div
                          key={faq.q}
                          className={`ind-faq-item${isOpen ? ' is-open' : ''}`}
                        >
                          <button
                            type="button"
                            className="ind-faq-button"
                            aria-expanded={isOpen}
                            onClick={() => toggleFaq(idx)}
                          >
                            <span className="ind-faq-question">{faq.q}</span>
                            <span className="ind-faq-icon" aria-hidden="true">
                              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path
                                  d="M4 6L8 10L12 6"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          </button>
                          <div className="ind-faq-collapse" aria-hidden={!isOpen}>
                            <div className="ind-faq-answer-inner">
                              <div className="ind-faq-answer">
                                <p>{faq.a}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. 3 RELEVANT BLOGS ABOVE CONTACT US FORM */}
        <RelatedBlogsSection
          slug="ai-development"
          contextLabel="AI Development"
        />
      </main>

      <Footer onOpenContact={(btn) => handleOpenContact(btn)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
