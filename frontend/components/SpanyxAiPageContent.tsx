'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';

gsap.registerPlugin(ScrollTrigger);

const FLOATING_PILL_LINKS = [
  {
    label: 'AI Services & Solutions',
    href: '/what-we-create/ai-agents/ai-services-solutions',
  },
  {
    label: 'AI Development',
    href: '/what-we-create/ai-agents/ai-development',
  },
  {
    label: 'AI Chatbot Development',
    href: '/what-we-create/ai-agents/ai-chatbot-development',
  },
  {
    label: 'Generative AI Development',
    href: '/what-we-create/ai-agents/generative-ai-development',
  },
  {
    label: 'Agentic AI',
    href: '/what-we-create/ai-agents/agentic-ai',
  },
  {
    label: 'AI Agent Development',
    href: '/what-we-create/ai-agents',
  },
];

const DILEMMA_CARDS = [
  {
    title: 'We optimize your value chains and business processes',
    desc: 'Simplify multi-department approvals, customer triage, and data pipelines with production-grade AI workflows.',
    img: '/images/spanyx-ai/ai-optimisation_Bxc2.webp',
  },
  {
    title: 'We reduce your costs and complexity of developing In-house AI solutions',
    desc: 'Ship faster with our pre-built RAG, evaluation, and security accelerators without building an R&D team from scratch.',
    img: '/images/spanyx-ai/ai-in-house-solutions_Bxc2.webp',
  },
  {
    title: 'We remove barriers to slow AI adoption due to scalability and customization issues',
    desc: 'Engineer deterministic guardrails, role-based permissions, and low-latency inference tailored to your stack.',
    img: '/images/spanyx-ai/ai-adoption_Bxc2.webp',
  },
  {
    title: 'We bring in advanced, certified expertise to integrate AI into your existing workflows',
    desc: 'Connect models smoothly to your ERP, CRM, databases, and cloud VPC without disrupting live operations.',
    img: '/images/spanyx-ai/expertise-integration-ai_Bxc2.webp',
  },
];

const SERVICE_COLUMNS = [
  {
    title: 'AI Strategy & Advisory',
    bullets: [
      'AI Readiness & Maturity Assessment',
      'Responsible AI Frameworks (Ethics, Bias, Governance)',
      'AI Operating Model & COE Setup',
      'AI Cost–Benefit Modelling & Business Case Definition',
      'Model Risk & Compliance Consulting',
    ],
    ctaLabel: 'View AI Services & Solutions',
    href: '/what-we-create/ai-agents/ai-services-solutions',
  },
  {
    title: 'AIaaS',
    bullets: [
      'Native LLM Integration (GPT, LLaMA, Claude)',
      'Vision-as-a-Service (OCR, quality inspection, object detection)',
      'Voice & Speech AI (IVR, speech-to-text, voicebots)',
      'Custom AI API Development',
      'Predictive Analytics API Services (Fraud, Churn)',
    ],
    ctaLabel: 'View AI Development',
    href: '/what-we-create/ai-agents/ai-development',
  },
  {
    title: 'AI Platform Engineering',
    bullets: [
      'LangGraph / LlamaIndex App Development',
      'Multi-Model Orchestration Platforms',
      'AI API Gateway and Middleware Setup',
      'Vector Database & Hybrid Retrieval Pipelines',
      'Automated Evaluation & Observability Harnesses',
    ],
    ctaLabel: 'View Agentic AI Platforms',
    href: '/what-we-create/ai-agents/agentic-ai',
  },
];

const TECH_PARTNERS = [
  {
    name: 'AWS',
    img: '/images/spanyx-ai/ai-aws-partner-img_Bxc2.webp',
    caption: 'Private VPC Bedrock, SageMaker, and ECS/EKS AI deployments.',
  },
  {
    name: 'Azure',
    img: '/images/spanyx-ai/azure-partner-img_Bxc2.webp',
    caption: 'Enterprise Azure OpenAI, Entra ID SSO, and hybrid cloud integration.',
  },
  {
    name: 'Google',
    img: '/images/spanyx-ai/google-partner-img_Bxc2.webp',
    caption: 'High-throughput Vertex AI, Gemini, and BigQuery intelligence.',
  },
  {
    name: 'Nvidia',
    img: '/images/spanyx-ai/nvidia-partner-img_Bxc2.webp',
    caption: 'GPU-accelerated inference, TensorRT, and custom model serving.',
  },
  {
    name: 'Databricks',
    img: '/images/spanyx-ai/databricks-partner-img_Bxc2.webp',
    caption: 'Unified lakehouse governance and enterprise ML feature pipelines.',
  },
  {
    name: 'Salesforce',
    img: '/images/spanyx-ai/salesforce-partner-img_Bxc2.webp',
    caption: 'CRM-grounded AI copilots and automated lead qualification.',
  },
  {
    name: 'OpenAI',
    img: '/images/spanyx-ai/open-ai-bg_Bxc2.webp',
    caption: 'Production GPT, Codex, and multi-agent tool-calling workflows.',
  },
  {
    name: 'Anthropic',
    img: '/images/spanyx-ai/anthropic-bg_Bxc2.webp',
    caption: 'Claude enterprise reasoning, code modernization, and safe automation.',
  },
];

const PHILOSOPHY_CARDS = [
  {
    title: 'Business-First AI Strategy',
    desc: "We don't start with technology; we start with your business objectives. The SpanyXAi consulting-led approach makes sure every AI initiative delivers measurable ROI.",
    img: '/images/spanyx-ai/piller5_Bxc2.webp',
  },
  {
    title: 'Cloud-Native Scalability',
    desc: 'With cloud-native architectures and reliable scalability, we keep your AI systems fast and adaptable across AWS, Azure, and GCP.',
    img: '/images/spanyx-ai/piller4_Bxc2.webp',
  },
  {
    title: 'Security, Ethics & Trust',
    desc: 'For enterprise adoption, trust is non-negotiable. We build AI with private VPC boundaries, responsible AI audits, and compliance at its core.',
    img: '/images/spanyx-ai/piller6_Bxc2.webp',
  },
];

const KNOWLEDGE_ARTICLES = [
  {
    title: 'Engineering an AI Agent Platform from Scratch: A Step-by-Step Guide',
    img: '/images/spanyx-ai/banner_1x-41_Bxc2.webp',
    href: '/blog/engineering-an-ai-agent-platform-from-scratch-a-step-by-step-guide',
  },
  {
    title: 'Understanding a RAG Model: A Complete Beginner-to-Advanced Guide',
    img: '/images/spanyx-ai/banner-9_Bxc2.webp',
    href: '/blog/understanding-a-rag-model-a-complete-beginner-to-advanced-guide',
  },
  {
    title: 'Key Drivers Behind Modern Enterprises Need Custom Generative AI Solutions',
    img: '/images/spanyx-ai/banner-1-1_Bxc2.webp',
    href: '/blog/key-drivers-behind-modern-enterprises-need-custom-generative-ai-solutions',
  },
  {
    title: 'The Multi-Agent AI Revolution: Applications, Benefits, and Industry Trends',
    img: '/images/spanyx-ai/harnessing_the_power_of_ai_banner_Bxc2.webp',
    href: '/blog/the-multi-agent-ai-revolution-applications-benefits-and-industry-trends-spanyx-engineering',
  },
  {
    title: 'Complete Engineering Guide to Agentic AI Companies and Startups in 2026',
    img: '/images/spanyx-ai/banner_1x-28_Bxc2.webp',
    href: '/blog/complete-engineering-guide-to-agentic-ai-companies-and-startups-in-2026',
  },
];

export default function SpanyxAiPageContent() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ecosystemsRef = useRef<HTMLElement>(null);
  const ecosystemsPinRef = useRef<HTMLDivElement>(null);
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const [activePartnerIdx, setActivePartnerIdx] = useState(0);

  useEffect(() => {
    document.documentElement.classList.add('spxai-hide-scrollbar');
    return () => {
      document.documentElement.classList.remove('spxai-hide-scrollbar');
    };
  }, []);

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    // Smooth non-blocking IntersectionObserver reveal for headings and cards
    const revealEls = Array.from(
      rootEl.querySelectorAll<HTMLElement>(
        '.spxai-h2, .spxai-lead, .spxai-dilemma-card, .spxai-partner-card, .spxai-service-col, .spxai-philosophy-card, .spxai-knowledge-card'
      )
    );
    revealEls.forEach((el) => el.classList.add('spxai-reveal'));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));

    // Prevent mobile address-bar resize from triggering ScrollTrigger layout jumps
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Scrub Cloud AI Infrastructure & Foundation Model Ecosystems while CSS sticky pins the viewport
    const ctx = gsap.context(() => {
      const section = ecosystemsRef.current;
      if (section) {
        const total = TECH_PARTNERS.length;

        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          invalidateOnRefresh: true,
          onEnter: () => setActivePartnerIdx(0),
          onLeaveBack: () => setActivePartnerIdx(0),
          onUpdate: (self) => {
            const nextIdx = Math.min(
              total - 1,
              Math.max(0, Math.floor(self.progress * total))
            );
            setActivePartnerIdx((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        });
      }
    }, rootRef);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  const handleOpenContact = (buttonEl: HTMLElement) => {
    contactOverlayRef.current?.openFrom(buttonEl);
  };

  const activePartner = TECH_PARTNERS[activePartnerIdx];

  return (
    <div ref={rootRef} className="spxai-root apple-page-root">
      <Header onOpenContact={handleOpenContact} />

      <main id="main-content">
        {/* 1. HERO SECTION */}
        <section className="spxai-hero">
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet="/images/spanyx-ai/spanyx-ai-hero-mob.webp"
              type="image/webp"
            />
            <img
              src="/images/spanyx-ai/spanyx-ai-hero.webp"
              alt="SpanyXAi Enterprise AI Solutions"
              className="spxai-hero-bg"
              loading="eager"
             width={1280} height={727}/>
          </picture>
          <div className="spxai-hero-scrim" />

          <div className="spxai-hero-inner">
            <h1 className="spxai-wordmark" aria-label="SpanyXAi">
              <span className="sr-only">SPANYX AI Engineering &amp; Enterprise Agents</span>
              <img
                src="/logos/spanyx-ai-logo-white.webp"
                alt="SpanyXAi"
                className="spxai-hero-logo-img"
                loading="eager"
               width={1120} height={386}/>
            </h1>
            <Link href="/xsearch" className="spxai-hero-cta spxai-xsearch-btn">
              <span>XSearch</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </section>

        {/* 2. FLOATING STICKY AI SUB-NAV PILL (Direct Links to Real Pages) */}
        <div className="spxai-pill-bar-wrap">
          <nav className="spxai-pill-bar" aria-label="SpanyXAi Capabilities">
            {FLOATING_PILL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="spxai-pill-btn spxai-pill-direct-link"
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* 3. HOW WE SOLVE YOUR ENTERPRISE AI DILEMMA (Light Theme) */}
        <section className="spxai-section spxai-sec-light">
          <div className="spxai-container">
            <div className="spxai-section-head spxai-section-head-wide">
              <p className="spxai-eyebrow">
                Enterprise AI Development Company | SPANYX AI
              </p>
              <h2 className="spxai-h2">
                Enterprise AI Development &amp; Custom Software Engineering
              </h2>
              <p className="spxai-lead">
                From AI strategy consulting and RAG knowledge systems to autonomous
                AI agents, SPANYX engineers production-ready artificial intelligence
                software that reduces operational bottlenecks and scales ROI.
              </p>
            </div>

            <div className="spxai-dilemma-grid">
              {DILEMMA_CARDS.map((card) => (
                <div key={card.title} className="spxai-dilemma-card">
                  <div className="spxai-dilemma-text">
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                  <div className="spxai-dilemma-img-wrap">
                    <img src={card.img} alt={card.title} loading="lazy"  width={1200} height={800}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ENGINEERING AI SOLUTIONS WITH OPENAI AND ANTHROPIC */}
        <section className="spxai-section">
          <div className="spxai-container">
            <div className="spxai-split-head">
              <h2 className="spxai-h2">
                Custom LLM &amp; Generative AI Engineering With OpenAI and Anthropic
              </h2>
              <button
                type="button"
                className="spxai-blue-cta"
                onClick={(e) => handleOpenContact(e.currentTarget)}
              >
                Book Your AI Advisory Session
              </button>
            </div>

            <div className="spxai-dual-cards">
              <div className="spxai-partner-card spxai-card-openai">
                <img
                  src="/images/spanyx-ai/open-ai-bg_Bxc2.webp"
                  alt="OpenAI GPT and autonomous agent engineering background"
                  className="spxai-card-bg"
                 width={796} height={240}/>
                <div className="spxai-card-body">
                  <img
                    src="/images/spanyx-ai/openai-white_Bxc2.svg"
                    alt="OpenAI"
                    className="spxai-card-brand"
                   width={120} height={40}/>
                  <p className="spxai-card-desc">
                    Production GPT, Codex, and autonomous agent architectures
                    engineered for reliability, low latency, and enterprise scale.
                  </p>
                  <ul className="spxai-card-checks">
                    <li>Custom GPT &amp; Assistants API integration</li>
                    <li>Tool-calling, structured outputs &amp; RAG pipelines</li>
                    <li>Specialization in Codex, agents &amp; security guardrails</li>
                  </ul>
                </div>
              </div>

              <div className="spxai-partner-card spxai-card-anthropic">
                <img
                  src="/images/spanyx-ai/anthropic-bg_Bxc2.webp"
                  alt="Anthropic Claude enterprise AI architecture background"
                  className="spxai-card-bg"
                 width={796} height={240}/>
                <div className="spxai-card-body">
                  <img
                    src="/images/spanyx-ai/anthropic-white_Bxc2.svg"
                    alt="Anthropic"
                    className="spxai-card-brand"
                   width={120} height={40}/>
                  <p className="spxai-card-desc">
                    Taking Claude from proof of concept to production across
                    complex reasoning, enterprise search, and code workflows.
                  </p>
                  <ul className="spxai-card-checks">
                    <li>Claude deployed on AWS Bedrock, Google Cloud or Azure</li>
                    <li>Long-context document analysis &amp; verification</li>
                    <li>Legacy code modernization &amp; workflow automation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. AI SERVICES COLUMNS + 85% AI READINESS BANNER (Light Theme) */}
        <section className="spxai-section spxai-sec-light-alt">
          <div className="spxai-container">
            <div className="spxai-services-grid">
              {SERVICE_COLUMNS.map((col) => (
                <div key={col.title} className="spxai-service-col">
                  <h3>{col.title}</h3>
                  <ul>
                    {col.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <Link href={col.href} className="spxai-outline-pill">
                    {col.ctaLabel} →
                  </Link>
                </div>
              ))}
            </div>

            <div className="spxai-readiness-banner">
              <div className="spxai-readiness-left">
                <div className="spxai-readiness-stat">
                  <span className="spxai-stat-big">85%</span>
                  <span className="spxai-stat-sub">
                    of Enterprise AI Projects Fail Without Data Readiness
                  </span>
                </div>
                <p>
                  Stop guessing if your infrastructure can handle AI. Get an
                  audit of your data maturity, governance, and architecture
                  before you invest a single dollar in development.
                </p>
                <button
                  type="button"
                  className="spxai-hero-cta"
                  onClick={(e) => handleOpenContact(e.currentTarget)}
                >
                  Get Your AI Readiness Report
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 6. STRATEGIC TECHNOLOGY ECOSYSTEMS (Pinned & scrubbed on scroll like We Create) */}
        <section ref={ecosystemsRef} className="spxai-section spxai-ecosystems-section">
          <div ref={ecosystemsPinRef} className="spxai-ecosystems-pin">
            <div className="spxai-container">
              <div className="spxai-section-head spxai-section-head-wide spxai-ecosystems-head">
                <h2 className="spxai-h2 spxai-ecosystems-h2-one-line">
                  Cloud AI Infrastructure &amp; Foundation Model Ecosystems
                </h2>
                <p className="spxai-lead spxai-ecosystems-lead-one-line">
                  SpanyXAi architects and deploys private-VPC AI platforms, MLOps
                  pipelines, and enterprise copilots across leading cloud and LLM
                  foundations.
                </p>
              </div>

              <div className="spxai-partners-showcase">
                <div className="spxai-partners-preview">
                  <div className="spxai-partner-media-stage">
                    {TECH_PARTNERS.map((p, idx) => (
                      <img
                        key={p.name}
                        src={p.img}
                        alt={p.name}
                        loading="eager"
                        decoding="async"
                        className={`spxai-partner-preview-img${idx === activePartnerIdx ? ' is-active' : ''}`}
                       width={1200} height={800}/>
                    ))}
                  </div>
                  <p className="spxai-partner-caption">{activePartner.caption}</p>
                </div>

                <div className="spxai-partners-list">
                  {TECH_PARTNERS.map((p, idx) => (
                    <button
                      key={p.name}
                      type="button"
                      className={`spxai-partner-row${idx === activePartnerIdx ? ' is-active' : ''}`}
                      onMouseEnter={() => setActivePartnerIdx(idx)}
                      onClick={() => setActivePartnerIdx(idx)}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. THE SPANYXAI PHILOSOPHY (Light Theme) */}
        <section className="spxai-section spxai-sec-light">
          <div className="spxai-container">
            <div className="spxai-section-head spxai-section-head-wide">
              <h2 className="spxai-h2 spxai-h2-single-line">
                The SpanyXAi Philosophy (Why SPANYX?)
              </h2>
            </div>

            <div className="spxai-philosophy-grid">
              {PHILOSOPHY_CARDS.map((card) => (
                <div key={card.title} className="spxai-philosophy-card">
                  <img src={card.img} alt={card.title} loading="lazy"  width={1200} height={800}/>
                  <div className="spxai-philosophy-body">
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. THE SPANYXAI KNOWLEDGE CENTRE (Light-Alt Theme) */}
        <section className="spxai-section spxai-sec-light-alt spxai-knowledge-sec">
          <div className="spxai-container">
            <div className="spxai-split-head">
              <h2 className="spxai-h2">
                SpanyXAi Engineering Guides &amp; AI Insights
              </h2>
              <Link href="/blog" className="spxai-outline-pill">
                View All AI Blogs →
              </Link>
            </div>

            <div className="spxai-knowledge-row">
              {KNOWLEDGE_ARTICLES.map((art) => (
                <Link
                  key={art.href}
                  href={art.href}
                  className="spxai-knowledge-card"
                >
                  <div className="spxai-knowledge-img-wrap">
                    <img src={art.img} alt={art.title} loading="lazy"  width={1200} height={800}/>
                  </div>
                  <h3>{art.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenContact={handleOpenContact} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
