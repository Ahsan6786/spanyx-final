'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import DynamicIslandNav from '@/components/DynamicIslandNav';
import SdpMobileMenuButton from '@/components/SdpMobileMenuButton';
import Footer from '@/components/Footer';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import MitraAiDiagram from '@/components/MitraAiDiagram';
import {
  MITRA_ARCHITECTURE_LAYERS,
  MITRA_COMPARISON_ROWS,
  MITRA_ENGINEERING_DOMAINS,
  MITRA_FAQS,
  MITRA_GLOBAL_MARKET_SOLUTIONS,
  MITRA_PATENT_DETAILS,
  MITRA_STICKY_TECH_PILLARS,
} from '@/data/caseStudiesData';

export default function MitraAiCaseStudyContent() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const pillarRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mobileMq = window.matchMedia('(max-width: 1023px)');

    const observer = new IntersectionObserver(
      (entries) => {
        if (mobileMq.matches) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxStr = entry.target.getAttribute('data-pillar-index');
            if (idxStr !== null) {
              setActivePillarIdx(parseInt(idxStr, 10));
            }
          }
        });
      },
      { rootMargin: '-32% 0px -45% 0px', threshold: 0.1 }
    );

    pillarRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    let intervalId: number | undefined;
    const syncMobileAutoCycle = () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
        intervalId = undefined;
      }
      if (mobileMq.matches) {
        intervalId = window.setInterval(() => {
          setActivePillarIdx(
            (prev) => (prev + 1) % MITRA_STICKY_TECH_PILLARS.length
          );
        }, 2000);
      }
    };

    syncMobileAutoCycle();
    mobileMq.addEventListener('change', syncMobileAutoCycle);

    return () => {
      observer.disconnect();
      if (intervalId !== undefined) window.clearInterval(intervalId);
      mobileMq.removeEventListener('change', syncMobileAutoCycle);
    };
  }, []);

  const handleOpenContact = (
    eOrBtn?: React.MouseEvent<HTMLElement> | HTMLElement
  ) => {
    if (eOrBtn && 'currentTarget' in eOrBtn) {
      eOrBtn.preventDefault();
      contactOverlayRef.current?.openFrom(eOrBtn.currentTarget);
      return;
    }
    if (eOrBtn instanceof HTMLElement) {
      contactOverlayRef.current?.openFrom(eOrBtn);
      return;
    }
    const fallback = document.getElementById('navContactBtn');
    if (fallback) contactOverlayRef.current?.openFrom(fallback);
  };

  const activePillar =
    MITRA_STICKY_TECH_PILLARS[activePillarIdx] || MITRA_STICKY_TECH_PILLARS[0];

  const halfFaq = Math.ceil(MITRA_FAQS.length / 2);

  return (
    <div className="sdp-page ind-has-top-banner apple-page-root">
      <DynamicIslandNav onOpenContact={(btn) => handleOpenContact(btn)} />

      <header className="sdp-header">
        <div className="sdp-header-inner">
          <div className="sdp-header-left">
            <Link
              href="/about"
              className="sdp-circle-back-btn"
              title="Back to About"
              aria-label="Back to About"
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
        {/* 0. CINEMATIC VIDEO HERO (Overlays Navbar just like /what-we-create/ai-agents/ai-chatbot-development) */}
        <section className="ind-cinematic-hero" aria-labelledby="mitra-banner-title">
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
            <span className="ind-cinematic-eyebrow">SPANYX AI CASE STUDY · MULTIMODAL INTELLIGENCE</span>
            <p className="ind-cinematic-title" id="mitra-banner-title">
              MitraAI — Turn Every Human Signal into Adaptive Emotional Intelligence
            </p>
            <button
              type="button"
              className="spx-banner-demo-btn"
              onClick={(e) => handleOpenContact(e.currentTarget)}
            >
              Upgrade Your AI Execution
            </button>
          </div>
        </section>

        {/* A. LIGHT THEME HERO + VIDEO SHOWCASE */}
        <section className="sdp-hero spx-mitra-sdp-hero" aria-labelledby="mitra-hero-title">
          <div className="sdp-container">
            <div className="sdp-hero-grid">
              <div className="sdp-hero-copy">
                <h1 className="sdp-hero-category-title" id="mitra-hero-title">
                  Turn Multimodal Human Signals into Context-Aware AI Support
                </h1>

                <p className="sdp-hero-intro">
                  MitraAI is an enterprise-grade affective intelligence architecture combining
                  real-time computer vision, voice prosody analysis, persistent emotional
                  memory, and deterministic behavioural guardrails.
                </p>

                <div className="spx-mitra-patent-strip">
                  <span className="spx-mitra-patent-meta">
                    Indian Patent Application No. 202621109227 A · Published 30 October 2026
                  </span>
                </div>

                <div className="sdp-hero-actions">
                  <Link href="/spanyx-ai" className="sdp-btn-primary">
                    <span>Explore SPANYX AI Engineering</span>
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M4 12L12 4H5.5M12 4V10.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>

                  <button
                    type="button"
                    className="sdp-btn-secondary"
                    onClick={(e) => handleOpenContact(e.currentTarget)}
                  >
                    <span>Book a Free Demo</span>
                  </button>
                </div>
              </div>

              <div className="sdp-hero-visual">
                <div className="spx-mitra-video-stage">
                  <video
                    className="spx-mitra-stage-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                  >
                    <source src="/videos/covers/ai-assisant.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* B. BLACK THEME (#000000) WITH LIGHT/WHITE CARDS: WHAT IS MITRAAI & INNOVATION */}
        <section className="spx-mitra-dark-section" aria-labelledby="mitra-what-is">
          <div className="sdp-container">
            <div className="spx-mitra-two-col">
              <div className="spx-mitra-light-on-dark-card">
                <div className="spx-mitra-card-media">
                  <img
                    src="/images/case-studies/mitra-ai-human-ai.jpg"
                    alt="Human and AI interaction representing MitraAI multimodal intelligence"
                    loading="lazy"
                    className="spx-mitra-asset-img"
                  />
                </div>
                <p className="spx-cs-eyebrow">CLIENT BACKGROUND</p>
                <h2 id="mitra-what-is" className="spx-cs-h2">
                  Client Background
                </h2>
                <p className="spx-mitra-p">
                  The engagement focused on the digital mental wellness and human-AI
                  interaction domain, serving users who require continuous, empathetic,
                  and privacy-first conversational support across global markets.
                </p>
                <p className="spx-mitra-p">
                  Due to privacy and product confidentiality constraints, deployment
                  partner details are not disclosed. However, the initiative centered on
                  engineering a scalable, multimodal affective-intelligence platform
                  that integrates cleanly across web, voice, and gesture interfaces.
                </p>
                <div className="spx-mitra-what-we-did">
                  <span className="spx-mitra-wwd-kicker">What we did</span>
                  <dl className="spx-mitra-wwd-grid">
                    <div>
                      <dt>Solution</dt>
                      <dd>Multimodal AI Mental Wellness &amp; Affective Intelligence Platform</dd>
                    </div>
                    <div>
                      <dt>Industry</dt>
                      <dd>Digital Mental Wellness / Human-AI Interaction</dd>
                    </div>
                    <div>
                      <dt>Deployment</dt>
                      <dd>Global / Web, Voice &amp; Gesture-Accessible Systems</dd>
                    </div>
                    <div>
                      <dt>Consult</dt>
                      <dd>
                        <button
                          type="button"
                          className="spx-mitra-wwd-link"
                          onClick={(e) => handleOpenContact(e.currentTarget)}
                        >
                          Connect with Our AI Engineers →
                        </button>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="spx-mitra-light-on-dark-card">
                <div className="spx-mitra-card-media">
                  <img
                    src="/images/spanyx-ai/piller4_Bxc2.webp"
                    alt="Problem statement and key challenges solved by MitraAI"
                    loading="lazy"
                    className="spx-mitra-asset-img"
                  />
                </div>
                <p className="spx-cs-eyebrow">PROBLEM STATEMENT</p>
                <h2 id="mitra-innovation" className="spx-cs-h2">
                  Problem Statement
                </h2>
                <p className="spx-mitra-p">
                  Existing wellness chatbots struggled to deliver emotionally aware,
                  consistent support, leading to shallow interactions and user drop-off
                  across sessions. Key challenges included:
                </p>
                <ul className="spx-mitra-list">
                  <li>
                    <strong>Loss of context across sessions:</strong> Stateless text
                    chatbots reset every conversation, erasing longitudinal emotional
                    history.
                  </li>
                  <li>
                    <strong>Text-only blind spots:</strong> Conventional NLP missed vocal
                    cadence, facial affect, and non-verbal distress signals.
                  </li>
                  <li>
                    <strong>Unconstrained LLM tone drift:</strong> Generative models lacked
                    deterministic behavioural rules for sensitive conversations.
                  </li>
                  <li>
                    <strong>Privacy &amp; accessibility gaps:</strong> Always-on cameras
                    eroded user trust, while voice-first tools excluded deaf and non-verbal
                    users.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* B2. LIGHT THEME: CURRENT SCENARIO (01-06) + PROCESS (01-05) */}
        <section className="spx-mitra-scenario-section" aria-labelledby="mitra-scenario-title">
          <div className="sdp-container">
            <div className="spx-mitra-section-head">
              <h2 id="mitra-scenario-title" className="spx-cs-h2">
                Pre-Implementation Scenario
              </h2>
              <p className="spx-cs-sub">
                Before implementing the MitraAI architecture:
              </p>
            </div>

            <div className="services-bento-grid">
              {[
                {
                  title: 'Isolated Text Prompts',
                  desc: 'Conversational tools relied on disconnected, text-only exchanges.',
                },
                {
                  title: 'Erased Emotional History',
                  desc: 'Session context was incomplete, reset, or unretained across visits.',
                },
                {
                  title: 'Missed Vocal & Facial Cues',
                  desc: 'Vocal cadence and facial affect signals were ignored completely.',
                },
                {
                  title: 'Missing Tone Guardrails',
                  desc: 'AI replies lacked deterministic safety and behavioural boundaries.',
                },
                {
                  title: 'Privacy & Accessibility Gaps',
                  desc: 'Always-on cameras eroded user trust while non-verbal users lacked gesture support.',
                },
              ].map((item) => (
                <div key={item.title} className="services-bento-card">
                  <div className="services-bento-card-inner">
                    <h3 className="services-bento-card-title">{item.title}</h3>
                    <p className="services-bento-card-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="spx-mitra-process-wrap">
              <div className="spx-mitra-section-head spx-mitra-section-head--center">
                <h2 className="spx-cs-h2">Process</h2>
              </div>
              <div className="services-bento-grid">
                {[
                  {
                    title: 'Consent & Sensing',
                    desc: 'Captures text, voice cadence, optional opt-in camera cues, and hand gestures.',
                  },
                  {
                    title: 'Affective Fusion',
                    desc: 'Live Mood Analysis fuses multi-channel signals into one unified emotional state.',
                  },
                  {
                    title: 'Memory & Forecasting',
                    desc: 'Retains longitudinal mood history and forecasts near-term stress trajectories.',
                  },
                  {
                    title: 'Rule Governance',
                    desc: 'Applies deterministic personality modes, tone boundaries, and safety rules.',
                  },
                  {
                    title: 'Adaptive Delivery',
                    desc: 'Responds via MitraGPT chat, Talk to Mitra voice AI, or gesture-to-sentence output.',
                  },
                ].map((step) => (
                  <div key={step.title} className="services-bento-card">
                    <div className="services-bento-card-inner">
                      <h3 className="services-bento-card-title">{step.title}</h3>
                      <p className="services-bento-card-desc">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* C. LIGHT THEME: STICKY SPLIT-SCROLL TECHNOLOGY DEEP DIVE (Recharts) */}
        <section className="spx-mitra-sticky-section" aria-labelledby="mitra-tech-deep-dive">
          <div className="sdp-container">
            <div className="spx-mitra-section-head spx-mitra-section-head--center">
              <h2 id="mitra-tech-deep-dive" className="spx-cs-h2">
                Proposed Solution
              </h2>
            </div>

            <div className="spx-mitra-split-grid">
              <div className="spx-mitra-sticky-col">
                <MitraAiDiagram type={activePillar.diagramType} />
              </div>

              <div className="spx-mitra-scroll-col">
                {MITRA_STICKY_TECH_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.id}
                    id={pillar.id}
                    ref={(el) => {
                      pillarRefs.current[idx] = el;
                    }}
                    data-pillar-index={idx}
                    className={`spx-mitra-pillar-card${idx === activePillarIdx ? ' is-active' : ''}`}
                    onMouseEnter={() => setActivePillarIdx(idx)}
                  >
                    <h3 className="spx-mitra-pillar-title">{pillar.title}</h3>
                    <p className="spx-mitra-pillar-summary">{pillar.summary}</p>
                    <ul className="spx-mitra-pillar-list">
                      {pillar.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* D. BLACK THEME (#000000): 8 GLOBAL MARKET SOLUTIONS (4x2 Sharp White Cards) */}
        <section className="growth-solutions-section" aria-labelledby="mitra-markets-title">
          <div className="sdp-container">
            <div className="growth-solutions-header">
              <h2 className="growth-solutions-heading" id="mitra-markets-title">
                Use Cases &amp; Market Challenges Solved Globally
              </h2>
            </div>

            <div className="growth-solutions-grid">
              {MITRA_GLOBAL_MARKET_SOLUTIONS.map((item) => (
                <div key={item.region} className="growth-solution-card">
                  <h3 className="growth-solution-title">{item.region}</h3>
                  <ul className="growth-solution-list">
                    <li className="growth-solution-item">
                      <span className="growth-bullet" aria-hidden="true">•</span>
                      <span className="growth-item-text">
                        <strong>Challenge:</strong> {item.marketNeed}
                      </span>
                    </li>
                    <li className="growth-solution-item">
                      <span className="growth-bullet" aria-hidden="true">•</span>
                      <span className="growth-item-text">{item.solution}</span>
                    </li>
                  </ul>
                </div>
              ))}
            </div>

            <div className="growth-solutions-cta-wrap">
              <button
                type="button"
                className="growth-solutions-cta-btn"
                onClick={(e) => handleOpenContact(e.currentTarget)}
              >
                <span>Start a Conversation</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M4 12L12 4M12 4H5.5M12 4V10.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* E. LIGHT THEME: 7-LAYER TECHNICAL ARCHITECTURE & COMPARISON */}
        <section className="spx-mitra-arch-section" aria-labelledby="mitra-arch-title">
          <div className="sdp-container">
            <div className="spx-mitra-section-head">
              <p className="spx-cs-eyebrow">SYSTEM PIPELINE &amp; KEY DIFFERENTIATORS</p>
              <h2 id="mitra-arch-title" className="spx-cs-h2">
                Seven-Layer Architecture &amp; Key Differentiators
              </h2>
              <p className="spx-cs-sub">
                MitraAI orchestrates a seven-layer pipeline connecting Live Mood Analysis,
                MitraGPT, Talk to Mitra, predictive trajectory modeling, and gesture
                accessibility under unified governance.
              </p>
            </div>

            <div className="spx-mitra-table-wrap">
              <table className="spx-mitra-table">
                <thead>
                  <tr>
                    <th scope="col">Layer</th>
                    <th scope="col">Engineering Responsibility</th>
                    <th scope="col">Output Passed Forward</th>
                  </tr>
                </thead>
                <tbody>
                  {MITRA_ARCHITECTURE_LAYERS.map((row) => (
                    <tr key={row.layer}>
                      <th scope="row">{row.layer}</th>
                      <td>{row.responsibility}</td>
                      <td>{row.passesOn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="spx-mitra-compare-block">
              <h3 className="spx-mitra-h3">
                How MitraAI Differs from Conventional Text-Based Chatbots
              </h3>
              <div className="spx-mitra-table-wrap">
                <table className="spx-mitra-table">
                  <thead>
                    <tr>
                      <th scope="col">Category</th>
                      <th scope="col">Conventional Text-Based Chatbot</th>
                      <th scope="col">MitraAI Documented Architecture</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MITRA_COMPARISON_ROWS.map((row) => (
                      <tr key={row.category}>
                        <th scope="row">{row.category}</th>
                        <td>{row.conventional}</td>
                        <td>{row.mitra}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* F. BLACK THEME (#000000) WITH LIGHT/WHITE CARDS: PATENT & SPANYX ENGINEERING */}
        <section id="patent-publication" className="spx-mitra-dark-section" aria-labelledby="mitra-patent-title">
          <div className="sdp-container">
            <div className="spx-mitra-two-col">
              <div className="spx-mitra-light-on-dark-card">
                <p className="spx-cs-eyebrow">INTELLECTUAL PROPERTY RECORD</p>
                <h2 id="mitra-patent-title" className="spx-cs-h2">
                  Granted Patent &amp; Official Record
                </h2>
                <p className="spx-mitra-p">
                  The architecture underlying MitraAI is recorded under Indian Patent
                  Application No. 202621109227 A in the Official Journal of the Patent
                  Office (Issue No. 44/2026).
                </p>
                <dl className="spx-mitra-patent-dl">
                  {MITRA_PATENT_DETAILS.map((row) => (
                    <div key={row.detail} className="spx-mitra-patent-row">
                      <dt>{row.detail}</dt>
                      <dd>{row.info}</dd>
                    </div>
                  ))}
                </dl>
                <div className="spx-mitra-patent-scope">
                  <h3 className="spx-mitra-patent-scope-title">
                    Protected Architecture &amp; Technical Scope
                  </h3>
                  <ul className="spx-mitra-list">
                    <li>
                      <strong>Multimodal Affective Fusion:</strong> Combines facial,
                      vocal, textual, and hand-gesture signals into a unified emotional
                      state vector.
                    </li>
                    <li>
                      <strong>Consent-Gated Visual Sensing:</strong> Keeps camera streams
                      inactive by default and activates visual mood analysis only on
                      explicit user permission.
                    </li>
                    <li>
                      <strong>Persistent Emotional Memory:</strong> Retains longitudinal
                      affective history across sessions with user-controlled retention and
                      deletion safeguards.
                    </li>
                    <li>
                      <strong>Deterministic Rule &amp; Forecast Engine:</strong> Pairs
                      probabilistic emotional trajectory forecasting with rule-governed
                      personality modes and gesture accessibility.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="spx-mitra-light-on-dark-card">
                <div className="spx-mitra-card-media">
                  <img
                    src="/images/spanyx-ai/piller5_Bxc2.webp"
                    alt="SPANYX multimodal AI engineering capabilities"
                    loading="lazy"
                    className="spx-mitra-asset-img"
                  />
                </div>
                <p className="spx-cs-eyebrow">FINAL OUTCOMES &amp; ENTERPRISE CAPABILITIES</p>
                <h2 id="mitra-outcomes-title" className="spx-cs-h2">
                  Final Outcomes &amp; Architectural Impact
                </h2>
                <p className="spx-mitra-p">
                  MitraAI validates how SPANYX engineers production-grade AI systems:
                  unifying multimodal perception, longitudinal memory, deterministic
                  guardrails, and inclusive human-AI interfaces into one resilient platform.
                </p>
                <div className="spx-mitra-domain-list">
                  {MITRA_ENGINEERING_DOMAINS.map((d) => (
                    <div key={d.domain} className="spx-mitra-domain-item">
                      <strong>{d.domain}</strong>
                      <span>{d.capabilities}</span>
                    </div>
                  ))}
                </div>

                <div className="spx-mitra-internal-links">
                  <Link href="/what-we-create/ai-agents">AI Agents &amp; Custom LLM Tools</Link>
                  <Link href="/services">Software Development Services</Link>
                  <Link href="/industries">Industries We Support</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* G. LIGHT THEME: 2-COLUMN FAQ ACCORDION */}
        <section className="ind-faq-section" aria-labelledby="mitra-faq-title">
          <div className="sdp-container">
            <div className="ind-faq-container">
              <div className="ind-section-header ind-faq-header">
                <h2 className="ind-section-title" id="mitra-faq-title">
                  Frequently Asked Questions
                </h2>
                <p className="ind-section-subtitle">
                  Clear answers on architecture, consent, memory, patent status, and AI engineering for MitraAI.
                </p>
              </div>

              <div className="ind-faq-columns">
                {[MITRA_FAQS.slice(0, halfFaq), MITRA_FAQS.slice(halfFaq)].map(
                  (colFaqs, colIdx) => {
                    const offset = colIdx === 0 ? 0 : halfFaq;
                    return (
                      <div key={colIdx} className="ind-faq-col">
                        {colFaqs.map((faq, localIdx) => {
                          const idx = offset + localIdx;
                          const isOpen = openFaqIndex === idx;
                          return (
                            <div
                              key={faq.question}
                              className={`ind-faq-item ${isOpen ? 'is-open' : ''}`}
                            >
                              <button
                                type="button"
                                className="ind-faq-button"
                                onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                                aria-expanded={isOpen}
                              >
                                <h3 className="ind-faq-question">{faq.question}</h3>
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
                                  <p className="ind-faq-answer">{faq.answer}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  }
                )}
              </div>

              <p className="spx-mitra-disclaimer">
                MitraAI is not a medical device and does not diagnose or treat any
                condition. It is not an emergency or crisis service. Anyone in immediate
                danger or distress should contact local emergency services or a qualified
                professional.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenContact={(btnEl) => contactOverlayRef.current?.openFrom(btnEl)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
