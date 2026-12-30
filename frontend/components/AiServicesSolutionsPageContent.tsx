'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import DynamicIslandNav from '@/components/DynamicIslandNav';
import SdpMobileMenuButton from '@/components/SdpMobileMenuButton';
import Footer from '@/components/Footer';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';
import RelatedBlogsSection from '@/components/RelatedBlogsSection';
import HomeCaseStudiesShowcase from '@/components/HomeCaseStudiesShowcase';
import ContactOverlay, { ContactOverlayHandle } from '@/components/ContactOverlay';
import { INDUSTRIES_SUMMARY } from '@/data/industriesSummary';

const DELIVERY_CAPABILITIES = [
  {
    id: 'integrate',
    text: 'Smooth AI integration across your existing ERP, CRM, and cloud stack',
  },
  {
    id: 'mlops',
    text: 'Production MLOps pipelines with live drift, latency, and cost tracking',
  },
  {
    id: 'custom',
    text: 'Custom model training, fine-tuning, and private retrieval workflows',
  },
  {
    id: 'security',
    text: 'Security-first architectures aligned with enterprise compliance',
  },
  {
    id: 'lifecycle',
    text: 'Long-term engineering support, retraining, and lifecycle maintenance',
  },
];

function CapabilityIcon({ id }: { id: string }) {
  switch (id) {
    case 'integrate':
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
        </svg>
      );
    case 'mlops':
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6" y="2" width="12" height="20" rx="2.5" />
          <path d="M11 5h2" />
          <path d="M12 8.5l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'custom':
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4v16" />
          <path d="M12 8a4 4 0 0 0 0 8" />
          <path d="M12 6l-1.5-2M9 7.5L7 6.5M8 12H5.5M9 16.5L7 17.5M12 18l-1.5 2" />
          <path d="M12 7h5.5M12 12h7M12 17h5.5" />
          <circle cx="19" cy="7" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="20.5" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="19" cy="17" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'security':
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.5l7.5 3.2v5.8c0 4.9-3.2 9.2-7.5 10.5-4.3-1.3-7.5-5.6-7.5-10.5V5.7L12 2.5z" />
          <circle cx="12" cy="10.5" r="2" />
          <path d="M12 12.5v3" />
        </svg>
      );
    default:
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 17l4.5-2.5 4.5 1.5 5.5-2.5" />
          <path d="M4 20h10l6-3" />
          <circle cx="12" cy="8" r="2.5" />
          <path d="M12 3.5v2M12 10.5v2M7.5 8h2M14.5 8h2" />
        </svg>
      );
  }
}

const AI_SERVICE_TABS = [
  {
    id: 'ai-consulting',
    label: 'AI Consulting',
    applications: [
      'Technical Feasibility & Roadmaps',
      'Workflow Automation Audits',
      'AI Governance & Risk Policies',
      'Data Readiness & Architecture',
    ],
    offering:
      'We evaluate your workflows, data pipelines, and unit economics before writing model code—delivering a practical implementation roadmap with clear ROI milestones.',
    href: '/what-we-create/ai-agents/ai-development',
  },
  {
    id: 'ai-development',
    label: 'AI Development',
    applications: [
      'Predictive Maintenance',
      'Virtual Assistants',
      'Recommendation Engines',
      'Fraud & Anomaly Detection',
      'Support Ticket Triage',
    ],
    offering:
      'From initial architecture to production deployment, we engineer custom AI software built to handle real traffic, strict SLAs, and your existing database schemas.',
    href: '/what-we-create/ai-agents/ai-development',
  },
  {
    id: 'genai-consulting',
    label: 'Generative AI Consulting',
    applications: [
      'GenAI Integration Blueprints',
      'High-ROI Use Case Selection',
      'Vector & Knowledge Strategy',
      'Guardrail & Safety Frameworks',
    ],
    offering:
      'Our architects help you pick the right foundation models, avoid unnecessary token spend, and design retrieval systems that stay grounded in verified company records.',
    href: '/what-we-create/ai-agents/generative-ai-development',
  },
  {
    id: 'genai-development',
    label: 'Generative AI Development',
    applications: [
      'Enterprise RAG Copilots',
      'Document & Contract Parsing',
      'Structured Data Extraction',
      'Multimodal Assistants',
      'Internal Code & Ops Tools',
    ],
    offering:
      'We build custom generative AI applications—internal copilots, document processors, and domain assistants—backed by citation checks and role-based permissions.',
    href: '/what-we-create/ai-agents/generative-ai-development',
  },
  {
    id: 'ml-development',
    label: 'Machine Learning Development',
    applications: [
      'Customer Segmentation',
      'Transaction Fraud Scoring',
      'Demand & Inventory Forecasting',
      'Speech & Audio Processing',
    ],
    offering:
      'We train and deploy classical and deep ML models that improve with your operational data—supporting faster pricing, forecasting, and risk decisions.',
    href: '/what-we-create/ai-agents/ai-development',
  },
  {
    id: 'computer-vision',
    label: 'Computer Vision Software',
    applications: [
      'Image & Video Inspection',
      'KYC & Identity Verification',
      'OCR & Invoice Capture',
      'Shelf & Quality Monitoring',
    ],
    offering:
      'Convert visual feeds and scanned records into structured data with low-latency OCR, object detection, and automated quality-control pipelines.',
    href: '/what-we-create/ai-agents/ai-development',
  },
  {
    id: 'data-science',
    label: 'Data Science & Analytics',
    applications: [
      'ETL & Warehouse Pipelines',
      'Data Cleansing & Governance',
      'Cross-System Integration',
      'Real-Time KPI Dashboards',
      'Event Stream Processing',
    ],
    offering:
      'Reliable AI starts with clean data. We build the ingestion, normalization, and warehouse layers so every model and dashboard reads from one source of truth.',
    href: '/what-we-create/erp-solutions',
  },
  {
    id: 'responsible-ai',
    label: 'Responsible AI Engineering',
    applications: [
      'Bias & Drift Auditing',
      'Explainable Outputs',
      'PII Redaction & Masking',
      'Human-in-the-Loop Controls',
    ],
    offering:
      'We embed audit logs, confidence thresholds, and human approval checkpoints directly into your workflows so automated decisions remain transparent and accountable.',
    href: '/what-we-create/ai-agents/ai-development',
  },
  {
    id: 'secure-ai',
    label: 'Secure AI Systems',
    applications: [
      'Prompt-Injection Defense',
      'VPC & Private Hosting',
      'Role-Based Tool Access',
      'Encryption at Rest & Transit',
      'Compliance Logging',
      'Adversarial Testing',
    ],
    offering:
      'Protect proprietary datasets and customer records with isolated VPC deployments, strict tool-calling schemas, and zero third-party model training on your data.',
    href: '/what-we-create/ai-agents/ai-development',
  },
  {
    id: 'aiops-mlops',
    label: 'AIOps and MLOps',
    applications: [
      'Automated Incident Triage',
      'CI/CD Model Rollouts',
      'Latency & Token Telemetry',
      'GPU & Cost Optimization',
    ],
    offering:
      'Keep models fast and predictable after launch with automated evaluation suites, canary rollouts, and real-time cost and accuracy monitoring.',
    href: '/what-we-create/ai-agents/ai-development',
  },
];

const AI_BUSINESS_SOLUTIONS = [
  {
    num: '01',
    title: 'Intelligent Chatbots & Virtual Assistants',
    desc: 'Context-aware conversational assistants for customer support and internal operations that resolve routine tickets, query live ERP/CRM APIs, and escalate complex cases with complete session history and auditability.',
  },
  {
    num: '02',
    title: 'Personalized Recommendation Engines',
    desc: 'Real-time ranking and matching frameworks that adapt continuously to live user behavior, regional inventory levels, and purchase signals—replacing rigid rule trees that break as customer demand shifts.',
  },
  {
    num: '03',
    title: 'Fraud Detection & Risk Intelligence',
    desc: 'Low-latency anomaly scoring models that inspect transactions, login patterns, and policy exceptions in real time to prevent revenue loss while keeping legitimate customer journeys uninterrupted.',
  },
  {
    num: '04',
    title: 'Customer Service Automation',
    desc: 'Automated ticket classification, intelligent routing, draft reply generation, and CRM record synchronization that shorten resolution times while freeing senior support teams for complex escalations.',
  },
  {
    num: '05',
    title: 'Computer Vision & Visual Intelligence',
    desc: 'Automated visual inspection, multi-format document OCR, and video stream analytics engineered for warehouses, clinical labs, and field operations where manual review creates operational bottlenecks.',
  },
  {
    num: '06',
    title: 'Data Science & Decision Analytics',
    desc: 'Unified ETL and warehouse pipelines that transform fragmented ERP, CRM, and product telemetry into decision-ready KPI forecasts and executive dashboards across every business unit.',
  },
  {
    num: '07',
    title: 'Governed & Auditable AI Platforms',
    desc: 'Enterprise AI platforms built with strict tenant isolation, role-scoped permissions, mandatory source citations, and immutable action logs so regulated teams stay audit-ready at scale.',
  },
  {
    num: '08',
    title: 'AIOps & Infrastructure Automation',
    desc: 'Automated log correlation, early incident detection, and GPU/cloud resource optimization that give engineering and DevOps teams faster root-cause visibility without adding manual alert fatigue.',
  },
  {
    num: '09',
    title: 'Predictive Forecasting Software',
    desc: 'Time-series forecasting engines combining historical sales, seasonal trends, and live market signals so operations leaders can plan procurement, staffing, and budgets ahead of demand.',
  },
  {
    num: '10',
    title: 'Natural Language Processing (NLP)',
    desc: 'Domain-tuned text extraction, clause classification, and semantic search pipelines across contracts, PDFs, support transcripts, and internal knowledge bases without manual tagging.',
  },
];

const WHY_CHOOSE_SPANYX = [
  {
    title: 'Tailored End-to-End AI Engineering',
    desc: 'We handle strategy, data pipelines, model integration, UI, and post-launch maintenance under one senior engineering team—avoiding fragmented handoffs.',
  },
  {
    title: 'Compliance & Data Privacy First',
    desc: 'Every system is built with strict tenant isolation, PII protection, and audit trails aligned with GDPR, HIPAA-ready workflows, and regional data residency rules.',
  },
  {
    title: 'Production-Tested Architecture',
    desc: 'We ship practical, observable systems with fallback routing, deterministic validation, and real-world latency budgets—not fragile lab demos.',
  },
  {
    title: 'Proven Client Delivery',
    desc: 'From high-frequency trading dashboards for TradeMax and clinical portals for LTC to enterprise platforms for MIT-WPU and Revial, our systems run in live production.',
  },
  {
    title: 'Reusable AI Accelerators & Full IP Ownership',
    desc: 'Our pre-built RAG, evaluation, and tool-orchestration modules cut weeks off initial setup, while you retain 100% ownership of your codebase and weights.',
  },
];

const ROADMAP_STEPS = [
  {
    step: '01',
    title: 'Analyze Business Needs',
    desc: 'We review your bottlenecks, existing software stack, and target unit economics to confirm where AI creates measurable value.',
  },
  {
    step: '02',
    title: 'Audit Data Sources',
    desc: 'We inspect internal databases, documents, and third-party feeds to verify data quality, access controls, and privacy boundaries.',
  },
  {
    step: '03',
    title: 'Design Architecture & PoC',
    desc: 'We select the right models, vector stores, and guardrails—validating accuracy with a focused proof of concept before full buildout.',
  },
  {
    step: '04',
    title: 'Engineer & Train Solution',
    desc: 'Our engineers build ingestion pipelines, agent workflows, evaluation harnesses, and clean user interfaces.',
  },
  {
    step: '05',
    title: 'Deploy to Production',
    desc: 'We ship into your cloud VPC or existing infrastructure with CI/CD checks, rate limits, and fallback handling.',
  },
  {
    step: '06',
    title: 'Monitor & Refine',
    desc: 'Post-launch telemetry tracks accuracy, latency, and token spend so models stay reliable as your business scales.',
  },
];

const CLOUD_PROVIDERS = [
  {
    name: 'Amazon Web Services (AWS)',
    icon: '/images/cloud/aws.svg',
    desc: 'Production Amazon Bedrock, SageMaker, and EKS deployments inside isolated VPCs with strict IAM boundaries and predictable throughput.',
  },
  {
    name: 'Microsoft Azure',
    icon: '/images/cloud/azure.svg',
    desc: 'Enterprise Azure OpenAI, Entra ID single sign-on, and private-endpoint pipelines built for security-conscious Microsoft ecosystems.',
  },
  {
    name: 'Google Cloud Platform (GCP)',
    icon: '/images/cloud/gcp.svg',
    desc: 'High-speed Vertex AI, Gemini, and BigQuery workflows engineered for low-latency semantic search and real-time analytics.',
  },
];

const AI_FAQS = [
  {
    q: 'What is AI as a Service (AIaaS)?',
    a: 'AIaaS lets companies adopt custom or managed AI capabilities through cloud APIs and dedicated pipelines without building GPU infrastructure from scratch—keeping upfront capital low while scaling with usage.',
  },
  {
    q: 'What does it cost to build a custom AI solution?',
    a: 'Costs depend on data readiness, model complexity, compliance scope, and system integrations. Focused MVP workflows typically start around $15,000–$40,000, while multi-system enterprise platforms range higher. We scope fixed milestones before kickoff.',
  },
  {
    q: 'How can AI services improve business operations?',
    a: 'Well-scoped AI reduces manual ticket handling, speeds up document review, improves demand forecasting, and surfaces anomalies early—freeing teams to focus on judgment-heavy work.',
  },
  {
    q: 'How does SPANYX integrate AI into existing software?',
    a: 'We connect models to your ERP, CRM, and databases through typed REST/GraphQL APIs, event queues, and strict permission checks—requiring zero rip-and-replace of your core systems.',
  },
  {
    q: 'How do we know if our data is ready for AI?',
    a: 'During discovery, we audit where your records live, how clean and consistent they are, and what access rules apply. If cleanup or ETL pipelines are needed first, we map that into phase one.',
  },
  {
    q: 'What technologies power SPANYX AI projects?',
    a: 'We use TypeScript/Next.js, Python/FastAPI, PostgreSQL with pgvector, PyTorch, frontier LLMs (OpenAI, Anthropic, Gemini), and AWS, Azure, or GCP infrastructure.',
  },
];

export default function AiServicesSolutionsPageContent() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const [activeTabId, setActiveTabId] = useState<string>(AI_SERVICE_TABS[0].id);
  const [activeWhyIdx, setActiveWhyIdx] = useState<number>(0);
  const [activeSolutionIdx, setActiveSolutionIdx] = useState<number>(0);
  const [openFaqIndices, setOpenFaqIndices] = useState<Record<number, boolean>>({ 0: true });
  const solutionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const els = solutionRefs.current.filter(Boolean) as HTMLDivElement[];
    if (els.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.solIdx);
            if (!Number.isNaN(idx)) {
              setActiveSolutionIdx(idx);
            }
          }
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: 0 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenContact = (
    e?: React.MouseEvent<HTMLElement> | HTMLElement
  ) => {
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

  const activeTab =
    AI_SERVICE_TABS.find((t) => t.id === activeTabId) || AI_SERVICE_TABS[0];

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
        {/* 1. FULL-WIDTH 70VH (40VH MOBILE) COVER VIDEO — MATCHES OTHER SPANYX PAGES */}
        <section className="ind-cinematic-hero" aria-labelledby="ais-hero-title">
          <div className="ind-cinematic-media" aria-hidden="true">
            <video
              className="ind-cinematic-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src="/videos/covers/software.mp4" type="video/mp4" />
            </video>
            <div className="ind-cinematic-scrim" />
          </div>

          <div className="ind-cinematic-content sdp-cinematic-content">
            <span className="ind-cinematic-eyebrow">AI Services &amp; Solutions</span>
            <h1 className="ind-cinematic-title" id="ais-hero-title">
              Production AI Systems Built for Real Enterprise Workflows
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

        {/* 2. LIGHT 5-CARD AI DELIVERY CAPABILITIES */}
        <section className="spx-ais-dark-band" aria-labelledby="ais-cap-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-dark-intro">
              <h2 id="ais-cap-heading" className="spx-ais-dark-lead">
                Our AI systems are built to hold up in production, not just in demos. We combine disciplined software engineering with clean data pipelines so every model integrates securely into your stack and scales with your team.
              </h2>
              <div className="spx-ais-sub-title">
                <span>Our AI delivery capabilities include</span>
              </div>
            </div>

            <div className="spx-ais-five-grid">
              {DELIVERY_CAPABILITIES.map((cap) => (
                <div key={cap.id} className="spx-ais-five-card">
                  <span className="spx-ais-five-icon">
                    <CapabilityIcon id={cap.id} />
                  </span>
                  <p className="spx-ais-five-text">{cap.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. SUITE OF 10 AI SERVICES INTERACTIVE EXPLORER (GREYISH DARK #1B1B1B) */}
        <section className="spx-ais-service-wrapper" aria-labelledby="ais-services-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="ais-services-heading" className="spx-ais-heading-grey">
                Scale Smarter With Our Suite of Artificial Intelligence Services
              </h2>
              <p className="spx-ais-subhead-grey">
                From strategy and custom generative AI to MLOps and security hardening, explore the services we engineer for production teams.
              </p>
            </div>

            <div className="spx-ais-tab-panel">
              <div className="spx-ais-tab-left" role="tablist" aria-label="AI Services">
                <div className="spx-ais-tab-badge">AI Services</div>
                <ul className="spx-ais-tab-list">
                  {AI_SERVICE_TABS.map((tab) => {
                    const isActive = tab.id === activeTab.id;
                    return (
                      <li key={tab.id}>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`spx-ais-tab-btn${isActive ? ' is-active' : ''}`}
                          onClick={() => setActiveTabId(tab.id)}
                        >
                          {isActive && (
                            <span className="spx-ais-tab-arrow" aria-hidden="true">→</span>
                          )}
                          <span>{tab.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="spx-ais-tab-right" role="tabpanel">
                <h3 className="spx-ais-tab-rheading">Business Applications</h3>

                <div className="spx-ais-tech-grid">
                  {activeTab.applications.map((app) => (
                    <div key={app} className="spx-ais-tech-card">
                      <div className="spx-ais-tech-card-head">{app}</div>
                    </div>
                  ))}
                </div>

                <h4 className="spx-ais-tab-rheading">Our Offerings</h4>
                <p className="spx-ais-tab-para">{activeTab.offering}</p>

                <div className="spx-ais-cta-row">
                  <button
                    type="button"
                    className="spx-banner-demo-btn"
                    onClick={handleOpenContact}
                  >
                    Start Your AI Consultation
                  </button>
                  <Link href={activeTab.href} className="spx-ais-outline-link-wht">
                    Explore {activeTab.label} →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 10 AI SOLUTIONS DELIVERED ACROSS BUSINESS FUNCTIONS (BLACK #000 WITH STICKY STACKING SCROLL) */}
        <section className="spx-ais-solutions-band" aria-labelledby="ais-solutions-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-solutions-sticky-header">
              <h2 id="ais-solutions-heading" className="spx-ais-heading-black">
                AI Solutions We Deliver Across Business Functions
              </h2>
              <p className="spx-ais-subhead-black">
                Practical AI systems built around real operational workflows, data constraints, and production scale.
              </p>
            </div>

            <div className="spx-ais-solutions-list">
              {AI_BUSINESS_SOLUTIONS.map((sol, idx) => {
                const isActive = activeSolutionIdx === idx;
                return (
                  <div
                    key={sol.num}
                    ref={(el) => {
                      solutionRefs.current[idx] = el;
                    }}
                    data-sol-idx={idx}
                    className={`spx-ais-solution-row${isActive ? ' is-active' : ''}`}
                    style={{ zIndex: idx + 1 }}
                  >
                    <div className="spx-ais-solution-num">{sol.num}</div>
                    <div className="spx-ais-solution-body">
                      <h3 className="spx-ais-solution-name">{sol.title}</h3>
                      <p className="spx-ais-solution-desc">{sol.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. 16 INDUSTRIES WE EMPOWER (USES /industries BENTO CARDS) */}
        <section className="spx-ais-dark-industries" aria-labelledby="ais-industries-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="ais-industries-heading" className="spx-ais-heading-wht">
                Industries We Support With AI Services
              </h2>
              <p className="spx-ais-subhead-wht">
                Domain-specific AI platforms built for compliance, speed, and measurable operational impact across 16 core industries.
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

        {/* 6. WHY ENGINEERING TEAMS CHOOSE SPANYX (PLACED AFTER INDUSTRIES) */}
        <section className="spx-ais-why-section" aria-labelledby="ais-why-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-why-card">
              <div className="spx-ais-why-left">
                <h2 id="ais-why-heading" className="spx-ais-why-title">
                  Why Engineering Teams Choose SPANYX for Production AI
                </h2>
                <p className="spx-ais-why-desc">
                  You work directly with the senior engineers designing your data pipelines, model orchestration, and security controls—shipping maintainable systems on clear milestones with full source-code ownership.
                </p>
              </div>

              <div className="spx-ais-why-right">
                {WHY_CHOOSE_SPANYX.map((item, idx) => {
                  const isOpen = activeWhyIdx === idx;
                  return (
                    <div
                      key={item.title}
                      className={`spx-ais-why-item${isOpen ? ' is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="spx-ais-why-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setActiveWhyIdx(idx)}
                      >
                        <span>{item.title}</span>
                        <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                      </button>
                      {isOpen && <p className="spx-ais-why-body">{item.desc}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. READINESS BANNER (NO BENCHMARKS EYEBROW) */}
        <section className="spx-ais-maturity-section" aria-label="AI Architecture Audit">
          <div className="spx-ais-container">
            <div className="spx-ais-maturity-banner">
              <div>
                <div className="spx-ais-maturity-stat">Ship in Weeks, Not Quarters</div>
                <p className="spx-ais-maturity-q">
                  Ready to audit which workflows will deliver measurable ROI first?
                </p>
              </div>
              <button
                type="button"
                className="spx-ais-maturity-btn"
                onClick={handleOpenContact}
              >
                Request an AI Architecture Audit →
              </button>
            </div>
          </div>
        </section>

        {/* 8. 6-STAGE AI SOLUTION DEVELOPMENT ROADMAP (USES /services ABSTRACT BENTO CARDS) */}
        <section className="spx-ais-roadmap-section" aria-labelledby="ais-roadmap-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="ais-roadmap-heading" className="spx-ais-heading-wht">
                AI Solution Development Roadmap
              </h2>
              <p className="spx-ais-subhead-wht">
                A structured six-step process from feasibility audit to monitored production rollout.
              </p>
            </div>

            <div className="services-bento-grid spx-ais-roadmap-bento-grid">
              {ROADMAP_STEPS.map((item) => (
                <div key={item.step} className="services-bento-card">
                  <div className="services-bento-card-inner">
                    <span className="spx-ais-roadmap-step">STEP {item.step}</span>
                    <h3 className="services-bento-card-title">{item.title}</h3>
                    <p className="services-bento-card-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. CLOUD PROVIDERS PARTNERSHIPS (BLACK SECTION + databse.png + aws/azure/gcp SVGs) */}
        <section className="spx-ais-cloud-band" aria-labelledby="ais-cloud-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-cloud-grid">
              <div className="spx-ais-cloud-left">
                <h2 id="ais-cloud-heading" className="spx-ais-cloud-title">
                  Powering Enterprise AI Across Leading Cloud Platforms
                </h2>
                <p className="spx-ais-cloud-desc">
                  We architect private, cloud-native AI infrastructure across AWS, Microsoft Azure, and Google Cloud—keeping latency low, data resident in your region, and compute spend transparent.
                </p>
              </div>
              <div className="spx-ais-cloud-right">
                {CLOUD_PROVIDERS.map((cp) => (
                  <div key={cp.name} className="spx-ais-cloud-card">
                    <div className="spx-ais-cloud-icon-wrap">
                      <img
                        src={cp.icon}
                        alt={cp.name}
                        className="spx-ais-cloud-icon"
                        loading="lazy"
                       width={1200} height={800}/>
                    </div>
                    <div className="spx-ais-cloud-card-body">
                      <h3 className="spx-ais-cloud-card-title">{cp.name}</h3>
                      <p className="spx-ais-cloud-card-desc">{cp.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 11. STANDARD SPANYX FAQ SECTION (MATCHES OTHER PAGES) */}
        <HomeCaseStudiesShowcase />

        <section className="ind-faq-section spx-ais-faq-wrap" aria-labelledby="ais-faq-heading">
          <div className="ind-faq-container">
            <div className="ind-faq-header">
              <h2 id="ais-faq-heading" className="ind-section-title">
                Frequently Asked Questions
              </h2>
              <p className="ind-section-subtitle">
                Clear answers on timelines, data privacy, legacy integration, and ownership.
              </p>
            </div>

            <div className="ind-faq-columns">
              {[
                AI_FAQS.slice(0, Math.ceil(AI_FAQS.length / 2)),
                AI_FAQS.slice(Math.ceil(AI_FAQS.length / 2)),
              ].map((colFaqs, colIdx) => {
                const offset = colIdx === 0 ? 0 : Math.ceil(AI_FAQS.length / 2);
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
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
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

        {/* 12. 3 RELEVANT BLOGS ABOVE CONTACT US FORM */}
        <RelatedBlogsSection
          slug="ai-services-solutions"
          contextLabel="AI Services & Solutions"
        />
      </main>

      <Footer onOpenContact={(btn) => handleOpenContact(btn)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
