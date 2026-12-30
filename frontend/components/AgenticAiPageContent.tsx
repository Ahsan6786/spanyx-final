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

const AGENTIC_CAPABILITIES = [
  {
    id: 'strategy',
    title: 'Agentic AI Strategy & Opportunity Assessment',
    desc: 'We audit your multi-step operational bottlenecks, define strict autonomy boundaries, and map where goal-driven agents deliver measurable ROI over rigid scripts.',
    deliverables: ['Autonomy & Risk Matrix', 'Tool & API Readiness', 'ROI & Token Budgeting'],
  },
  {
    id: 'custom-agents',
    title: 'Custom AI Agent Development',
    desc: 'Engineer single and multi-agent systems that perceive context, plan multi-step actions, call your internal APIs, and recover cleanly from exceptions.',
    deliverables: ['Goal-Driven Planners', 'Typed Tool Execution', 'Deterministic Fallbacks'],
  },
  {
    id: 'multi-agent',
    title: 'Multi-Agent System Development',
    desc: 'Coordinate specialized agents—retrieval, compliance verification, drafting, and execution—via structured state graphs with shared persistent memory.',
    deliverables: ['LangGraph State Graphs', 'Supervisor & Worker Roles', 'Parallel Task Routing'],
  },
  {
    id: 'architecture',
    title: 'Agentic AI Architecture & System Design',
    desc: 'Modular six-layer agent architectures separating orchestration, memory, RAG retrieval, tool contracts, and governance so autonomy never becomes a black box.',
    deliverables: ['6-Layer Agent Blueprint', 'Checkpointed State Store', 'Replayable Execution Logs'],
  },
  {
    id: 'orchestration',
    title: 'Multi-Agent Orchestration & Memory',
    desc: 'Combine short-term working state with long-term vector and SQL memory so agents remember customer history, open approvals, and past outcomes.',
    deliverables: ['Episodic & Semantic Memory', 'Loop & Budget Caps', 'Event-Driven Triggers'],
  },
  {
    id: 'tool-enablement',
    title: 'Tool & Action Enablement (MCP & APIs)',
    desc: 'Give agents schema-validated, idempotent access to Salesforce, HubSpot, Odoo, SAP, Jira, Slack, and custom REST/GraphQL endpoints via MCP.',
    deliverables: ['MCP Server Connectors', 'JSON Schema Contracts', 'Idempotent Rollbacks'],
  },
  {
    id: 'governance',
    title: 'Governance, Guardrails & HITL Approvals',
    desc: 'Enforce human-in-the-loop sign-off for high-stakes financial or customer actions, backed by role-scoped IAM and immutable audit trails.',
    deliverables: ['Slack / Dashboard Approvals', 'Agent IAM Scoping', 'Prompt-Injection Defense'],
  },
  {
    id: 'workflow-eng',
    title: 'Autonomous Workflow Engineering',
    desc: 'Replace brittle RPA screen-scrapers with resilient AI agents that handle unstructured emails, PDFs, invoices, and cross-system reconciliations.',
    deliverables: ['Unstructured Triage', 'ERP / CRM Reconciliation', 'SLA Alerting & Escalation'],
  },
];

const AGENTIC_MODELS = [
  { name: 'OpenAI GPT Models', color: '#10A37F', badgeText: 'GPT' },
  { name: 'Anthropic Claude', color: '#D97757', badgeText: 'CL' },
  { name: 'Google Gemini', color: '#4285F4', badgeText: 'GM' },
  { name: 'LangGraph', color: '#22C55E', badgeText: 'LG' },
  { name: 'CrewAI', color: '#F97316', badgeText: 'CR' },
  { name: 'Microsoft AutoGen', color: '#0EA5E9', badgeText: 'AG' },
  { name: 'Semantic Kernel', color: '#8B5CF6', badgeText: 'SK' },
  { name: 'LangSmith', color: '#38BDF8', badgeText: 'LS' },
  { name: 'AWS Bedrock Agents', color: '#F59E0B', badgeText: 'AB' },
  { name: 'Azure AI Studio', color: '#00A4EF', badgeText: 'AZ' },
  { name: 'Google Vertex AI', color: '#4285F4', badgeText: 'VX' },
  { name: 'Open-Weight LLMs', color: '#EC4899', badgeText: 'OW' },
];

function AgenticModelColorIcon({ name, color, badgeText }: { name: string; color: string; badgeText: string }) {
  if (name === 'Anthropic Claude') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'Google Gemini' || name === 'Google Vertex AI') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" fill={color} />
      </svg>
    );
  }
  if (name === 'OpenAI GPT Models') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2.2" />
        <path d="M12 4v16M5.07 8l13.86 8M18.93 8L5.07 16" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'Microsoft AutoGen' || name === 'Azure AI Studio') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" fill="#F25022" />
        <rect x="13" y="3" width="8" height="8" fill="#7FBA00" />
        <rect x="3" y="13" width="8" height="8" fill="#00A4EF" />
        <rect x="13" y="13" width="8" height="8" fill="#FFB900" />
      </svg>
    );
  }
  return (
    <span
      style={{
        fontSize: '13px',
        fontWeight: 800,
        letterSpacing: '0.04em',
        color,
        fontFamily: 'var(--font-mono, monospace)',
      }}
    >
      {badgeText}
    </span>
  );
}

const AGENTIC_SOLUTIONS = [
  {
    num: '01',
    title: 'Enterprise Process Automation',
    desc: 'Coordinate multi-step approvals, vendor onboarding, invoice matching, and ERP updates across departments without brittle UI scripts.',
  },
  {
    num: '02',
    title: 'Autonomous Customer Operations',
    desc: 'Resolve complex multi-turn support tickets, verify eligibility, trigger refunds or replacements within policy limits, and escalate edge cases.',
  },
  {
    num: '03',
    title: 'Intelligent Sales & Revenue Operations',
    desc: 'Research inbound accounts, enrich CRM records, draft tailored proposals, and coordinate follow-up sequences synced with HubSpot or Salesforce.',
  },
  {
    num: '04',
    title: 'Autonomous Document & Knowledge Workflows',
    desc: 'Ingest contracts, RFPs, and compliance packets, extract structured clauses, cross-check against policy rules, and route exceptions for review.',
  },
  {
    num: '05',
    title: 'Autonomous IT & DevOps Operations',
    desc: 'Triage production alerts, correlate log anomalies, query runbooks, and prepare verified remediation pull requests or Jira tickets.',
  },
  {
    num: '06',
    title: 'AI-Powered Research & Intelligence',
    desc: 'Continuously synthesize internal reports, market filings, and database metrics into structured executive briefings with source citations.',
  },
  {
    num: '07',
    title: 'Supply Chain & Operational Decision-Making',
    desc: 'Monitor inventory thresholds, supplier lead times, and shipment delays to recommend or execute purchase-order adjustments within budget caps.',
  },
  {
    num: '08',
    title: 'Bounded Governance & Audit Logging',
    desc: 'Every autonomous decision, tool call, and human approval is recorded in replayable audit logs for full enterprise accountability.',
  },
];

const AGENTIC_WHY_PILLARS = [
  {
    title: 'Evaluation Before Autonomy',
    desc: 'Every agent graph is stress-tested in sandboxed simulations against golden datasets and adversarial inputs before touching live production systems.',
    points: ['Sandboxed dry-run mode', 'Golden-set eval harnesses', 'Tool-call accuracy benchmarks', 'Adversarial safety checks'],
    image: '/images/agentic-ai/agentic-ai-features-img1_5w2V.webp',
  },
  {
    title: 'Human-in-the-Loop by Default',
    desc: 'High-impact financial, legal, or customer-facing actions pause cleanly for human approval inside Slack, Teams, or your operations dashboard.',
    points: ['Configurable approval gates', 'Confidence-based escalation', 'One-click approve or edit', 'Full context handoff'],
    image: '/images/agentic-ai/agentic-ai-features-img2_5w2V.webp',
  },
  {
    title: 'Permission Scoping & Audit Logging',
    desc: 'Agents operate with least-privilege IAM tokens, strict JSON tool contracts, and immutable step-by-step execution traces.',
    points: ['Per-agent IAM scoping', 'Immutable action audit logs', 'PII redaction middleware', 'Loop & spend hard caps'],
    image: '/images/agentic-ai/custom-audit-logging-4k.jpg',
  },
  {
    title: 'Modular Design & Live Observability',
    desc: 'Swap models, add new MCP tools, and inspect live latency, token spend, and trace replays without rewriting your core orchestration layer.',
    points: ['Vendor-neutral model routing', 'MCP tool extensibility', 'LangSmith trace telemetry', 'Zero agency handoffs'],
    image: '/images/agentic-ai/agentic-ai-services-tab-top-row-img_5w2V.webp',
  },
];

const AGENTIC_STACK_TABS = [
  {
    id: 'frameworks',
    label: 'Agent Frameworks',
    items: [
      { name: 'LangGraph', icon: '/images/agentic-ai/langgraph_5w2V.svg', white: true },
      { name: 'CrewAI', icon: '/images/agentic-ai/crewai_5w2V.svg', white: true },
      { name: 'AutoGen', icon: '/images/agentic-ai/autogen_5w2V.svg', white: true },
      { name: 'Semantic Kernel', icon: '/images/agentic-ai/semantic-kernel_5w2V.svg', white: true },
      { name: 'LangSmith', icon: '/images/agentic-ai/langsmith-tech_5w2V.svg', white: true },
      { name: 'Bedrock Agents', icon: '/images/agentic-ai/amazon-bedrock-agents_5w2V.svg', white: true },
    ],
  },
  {
    id: 'models-cloud',
    label: 'Models & Cloud Platforms',
    items: [
      { name: 'OpenAI', icon: '/images/agentic-ai/open-ai-logo-1_5w2V.svg', white: true },
      { name: 'Anthropic', icon: '/images/agentic-ai/anthropic-icon_5w2V.svg', white: true },
      { name: 'Google Gemini', icon: '/images/agentic-ai/gemini_5w2V.svg', white: false },
      { name: 'Vertex AI', icon: '/images/agentic-ai/vertex-ai_5w2V.svg', white: false },
      { name: 'AWS Bedrock', icon: '/images/agentic-ai/aws-bedrock-1_5w2V.svg', white: true },
      { name: 'Azure AI Studio', icon: '/images/agentic-ai/azure-ai-studio_5w2V.svg', white: false },
    ],
  },
  {
    id: 'data-memory',
    label: 'Memory & Vector Stores',
    items: [
      { name: 'Pinecone', icon: '/images/agentic-ai/pinecone_5w2V.svg', white: true },
      { name: 'PostgreSQL', icon: '/images/agentic-ai/postgresql_5w2V.svg', white: false },
      { name: 'Redis', icon: '/images/agentic-ai/redis_5w2V.svg', white: false },
      { name: 'Databricks', icon: '/images/agentic-ai/databricks_5w2V.svg', white: false },
      { name: 'Snowflake', icon: '/images/agentic-ai/snowflake_5w2V.svg', white: false },
      { name: 'Open-Weight LLMs', icon: '/images/agentic-ai/open-weight-llms_5w2V.svg', white: true },
    ],
  },
  {
    id: 'integrations',
    label: 'Enterprise Connectors & Infra',
    items: [
      { name: 'MuleSoft', icon: '/images/agentic-ai/mulesoft_5w2V.svg', white: false },
      { name: 'Boomi', icon: '/images/agentic-ai/boomi_5w2V.svg', white: false },
      { name: 'ServiceNow', icon: '/images/agentic-ai/servicenow-1_5w2V.svg', white: false },
      { name: 'Stripe', icon: '/images/agentic-ai/stripe-1_5w2V.svg', white: false },
      { name: 'Kubernetes', icon: '/images/agentic-ai/kubernetes_5w2V.svg', white: false },
      { name: 'Docker', icon: '/images/agentic-ai/docker-1_5w2V.svg', white: false },
    ],
  },
];

const AGENTIC_LIFECYCLE = [
  {
    step: '01',
    title: 'Workflow & Authority Scoping',
    desc: 'We map target business processes and define exact boundaries between autonomous execution and mandatory human approval.',
  },
  {
    step: '02',
    title: 'Tooling, MCP & Memory Design',
    desc: 'We build typed API connectors, Model Context Protocol (MCP) tools, and persistent state/vector memory schemas.',
  },
  {
    step: '03',
    title: 'Agent Graph & Guardrail Build',
    desc: 'We implement multi-agent state graphs with deterministic routing, loop caps, spend limits, and PII redaction.',
  },
  {
    step: '04',
    title: 'Sandbox Simulation & Evaluation',
    desc: 'We run hundreds of real-world and adversarial edge cases in dry-run sandboxes before enabling live write actions.',
  },
  {
    step: '05',
    title: 'Phased Production Rollout',
    desc: 'We launch inside your private cloud VPC with human-in-the-loop review queues and live trace observability.',
  },
  {
    step: '06',
    title: 'Continuous Monitoring & Tuning',
    desc: 'Telemetry tracks task completion rates, escalation frequency, and token unit economics so reliability compounds.',
  },
];

const AGENTIC_FAQS = [
  {
    q: 'How do multi-agent systems coordinate complex enterprise workflows?',
    a: 'Using structured state-graph orchestration (such as LangGraph), specialized agents handle distinct roles—retrieval, compliance validation, drafting, and API execution—sharing persistent memory while passing verified state cleanly.',
  },
  {
    q: 'How do you keep autonomous AI agents safe in live production?',
    a: 'We enforce bounded autonomy: least-privilege IAM permissions per agent, JSON-schema-validated tool calls, loop and token-spend caps, human-in-the-loop approval gates for sensitive actions, and immutable audit logs.',
  },
  {
    q: 'How is Agentic AI different from traditional RPA or chatbots?',
    a: 'Chatbots only respond to prompts and RPA breaks whenever UI layouts change. Agentic AI reasons over unstructured emails, PDFs, and live APIs, adapts to exceptions, and completes end-to-end tasks.',
  },
  {
    q: 'Can agents integrate with our existing ERP, CRM, and databases?',
    a: 'Yes. We expose typed REST, GraphQL, and Model Context Protocol (MCP) connectors into Salesforce, HubSpot, Odoo, ERPNext, SAP, ServiceNow, and PostgreSQL with idempotent safeguards.',
  },
  {
    q: 'How long does it take to deploy a production agentic workflow?',
    a: 'A focused single-workflow agent with human approval gates typically launches in 4–6 weeks. Multi-agent, cross-department orchestrations with deep ERP integration take 8–16 weeks.',
  },
  {
    q: 'Who owns the agent code, prompts, and audit logs?',
    a: 'You retain 100% ownership of all source code, agent graphs, tool schemas, and execution logs—deployed inside your own cloud VPC.',
  },
];

export default function AgenticAiPageContent() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const [activeCapId, setActiveCapId] = useState<string>(AGENTIC_CAPABILITIES[0].id);
  const [activeWhyIdx, setActiveWhyIdx] = useState<number>(0);
  const [activeStackTab, setActiveStackTab] = useState<string>(AGENTIC_STACK_TABS[0].id);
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
    AGENTIC_CAPABILITIES.find((c) => c.id === activeCapId) || AGENTIC_CAPABILITIES[0];
  const activeStack =
    AGENTIC_STACK_TABS.find((t) => t.id === activeStackTab) || AGENTIC_STACK_TABS[0];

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
        <section className="ind-cinematic-hero" aria-labelledby="agentic-hero-title">
          <div className="ind-cinematic-media" aria-hidden="true">
            <video
              className="ind-cinematic-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src="/videos/covers/ai-rpa.mp4" type="video/mp4" />
            </video>
            <div className="ind-cinematic-scrim" />
          </div>

          <div className="ind-cinematic-content sdp-cinematic-content">
            <span className="ind-cinematic-eyebrow">Agentic AI Engineering</span>
            <h1 className="ind-cinematic-title" id="agentic-hero-title">
              Autonomous Agentic AI Built With Bounded Enterprise Control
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

        {/* 2. 8 AGENTIC AI SERVICES EXPLORER */}
        <section className="spx-ais-dark-band" aria-labelledby="agentic-cap-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="agentic-cap-heading" className="spx-ais-heading-wht">
                End-to-End Agentic AI Development Services
              </h2>
              <p className="spx-ais-subhead-wht">
                Purpose-built autonomous agents that coordinate across your CRM, ERP, and cloud APIs while remaining observable, reversible, and accountable.
              </p>
            </div>

            <div className="spx-aidev-explorer">
              <div className="spx-aidev-cap-list" role="tablist" aria-label="Agentic AI Services">
                {AGENTIC_CAPABILITIES.map((cap) => {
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

        {/* 3. AGENTIC MODELS & ORCHESTRATION ECOSYSTEM (DARK COLORED TILES) */}
        <section className="spx-models-dark-band" aria-labelledby="agentic-models-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="agentic-models-heading" className="spx-ais-heading-black">
                Agentic Models &amp; Orchestration Frameworks We Engineer With
              </h2>
              <p className="spx-ais-subhead-black">
                Vendor-neutral multi-agent orchestration combining frontier reasoning models, open-weight LLMs, and deterministic state graphs.
              </p>
            </div>

            <div className="spx-models-dark-grid">
              {AGENTIC_MODELS.map((model) => (
                <div key={model.name} className="spx-models-dark-tile">
                  <div className="spx-models-dark-badge">
                    <AgenticModelColorIcon
                      name={model.name}
                      color={model.color}
                      badgeText={model.badgeText}
                    />
                  </div>
                  <h3 className="spx-models-dark-name">{model.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. BLACK CTA BANNER #1 */}
        <section className="spx-aidev-cta-section" aria-label="Agentic AI Strategy">
          <div className="spx-ais-container">
            <div className="spx-aidev-cta-card">
              <div className="spx-aidev-cta-copy">
                <h2 className="spx-aidev-cta-title">
                  Upgrade Brittle Automation to Bounded Autonomous Agents
                </h2>
                <p className="spx-aidev-cta-desc">
                  Design multi-agent workflows wired into your ERP, CRM, and Slack approvals with full auditability inside your own cloud VPC.
                </p>
                <button
                  type="button"
                  className="spx-ais-maturity-btn"
                  onClick={handleOpenContact}
                >
                  Schedule an Agentic Architecture Call →
                </button>
              </div>
              <div className="spx-aidev-cta-media">
                <img
                  src="/images/agentic-ai/agentic-ai-cta1_5w2V.webp"
                  alt="SPANYX Agentic AI Architecture"
                  className="spx-aidev-cta-img"
                  loading="lazy"
                 width={912} height={357}/>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 8 AGENTIC AI SOLUTIONS (BLACK #000 STICKY STACKING SCROLL) */}
        <section className="spx-ais-solutions-band" aria-labelledby="agentic-solutions-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-solutions-sticky-header">
              <h2 id="agentic-solutions-heading" className="spx-ais-heading-black">
                Agentic AI Solutions Across Business Functions
              </h2>
              <p className="spx-ais-subhead-black">
                Autonomous systems engineered to execute complex multi-step workflows across operations, finance, IT, and customer service.
              </p>
            </div>

            <div className="spx-ais-solutions-list">
              {AGENTIC_SOLUTIONS.map((sol, idx) => (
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

        {/* 6. WHY CHOOSE SPANYX FOR AGENTIC AI (CARD + DROPDOWN SPLIT) */}
        <section className="spx-ais-why-section" aria-labelledby="agentic-why-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-why-card">
              <div className="spx-ais-why-left">
                <h2 id="agentic-why-heading" className="spx-ais-why-title">
                  Why Engineering Teams Choose SPANYX for Agentic AI
                </h2>
                <p className="spx-ais-why-desc">
                  Bounded autonomy, sandboxed evaluations, and human-in-the-loop governance built into every agent graph.
                </p>
              </div>

              <div className="spx-ais-why-right">
                {AGENTIC_WHY_PILLARS.map((pillar, idx) => {
                  const isOpen = activeWhyIdx === idx;
                  return (
                    <div
                      key={pillar.title}
                      className={`spx-ais-why-item${isOpen ? ' is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="spx-ais-why-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setActiveWhyIdx(idx)}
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

        {/* 7. 16 INDUSTRIES WE SERVE */}
        <section className="spx-ais-dark-industries" aria-labelledby="agentic-industries-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="agentic-industries-heading" className="spx-ais-heading-wht">
                Industries We Serve With Agentic AI
              </h2>
              <p className="spx-ais-subhead-wht">
                Autonomous, audit-ready workflows tailored to domain rules and live APIs across 16 sectors.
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

        {/* 8. AGENTIC AI TECH STACK */}
        <section className="spx-aidev-stack-band" aria-labelledby="agentic-stack-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="agentic-stack-heading" className="spx-ais-heading-black">
                Agentic AI Tech Stack &amp; Infrastructure
              </h2>
              <p className="spx-ais-subhead-black">
                Production orchestration graphs, persistent memory stores, and enterprise iPaaS connectors built for reliable autonomous execution.
              </p>
            </div>

            <div className="spx-aidev-stack-tabs" role="tablist" aria-label="Agentic AI Stack Categories">
              {AGENTIC_STACK_TABS.map((cat) => (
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
                    className={`spx-aidev-stack-icon${tech.white ? ' is-white' : ''}`}
                    loading="lazy"
                   width={1200} height={800}/>
                  <span className="spx-aidev-stack-name">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. 6-STEP AGENTIC AI DELIVERY PROCESS (INTERACTIVE ACCORDION) */}
        <section className="spx-lifecycle-accordion-band" aria-labelledby="agentic-lifecycle-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="agentic-lifecycle-heading" className="spx-ais-heading-black">
                Our Agentic AI Delivery Process
              </h2>
              <p className="spx-ais-subhead-black">
                A structured six-stage methodology from authority scoping and MCP tool design to sandbox simulation and monitored rollout.
              </p>
            </div>

            <div className="spx-lifecycle-accordion-box">
              {AGENTIC_LIFECYCLE.map((item, idx) => {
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
                              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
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

        {/* 10. BLACK CTA BANNER #2 */}
        <section className="spx-aidev-cta-section" aria-label="Start Agentic AI Project">
          <div className="spx-ais-container">
            <div className="spx-aidev-cta-card">
              <div className="spx-aidev-cta-copy">
                <h2 className="spx-aidev-cta-title">
                  Build Production Agentic AI With Full Source-Code &amp; Audit Ownership
                </h2>
                <p className="spx-aidev-cta-desc">
                  Review your multi-step workflows, MCP tool integrations, and HITL governance requirements directly with our senior engineers.
                </p>
                <button
                  type="button"
                  className="spx-ais-maturity-btn"
                  onClick={handleOpenContact}
                >
                  Book a Free Demo →
                </button>
              </div>
              <div className="spx-aidev-cta-media">
                <img
                  src="/images/agentic-ai/agentic-ai-cta2_5w2V.webp"
                  alt="SPANYX Multi-Agent Platform"
                  className="spx-aidev-cta-img"
                  loading="lazy"
                 width={912} height={357}/>
              </div>
            </div>
          </div>
        </section>

        {/* 11. STANDARD SPANYX FAQ SECTION */}
        <HomeCaseStudiesShowcase />

        <section className="ind-faq-section spx-ais-faq-wrap" aria-labelledby="agentic-faq-heading">
          <div className="ind-faq-container">
            <div className="ind-faq-header">
              <h2 id="agentic-faq-heading" className="ind-section-title">
                Frequently Asked Questions
              </h2>
              <p className="ind-section-subtitle">
                Clear answers on multi-agent orchestration, bounded autonomy, MCP tool safety, and VPC ownership.
              </p>
            </div>

            <div className="ind-faq-columns">
              {[
                AGENTIC_FAQS.slice(0, Math.ceil(AGENTIC_FAQS.length / 2)),
                AGENTIC_FAQS.slice(Math.ceil(AGENTIC_FAQS.length / 2)),
              ].map((colFaqs, colIdx) => {
                const offset = colIdx === 0 ? 0 : Math.ceil(AGENTIC_FAQS.length / 2);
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

        {/* 12. 3 RELEVANT BLOGS ABOVE CONTACT US FORM */}
        <RelatedBlogsSection
          slug="agentic-ai"
          contextLabel="Agentic AI"
        />
      </main>

      <Footer onOpenContact={(btn) => handleOpenContact(btn)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
