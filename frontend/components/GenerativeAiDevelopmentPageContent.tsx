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

const GENAI_CAPABILITIES = [
  {
    id: 'genai-consulting',
    title: 'Generative AI Consulting & Readiness',
    desc: 'We evaluate your data readiness, build-vs-buy trade-offs, and unit economics to deliver a practical GenAI roadmap focused on measurable operational ROI.',
    deliverables: ['Use-Case & ROI Audit', 'Model & VPC Selection', 'Governance & Risk Plan'],
  },
  {
    id: 'model-dev',
    title: 'Custom Generative AI Model Development',
    desc: 'Build domain-specific generative AI systems—from enterprise RAG copilots to multimodal content engines—tailored to your proprietary workflows and schemas.',
    deliverables: ['Custom RAG Pipelines', 'Structured JSON Generation', 'Evaluation Harnesses'],
  },
  {
    id: 'architecting',
    title: 'AI Model Architecting & System Design',
    desc: 'Design fault-tolerant model orchestration, hybrid vector + SQL retrieval, semantic caching, and low-latency streaming APIs built for production scale.',
    deliverables: ['Hybrid Retrieval Design', 'Semantic Caching Layer', 'Latency & Cost Routing'],
  },
  {
    id: 'fine-tuning',
    title: 'AI Model Fine-Tuning & LoRA Adaptation',
    desc: 'Fine-tune open-weight and frontier models on your curated datasets using LoRA, QLoRA, and RLHF so outputs match strict legal, clinical, or brand standards.',
    deliverables: ['Dataset Curation & Cleaning', 'LoRA / QLoRA Training', 'Golden-Set Benchmarks'],
  },
  {
    id: 'replication',
    title: 'Model Replication & Distillation',
    desc: 'Distill heavy frontier-model behaviors into compact, private models hosted in your own VPC—cutting inference latency and per-token spend by up to 80%.',
    deliverables: ['Teacher-Student Distillation', 'Synthetic Data Generation', 'Private VPC Inference'],
  },
  {
    id: 'integration',
    title: 'Enterprise Integration & Deployment',
    desc: 'Embed generative AI copilots directly inside your ERP, CRM, SharePoint, Notion, and customer-facing web or mobile products with SSO and RBAC enforcement.',
    deliverables: ['ERP & CRM Connectors', 'Row-Level Permissions', 'CI/CD Model Rollouts'],
  },
  {
    id: 'data-rag',
    title: 'Data Engineering & Knowledge Pipelines',
    desc: 'Parse complex PDFs, scanned invoices, tables, and audio recordings into clean, incrementally synced vector indexes with inline citation verification.',
    deliverables: ['Table-Aware PDF Parsing', 'Incremental Index Sync', 'Citation Verification'],
  },
  {
    id: 'maintenance',
    title: 'Continuous Upgrades & Observability',
    desc: 'Keep your generative AI systems accurate over time with automated drift monitoring, prompt regression testing, and smooth model version upgrades.',
    deliverables: ['Hallucination Telemetry', 'Prompt Version Control', 'Ongoing Model Tuning'],
  },
];

const GENAI_SOLUTIONS = [
  {
    num: '01',
    title: 'Enterprise Knowledge & RAG Copilots',
    desc: 'Connect LLMs dynamically to internal wikis, PDFs, SharePoint, and SQL databases so teams get instant, source-cited answers governed by user permissions.',
  },
  {
    num: '02',
    title: 'Automated Document, Contract & Proposal Drafting',
    desc: 'Generate compliance-checked legal clauses, RFP responses, vendor agreements, and executive briefs directly from structured templates and enterprise records.',
  },
  {
    num: '03',
    title: 'Code Generation, Testing & DevOps Copilots',
    desc: 'Accelerate engineering teams with codebase-aware PR reviewers, automated unit-test generators, API documentation assistants, and CI/CD incident triage.',
  },
  {
    num: '04',
    title: 'Multimodal Image, Design & Media Generation',
    desc: 'Deploy controlled diffusion and vision pipelines for product visualization, catalog staging, creative variations, and automated brand-asset tagging.',
  },
  {
    num: '05',
    title: 'Natural-Language-to-SQL & BI Analytics',
    desc: 'Help executives and operations managers query live PostgreSQL, Snowflake, or BigQuery warehouses in plain English with verified SQL and charts.',
  },
  {
    num: '06',
    title: 'Personalized Catalog, Marketing & Localization',
    desc: 'Produce SEO-aligned product descriptions, multi-region campaign copy, and localized storefront content in seconds with strict brand-voice guardrails.',
  },
  {
    num: '07',
    title: 'Clinical & Healthcare Documentation Assistants',
    desc: 'Summarize patient intake notes, structure EHR entries, and extract lab findings inside HIPAA-aligned private VPC environments with zero external retention.',
  },
  {
    num: '08',
    title: 'Financial Research, Risk & Compliance Summaries',
    desc: 'Analyze earnings filings, KYC packets, and transaction anomalies to produce auditable analyst memos with linked source evidence.',
  },
  {
    num: '09',
    title: 'Synthetic Data Generation for QA & Training',
    desc: 'Generate privacy-safe synthetic tabular, text, and edge-case datasets to test software pipelines and train downstream ML models without exposing PII.',
  },
  {
    num: '10',
    title: 'Audio, Speech & Meeting Intelligence',
    desc: 'Transcribe multilingual calls, extract structured action items, and sync follow-up tasks automatically into Jira, Slack, or your CRM.',
  },
];

const GENAI_MODELS = [
  { name: 'OpenAI GPT Models', color: '#10A37F', badgeText: 'GPT' },
  { name: 'Google Gemini / PaLM', color: '#4285F4', badgeText: 'GM' },
  { name: 'Anthropic Claude', color: '#D97757', badgeText: 'CL' },
  { name: 'Hugging Face', color: '#FACC15', badgeText: 'HF' },
  { name: 'Transformers', color: '#F97316', badgeText: 'TR' },
  { name: 'Stable Diffusion', color: '#8B5CF6', badgeText: 'SD' },
  { name: 'Midjourney Workflows', color: '#38BDF8', badgeText: 'MJ' },
  { name: 'GANs & CycleGAN', color: '#EC4899', badgeText: 'GAN' },
  { name: 'VAEs & VQ-VAE', color: '#06B6D4', badgeText: 'VAE' },
];

function GenAiModelColorIcon({ name, color, badgeText }: { name: string; color: string; badgeText: string }) {
  if (name === 'Anthropic Claude') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'Google Gemini / PaLM') {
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
  if (name === 'Stable Diffusion') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2.2" />
        <circle cx="9.5" cy="10" r="1.6" fill="#FACC15" />
        <circle cx="14.5" cy="10" r="1.6" fill="#38BDF8" />
        <circle cx="12" cy="14.5" r="1.6" fill="#EC4899" />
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

const GENAI_STACK_TABS = [
  {
    id: 'llms-genai',
    label: 'Generative Architectures',
    items: [
      { name: 'OpenAI GPT', icon: '/images/generative-ai/gpt-tech-icon_c86d.svg', white: false },
      { name: 'Hugging Face', icon: '/images/generative-ai/hf-tech-icon_c86d.svg', white: false },
      { name: 'Transformers', icon: '/images/generative-ai/transformers-tech-icon_c86d.svg', white: true },
      { name: 'GANs', icon: '/images/generative-ai/gan-tech-icon_c86d.svg', white: true },
      { name: 'CycleGAN', icon: '/images/generative-ai/cycle-gan-tech-icon_c86d.svg', white: true },
      { name: 'Pix2Pix', icon: '/images/generative-ai/pix-2-pix-tech-icon_c86d.svg', white: true },
      { name: 'VAE', icon: '/images/generative-ai/vae-tech-icon_c86d.svg', white: true },
      { name: 'Autoencoders', icon: '/images/generative-ai/autoencoders-tech-icon_c86d.svg', white: true },
    ],
  },
  {
    id: 'frameworks',
    label: 'Deep Learning Frameworks',
    items: [
      { name: 'PyTorch', icon: '/images/generative-ai/pytorch-tech-icon_c86d.svg', white: false },
      { name: 'TensorFlow', icon: '/images/generative-ai/tensorflow-tech-icon_c86d.svg', white: false },
      { name: 'Keras', icon: '/images/generative-ai/keras-tech-icon_c86d.svg', white: false },
      { name: 'FastAI', icon: '/images/generative-ai/fast-ai-tech-icon_c86d.svg', white: true },
      { name: 'Scikit-learn', icon: '/images/generative-ai/scikit-learn-tech-icon_c86d.svg', white: false },
      { name: 'AllenNLP', icon: '/images/generative-ai/allen-nlp-tech-icon_c86d.svg', white: true },
      { name: 'GPyTorch', icon: '/images/generative-ai/gpytorch-tech-icon_c86d.svg', white: true },
      { name: 'DeepMind Sonnet', icon: '/images/generative-ai/deepmind-sonnet-tech-icon_c86d.svg', white: true },
    ],
  },
  {
    id: 'neural-nets',
    label: 'Neural & Vision Networks',
    items: [
      { name: 'CNN', icon: '/images/generative-ai/cnn-tech-icon_c86d.svg', white: true },
      { name: 'RNN & LSTM', icon: '/images/generative-ai/lstm-tech-icon_c86d.svg', white: true },
      { name: 'ResNet', icon: '/images/generative-ai/resnet-tech-icon_c86d.svg', white: true },
      { name: 'EfficientNet', icon: '/images/generative-ai/efficientnet-tech-icon_c86d.svg', white: true },
      { name: 'Inception', icon: '/images/generative-ai/inception-tech-icon_c86d.svg', white: true },
      { name: 'MobileNet', icon: '/images/generative-ai/mobilenet-tech-icon_c86d.svg', white: true },
      { name: 'DenseNet', icon: '/images/generative-ai/densenet-tech-icon_c86d.svg', white: true },
      { name: 'VGGNet', icon: '/images/generative-ai/vggnet-tech-icon_c86d.svg', white: true },
    ],
  },
  {
    id: 'compute',
    label: 'Compute & Libraries',
    items: [
      { name: 'NVIDIA CUDA', icon: '/images/generative-ai/nvidia-tech-icon_c86d.svg', white: false },
      { name: 'Torch', icon: '/images/generative-ai/torch-tech-icon_c86d.svg', white: true },
      { name: 'MXNet', icon: '/images/generative-ai/mxnet-tech-icon_c86d.svg', white: true },
      { name: 'Caffe', icon: '/images/generative-ai/caffe-tech-icon_c86d.svg', white: true },
      { name: 'Chainer', icon: '/images/generative-ai/chainer-tech-icon_c86d.svg', white: true },
      { name: 'CNTK', icon: '/images/generative-ai/cntk-tech-icon_c86d.svg', white: true },
      { name: 'Theano', icon: '/images/generative-ai/theano-tech-icon_c86d.svg', white: true },
      { name: 'WaveGAN', icon: '/images/generative-ai/wavegan-tech-icon_c86d.svg', white: true },
    ],
  },
];

const GENAI_WHY_PILLARS = [
  {
    title: 'Innovative, Grounded Solutions',
    desc: 'We pair frontier LLMs with hybrid RAG, deterministic tool schemas, and citation checks so generative outputs remain verifiable in production.',
    points: ['Hybrid vector + SQL lookup', 'Inline source citations', 'Deterministic tool schemas', 'Zero policy drift'],
    image: '/images/generative-ai/innovative-solutions_c86d.webp',
  },
  {
    title: 'Seasoned AI & Full-Stack Engineers',
    desc: 'Work directly with senior ML, data, and TypeScript/Python engineers who architect your pipelines end to end with zero agency handoffs.',
    points: ['Direct senior engineering', 'Clean TypeScript & Python', 'Transparent sprint milestones', 'Full source-code ownership'],
    image: '/images/generative-ai/seasoned-experts_c86d.webp',
  },
  {
    title: 'Integrated Workflow Collaboration',
    desc: 'We embed generative AI cleanly into your existing ERP, CRM, Slack, and product interfaces—so teams adopt it without changing how they work.',
    points: ['ERP & CRM connectors', 'Row-level RBAC security', 'Streaming SSE interfaces', 'Human-in-the-loop approvals'],
    image: '/images/generative-ai/integrated-collaboration_c86d.webp',
  },
  {
    title: 'Continuous Upgrades & Cost Control',
    desc: 'Automated evaluation harnesses, semantic caching, and model distillation keep accuracy high and per-token inference spend predictable.',
    points: ['Semantic query caching', 'Tiered model routing', 'Golden-set eval suites', 'Per-tenant token budgets'],
    image: '/images/generative-ai/continuous-upgrades_c86d.webp',
  },
];

const GENAI_LIFECYCLE = [
  {
    step: '01',
    title: 'Data Gathering & Audit',
    desc: 'We inventory your PDFs, databases, APIs, and domain workflows to define clear accuracy, latency, and security targets.',
    icon: '/images/generative-ai/data-gathering_c86d.svg',
  },
  {
    step: '02',
    title: 'Data Preparation & Indexing',
    desc: 'We clean, chunk, anonymize PII, and structure datasets into hybrid vector + keyword indexes with role-based filters.',
    icon: '/images/generative-ai/data-preparation_c86d.svg',
  },
  {
    step: '03',
    title: 'Model Training & Fine-Tuning',
    desc: 'We select, prompt-engineer, or LoRA fine-tune the right foundation or open-weight model for your exact output schemas.',
    icon: '/images/generative-ai/model-training_c86d.svg',
  },
  {
    step: '04',
    title: 'Testing & Golden-Set Validation',
    desc: 'We run automated faithfulness, hallucination, and adversarial prompt-injection evaluations before any production rollout.',
    icon: '/images/generative-ai/testing-and-validation_c86d.svg',
  },
  {
    step: '05',
    title: 'Deployment & System Integration',
    desc: 'We deploy inside your private VPC and connect streaming APIs cleanly into your web apps, ERP, and CRM.',
    icon: '/images/generative-ai/deployment-and-integration_c86d.svg',
  },
  {
    step: '06',
    title: 'Monitoring & Continuous Upgrades',
    desc: 'Live telemetry tracks groundedness, latency, and token spend while human feedback loops drive weekly improvements.',
    icon: '/images/generative-ai/monitoring-and-maintenance_c86d.svg',
  },
];

const GENAI_FAQS = [
  {
    q: 'Should we choose RAG or custom LLM fine-tuning?',
    a: 'Choose RAG when your system needs up-to-date, verifiable facts from internal documents, catalogs, or databases. Choose fine-tuning when you need strict domain syntax, tone, or compact model efficiency. Many production systems combine both.',
  },
  {
    q: 'Will our proprietary company data be used to train public AI models?',
    a: 'No. We deploy via enterprise zero-retention APIs or host open-weight models inside your private AWS, Azure, or GCP VPC so your prompts, documents, and outputs never leave your control.',
  },
  {
    q: 'How do you prevent generative AI hallucinations in enterprise workflows?',
    a: 'We pair hybrid vector + keyword retrieval with inline source citations, JSON schema validation, confidence thresholds, and automated groundedness checks that block or flag unsupported claims.',
  },
  {
    q: 'How do you keep LLM API and GPU inference costs predictable?',
    a: 'We implement semantic caching for recurring queries, tiered model routing (sending simple tasks to fast compact models and complex reasoning to frontier models), prompt compression, and per-tenant token budgets.',
  },
  {
    q: 'Can generative AI integrate with our existing ERP, CRM, or PostgreSQL database?',
    a: 'Yes. We build typed API connectors, natural-language-to-SQL layers, and event-driven webhooks that sync cleanly with Salesforce, HubSpot, Odoo, ERPNext, SAP, SharePoint, and custom databases.',
  },
  {
    q: 'How long does it take to build a production generative AI application?',
    a: 'A focused enterprise RAG copilot or document-extraction pipeline typically launches in 4–6 weeks. Multi-workflow deployments with custom fine-tuning, multimodal processing, and deep ERP integration take 8–12 weeks.',
  },
  {
    q: 'Do you support multimodal generation (images, audio, and documents)?',
    a: 'Yes. We engineer multimodal pipelines combining text LLMs, Whisper speech-to-text, vision OCR for scanned PDFs/receipts, and controlled diffusion workflows for visual assets.',
  },
  {
    q: 'Who owns the code, prompts, vector indexes, and fine-tuned weights?',
    a: 'You retain 100% ownership of all source code, prompt templates, retrieval indexes, and fine-tuned model weights with zero vendor lock-in.',
  },
];

export default function GenerativeAiDevelopmentPageContent() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const [activeCapId, setActiveCapId] = useState<string>(GENAI_CAPABILITIES[0].id);
  const [activeWhyIdx, setActiveWhyIdx] = useState<number>(0);
  const [activeStackTab, setActiveStackTab] = useState<string>(GENAI_STACK_TABS[0].id);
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
    GENAI_CAPABILITIES.find((c) => c.id === activeCapId) || GENAI_CAPABILITIES[0];
  const activeStack =
    GENAI_STACK_TABS.find((t) => t.id === activeStackTab) || GENAI_STACK_TABS[0];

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
        <section className="ind-cinematic-hero" aria-labelledby="genai-hero-title">
          <div className="ind-cinematic-media" aria-hidden="true">
            <video
              className="ind-cinematic-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src="/videos/covers/ai-video.mp4" type="video/mp4" />
            </video>
            <div className="ind-cinematic-scrim" />
          </div>

          <div className="ind-cinematic-content sdp-cinematic-content">
            <span className="ind-cinematic-eyebrow">Generative AI Development</span>
            <h1 className="ind-cinematic-title" id="genai-hero-title">
              Production Generative AI Systems Engineered for Real Work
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

        {/* 2. 8 GENERATIVE AI SERVICES EXPLORER (BLACK SELECTION, NO ICONS) */}
        <section className="spx-ais-dark-band" aria-labelledby="genai-cap-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="genai-cap-heading" className="spx-ais-heading-wht">
                End-to-End Generative AI Development Services
              </h2>
              <p className="spx-ais-subhead-wht">
                From enterprise RAG copilots and LoRA fine-tuning to document automation, we engineer generative AI systems with verifiable grounding and predictable token spend.
              </p>
            </div>

            <div className="spx-aidev-explorer">
              <div className="spx-aidev-cap-list" role="tablist" aria-label="Generative AI Services">
                {GENAI_CAPABILITIES.map((cap) => {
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

        {/* 3. GENERATIVE AI MODELS & ECOSYSTEM (DARK COLORED LOGO TILES) */}
        <section className="spx-models-dark-band" aria-labelledby="genai-models-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="genai-models-heading" className="spx-ais-heading-black">
                Generative AI Models &amp; Architectures We Build With
              </h2>
              <p className="spx-ais-subhead-black">
                Vendor-neutral engineering across frontier LLMs, open-weight transformers, diffusion models, and deep generative architectures.
              </p>
            </div>

            <div className="spx-models-dark-grid">
              {GENAI_MODELS.map((model) => (
                <div key={model.name} className="spx-models-dark-tile">
                  <div className="spx-models-dark-badge">
                    <GenAiModelColorIcon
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
        <section className="spx-aidev-cta-section" aria-label="Custom GenAI Strategy">
          <div className="spx-ais-container">
            <div className="spx-aidev-cta-card">
              <div className="spx-aidev-cta-copy">
                <h2 className="spx-aidev-cta-title">
                  Move From Experimental Prompts to Production Generative AI
                </h2>
                <p className="spx-aidev-cta-desc">
                  Deploy private RAG pipelines, fine-tuned domain models, and automated document workflows inside your cloud VPC with full IP ownership.
                </p>
                <button
                  type="button"
                  className="spx-ais-maturity-btn"
                  onClick={handleOpenContact}
                >
                  Schedule a GenAI Architecture Review →
                </button>
              </div>
              <div className="spx-aidev-cta-media">
                <img
                  src="/images/generative-ai/gpt-cta-img_c86d.webp"
                  alt="SPANYX Generative AI Architecture"
                  className="spx-aidev-cta-img"
                  loading="lazy"
                 width={948} height={441}/>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 10 GENERATIVE AI SOLUTIONS (BLACK #000 STICKY STACKING SCROLL) */}
        <section className="spx-ais-solutions-band" aria-labelledby="genai-solutions-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-solutions-sticky-header">
              <h2 id="genai-solutions-heading" className="spx-ais-heading-black">
                Generative AI Solutions Across Business Functions
              </h2>
              <p className="spx-ais-subhead-black">
                High-impact generative applications engineered around your internal data, compliance boundaries, and operational workflows.
              </p>
            </div>

            <div className="spx-ais-solutions-list">
              {GENAI_SOLUTIONS.map((sol, idx) => (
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

        {/* 6. WHY CHOOSE SPANYX FOR GENERATIVE AI (CARD + DROPDOWN SPLIT) */}
        <section className="spx-ais-why-section" aria-labelledby="genai-why-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-why-card">
              <div className="spx-ais-why-left">
                <h2 id="genai-why-heading" className="spx-ais-why-title">
                  Why Engineering Teams Choose SPANYX for Generative AI
                </h2>
                <p className="spx-ais-why-desc">
                  Direct senior engineering, private VPC security, and production evaluation harnesses that keep generative systems dependable at scale.
                </p>
              </div>

              <div className="spx-ais-why-right">
                {GENAI_WHY_PILLARS.map((pillar, idx) => {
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
        <section className="spx-ais-dark-industries" aria-labelledby="genai-industries-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="genai-industries-heading" className="spx-ais-heading-wht">
                Industries We Serve With Generative AI
              </h2>
              <p className="spx-ais-subhead-wht">
                Domain-grounded generative AI workflows tailored to regulatory standards, terminology, and operational speed across 16 sectors.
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

        {/* 8. GENERATIVE AI TECH STACK & FRAMEWORKS */}
        <section className="spx-aidev-stack-band" aria-labelledby="genai-stack-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="genai-stack-heading" className="spx-ais-heading-black">
                Generative AI Tech Stack &amp; Deep Learning Frameworks
              </h2>
              <p className="spx-ais-subhead-black">
                Open, production-proven model architectures, deep learning libraries, and GPU compute layers selected around your latency and privacy targets.
              </p>
            </div>

            <div className="spx-aidev-stack-tabs" role="tablist" aria-label="Generative AI Stack Categories">
              {GENAI_STACK_TABS.map((cat) => (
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

        {/* 9. 6-STEP GENERATIVE AI DEVELOPMENT PROCESS */}
        <section className="spx-ais-roadmap-section" aria-labelledby="genai-lifecycle-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="genai-lifecycle-heading" className="spx-ais-heading-wht">
                Our Generative AI Development Process
              </h2>
              <p className="spx-ais-subhead-wht">
                A structured six-step lifecycle from data audit and RAG indexing to golden-set evaluation and VPC deployment.
              </p>
            </div>

            <div className="services-bento-grid spx-ais-roadmap-bento-grid">
              {GENAI_LIFECYCLE.map((item) => (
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

        {/* 10. BLACK CTA BANNER #2 */}
        <section className="spx-aidev-cta-section" aria-label="Start Generative AI Project">
          <div className="spx-ais-container">
            <div className="spx-aidev-cta-card">
              <div className="spx-aidev-cta-copy">
                <h2 className="spx-aidev-cta-title">
                  Build Custom Generative AI With Full Source-Code &amp; Data Ownership
                </h2>
                <p className="spx-aidev-cta-desc">
                  Discuss your RAG pipelines, fine-tuning datasets, and private cloud deployment directly with our senior AI engineers.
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
                  src="/images/generative-ai/generative-ai-banner_c86d.webp"
                  alt="SPANYX Generative AI Platform"
                  className="spx-aidev-cta-img"
                  loading="lazy"
                 width={1174} height={650}/>
              </div>
            </div>
          </div>
        </section>

        {/* 11. STANDARD SPANYX FAQ SECTION */}
        <HomeCaseStudiesShowcase />

        <section className="ind-faq-section spx-ais-faq-wrap" aria-labelledby="genai-faq-heading">
          <div className="ind-faq-container">
            <div className="ind-faq-header">
              <h2 id="genai-faq-heading" className="ind-section-title">
                Frequently Asked Questions
              </h2>
              <p className="ind-section-subtitle">
                Clear answers on RAG vs. fine-tuning, data privacy, hallucination control, and token economics.
              </p>
            </div>

            <div className="ind-faq-columns">
              {[
                GENAI_FAQS.slice(0, Math.ceil(GENAI_FAQS.length / 2)),
                GENAI_FAQS.slice(Math.ceil(GENAI_FAQS.length / 2)),
              ].map((colFaqs, colIdx) => {
                const offset = colIdx === 0 ? 0 : Math.ceil(GENAI_FAQS.length / 2);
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
          slug="generative-ai-development"
          contextLabel="Generative AI Development"
        />
      </main>

      <Footer onOpenContact={(btn) => handleOpenContact(btn)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
