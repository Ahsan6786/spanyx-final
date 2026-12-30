'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import DynamicIslandNav from '@/components/DynamicIslandNav';
import SdpMobileMenuButton from '@/components/SdpMobileMenuButton';
import Footer from '@/components/Footer';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import AirborneDiagram from '@/components/AirborneDiagram';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';
import {
  AIRBORNE_CHALLENGES_SOLVED,
  AIRBORNE_COMPARISON_ROWS,
  AIRBORNE_FAQS,
  AIRBORNE_SCENARIOS,
  AIRBORNE_STICKY_PILLARS,
} from '@/data/airborneCaseStudyData';

export default function AirborneCaseStudyContent() {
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
            (prev) => (prev + 1) % AIRBORNE_STICKY_PILLARS.length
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
    AIRBORNE_STICKY_PILLARS[activePillarIdx] || AIRBORNE_STICKY_PILLARS[0];

  const halfFaq = Math.ceil(AIRBORNE_FAQS.length / 2);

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
        {/* 0. CINEMATIC VIDEO HERO */}
        <section className="ind-cinematic-hero" aria-labelledby="airborne-banner-title">
          <div className="ind-cinematic-media" aria-hidden="true">
            <video
              className="ind-cinematic-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src="/videos/covers/ai-copilot.mp4" type="video/mp4" />
            </video>
            <div className="ind-cinematic-scrim" />
          </div>

          <div className="ind-cinematic-content sdp-cinematic-content">
            <p className="ind-cinematic-title" id="airborne-banner-title">
              Airborne — An Affordable OpenAI Skydive Alternative for Mac &amp; Windows
            </p>
            <div className="spx-banner-actions">
              <button
                type="button"
                className="spx-banner-demo-btn"
                onClick={(e) => handleOpenContact(e.currentTarget)}
              >
                Book a Free Demo
              </button>
              <WhatsAppCtaButton variant="banner" label="WhatsApp" />
            </div>
          </div>
        </section>

        {/* A. LIGHT THEME HERO + MOCKUP SHOWCASE (Cleaned) */}
        <section className="sdp-hero spx-mitra-sdp-hero" aria-labelledby="airborne-hero-title">
          <div className="sdp-container">
            <div className="sdp-hero-grid">
              <div className="sdp-hero-copy">
                <h1 className="sdp-hero-category-title" id="airborne-hero-title">
                  Tell Your Computer What to Do in Plain Language
                </h1>

                <p className="sdp-hero-intro">
                  Airborne is a lower-cost, voice and prompt driven AI desktop agent for
                  Mac and Windows that turns plain requests into finished work—from
                  everyday tasks to writing code.
                </p>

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
                <div className="spx-airborne-hero-stage">
                  <img
                    src="/images/case-studies/airborne-mockup-1.jpg"
                    alt="Airborne Studio Display desktop agent interface"
                    className="spx-airborne-hero-img"
                    loading="eager"
                    decoding="async"
                   width={1152} height={864}/>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* A2. WHAT IS AIRBORNE? (Borderless airborne.png + Clean Explanation) */}
        <section className="spx-airborne-what-section" aria-labelledby="what-is-airborne-title">
          <div className="sdp-container">
            <div className="spx-airborne-what-grid">
              <div className="spx-airborne-logo-wrap">
                <img
                  src="/images/case-studies/airborne.webp"
                  alt="Airborne AI Desktop Agent logo"
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="spx-airborne-logo-img"
                />
              </div>

              <div className="spx-airborne-what-copy">
                <p className="spx-cs-eyebrow">WHAT IS AIRBORNE?</p>
                <h2 id="what-is-airborne-title" className="spx-cs-h2">
                  An Affordable OpenAI Skydive Alternative for Mac &amp; Windows
                </h2>
                <p className="spx-mitra-p">
                  For decades, using a computer meant learning its language: menus, icons,
                  shortcuts, and settings. AI desktop agents flip that around—you describe
                  the outcome in your own words, and the software works out the steps.
                </p>
                <p className="spx-mitra-p">
                  OpenAI Skydive brought wide attention to this idea in December 2026, but
                  requires ChatGPT Pro (from $100/month in the US or ₹10,699/month in
                  India) or Business Premium. Airborne is SPANYX&apos;s independent,
                  lower-cost alternative built so students, founders, and small businesses
                  can speak or type plain prompts on both Mac and Windows.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* B. BLACK THEME (#000000) WITH WHITE CARDS: BACKGROUND + PROBLEM STATEMENT */}
        <section className="spx-mitra-dark-section" aria-labelledby="airborne-bg-title">
          <div className="sdp-container">
            <div className="spx-mitra-two-col">
              <div className="spx-mitra-light-on-dark-card">
                <div className="spx-airborne-card-media">
                  <img
                    src="/images/case-studies/airborne-mockup-2.jpg"
                    alt="Airborne working backwards intent planner on MacBook Pro"
                    loading="lazy"
                    className="spx-airborne-card-mockup-img"
                   width={1000} height={750}/>
                </div>
                <p className="spx-cs-eyebrow">PROJECT BACKGROUND</p>
                <h2 id="airborne-bg-title" className="spx-cs-h2">
                  Working Backwards from Desktop AI Agents
                </h2>
                <p className="spx-mitra-p">
                  OpenAI Skydive launched inside the ChatGPT desktop app in December 2026
                  (macOS on 14 December 2026; Windows on 18 December 2026), proving that
                  &ldquo;tell your computer what to do&rdquo; is a practical way to work.
                </p>
                <p className="spx-mitra-p">
                  Airborne is our independent, lower-cost take on that paradigm—built for
                  people who would rather ask in plain words than memorise menus,
                  shortcuts, or settings.
                </p>
                <div className="spx-mitra-what-we-did">
                  <span className="spx-mitra-wwd-kicker">What we did</span>
                  <dl className="spx-mitra-wwd-grid">
                    <div>
                      <dt>Product</dt>
                      <dd>Airborne AI Desktop Agent</dd>
                    </div>
                    <div>
                      <dt>Category</dt>
                      <dd>Voice &amp; Text Computer Control</dd>
                    </div>
                    <div>
                      <dt>Platforms</dt>
                      <dd>Mac and Windows</dd>
                    </div>
                    <div>
                      <dt>Built For</dt>
                      <dd>Students, Founders &amp; Everyday Users</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="spx-mitra-light-on-dark-card">
                <div className="spx-airborne-card-media">
                  <img
                    src="/images/case-studies/airborne-mockup-3.jpg"
                    alt="Airborne code and desktop workflow automation on Studio Display"
                    loading="lazy"
                    className="spx-airborne-card-mockup-img"
                   width={1000} height={750}/>
                </div>
                <p className="spx-cs-eyebrow">PROBLEM STATEMENT</p>
                <h2 id="airborne-problem-title" className="spx-cs-h2">
                  Problem Statement
                </h2>
                <p className="spx-mitra-p">
                  While desktop AI agents show clear promise, existing tools leave major
                  barriers for students, freelancers, and small businesses:
                </p>
                <ul className="spx-mitra-list">
                  <li>
                    <strong>High subscription cost:</strong> Full Skydive access requires
                    ChatGPT Pro (from $100/month in the US or ₹10,699/month in India) or
                    Business Premium, with Pro unavailable in the EEA, UK, and Switzerland.
                  </li>
                  <li>
                    <strong>Typing is a barrier:</strong> Many people think faster than
                    they type, or find long written instructions a chore.
                  </li>
                  <li>
                    <strong>Software is hard to learn:</strong> Every app hides simple
                    outcomes behind unfamiliar menus and shortcuts.
                  </li>
                  <li>
                    <strong>Work is scattered:</strong> One small job often forces jumping
                    between browser, documents, folders, and a code editor.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* B2. LIGHT THEME: PRE-IMPLEMENTATION SCENARIO (5 CARDS) + PROCESS (4 STEPS) */}
        <section className="spx-mitra-scenario-section" aria-labelledby="airborne-scenario-title">
          <div className="sdp-container">
            <div className="spx-mitra-section-head">
              <h2 id="airborne-scenario-title" className="spx-cs-h2">
                Pre-Implementation Scenario
              </h2>
              <p className="spx-cs-sub">
                The everyday gaps that motivated Airborne&apos;s architecture:
              </p>
            </div>

            <div className="spx-airborne-4col-grid">
              {[
                {
                  eyebrow: '01 / ACCESSIBILITY',
                  title: 'Unaffordable Pro Tiers',
                  desc: 'Premium AI subscriptions priced out students, solo founders, and small shops.',
                  img: '/images/case-studies/airborne-as/business-first_002_U-nu.avif',
                },
                {
                  eyebrow: '02 / VOICE-FIRST',
                  title: 'Typing Friction',
                  desc: 'Slow or difficult typing turned routine computer requests into tedious chores.',
                  img: '/images/case-studies/airborne-as/ai-agent-assistant_006_U-nu.avif',
                },
                {
                  eyebrow: '03 / SIMPLICITY',
                  title: 'Menu Complexity',
                  desc: 'Users knew what outcome they wanted but not which menus or shortcuts to click.',
                  img: '/images/case-studies/airborne-as/knowledge-driven_007_U-nu.avif',
                },
                {
                  eyebrow: '04 / UNIFIED FLOW',
                  title: 'Fragmented Context',
                  desc: 'Simple jobs required switching manually across browsers, folders, and editors.',
                  img: '/images/case-studies/airborne-as/knowledge-intelligence_002_U-nu.avif',
                },
              ].map((item) => (
                <article key={item.title} className="spx-airborne-intel-card">
                  <div className="spx-airborne-intel-media">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="spx-airborne-intel-img"
                     width={1200} height={800}/>
                  </div>
                  <div className="spx-airborne-intel-body">
                    <span className="spx-airborne-intel-eyebrow">{item.eyebrow}</span>
                    <h3 className="spx-airborne-intel-title">{item.title}</h3>
                    <p className="spx-airborne-intel-desc">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="spx-mitra-process-wrap">
              <div className="spx-mitra-section-head spx-mitra-section-head--center">
                <h2 className="spx-cs-h2">Process</h2>
              </div>
              <div className="spx-airborne-4col-grid">
                {[
                  {
                    eyebrow: 'STEP 01',
                    title: 'Ask',
                    desc: 'Say it or type it in everyday words, the way you would explain it to a friend.',
                    img: '/images/case-studies/airborne-as/generative-ai_008_U-nu.avif',
                  },
                  {
                    eyebrow: 'STEP 02',
                    title: 'Understand',
                    desc: 'Airborne reads the intent behind your request and breaks it into clear steps.',
                    img: '/images/case-studies/airborne-as/knowledge-intelligence_002_U-nu.avif',
                  },
                  {
                    eyebrow: 'STEP 03',
                    title: 'Act',
                    desc: 'It carries out the desktop task, drafts the message, or writes the code.',
                    img: '/images/case-studies/airborne-as/built-for-scale_005_U-nu.avif',
                  },
                  {
                    eyebrow: 'STEP 04',
                    title: 'Refine',
                    desc: 'Review the output and ask for any change in plain language.',
                    img: '/images/case-studies/airborne-as/designed-for-change_007_U-nu.avif',
                  },
                ].map((step) => (
                  <article key={step.title} className="spx-airborne-intel-card">
                    <div className="spx-airborne-intel-media">
                      <img
                        src={step.img}
                        alt={step.title}
                        loading="lazy"
                        decoding="async"
                        className="spx-airborne-intel-img"
                       width={1200} height={800}/>
                    </div>
                    <div className="spx-airborne-intel-body">
                      <span className="spx-airborne-intel-eyebrow">{step.eyebrow}</span>
                      <h3 className="spx-airborne-intel-title">{step.title}</h3>
                      <p className="spx-airborne-intel-desc">{step.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* C. LIGHT THEME: STICKY SPLIT-SCROLL PROPOSED SOLUTION (5 STUDIO DISPLAY MOCKUPS) */}
        <section className="spx-mitra-sticky-section" aria-labelledby="airborne-solution-title">
          <div className="sdp-container">
            <div className="spx-mitra-section-head spx-mitra-section-head--center">
              <h2 id="airborne-solution-title" className="spx-cs-h2">
                Proposed Solution
              </h2>
            </div>

            <div className="spx-mitra-split-grid">
              <div className="spx-mitra-sticky-col">
                <AirborneDiagram type={activePillar.mockupType} />
              </div>

              <div className="spx-mitra-scroll-col">
                {AIRBORNE_STICKY_PILLARS.map((pillar, idx) => (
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

        {/* D. BLACK THEME (#000000): WHO IT HELPS & EXAMPLE SCENARIOS */}
        <section className="growth-solutions-section" aria-labelledby="airborne-scenarios-title">
          <div className="sdp-container">
            <div className="growth-solutions-header">
              <h2 className="growth-solutions-heading" id="airborne-scenarios-title">
                Who Airborne Helps &amp; Example Scenarios
              </h2>
            </div>

            <div className="growth-solutions-grid">
              {AIRBORNE_SCENARIOS.map((item) => (
                <div key={item.role} className="growth-solution-card">
                  <h3 className="growth-solution-title">{item.role}</h3>
                  <ul className="growth-solution-list">
                    <li className="growth-solution-item">
                      <span className="growth-bullet" aria-hidden="true">•</span>
                      <span className="growth-item-text">
                        <strong>Situation:</strong> {item.situation}
                      </span>
                    </li>
                    <li className="growth-solution-item">
                      <span className="growth-bullet" aria-hidden="true">•</span>
                      <span className="growth-item-text">
                        <strong>Prompt:</strong> {item.prompt}
                      </span>
                    </li>
                    <li className="growth-solution-item">
                      <span className="growth-bullet" aria-hidden="true">•</span>
                      <span className="growth-item-text">
                        <strong>Outcome:</strong> {item.outcome}
                      </span>
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* E. LIGHT THEME: SKYDIVE VS AIRBORNE + ENGINEERING CHALLENGES */}
        <section className="spx-mitra-arch-section" aria-labelledby="airborne-compare-title">
          <div className="sdp-container">
            <div className="spx-mitra-section-head">
              <p className="spx-cs-eyebrow">SIDE-BY-SIDE COMPARISON</p>
              <h2 id="airborne-compare-title" className="spx-cs-h2">
                OpenAI Skydive vs. Airborne at a Glance
              </h2>
            </div>

            <div className="spx-mitra-table-wrap">
              <table className="spx-mitra-table">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th>OpenAI Skydive</th>
                    <th>Airborne</th>
                  </tr>
                </thead>
                <tbody>
                  {AIRBORNE_COMPARISON_ROWS.map((row) => (
                    <tr key={row.aspect}>
                      <td><strong>{row.aspect}</strong></td>
                      <td>{row.skydive}</td>
                      <td>{row.airborne}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="spx-mitra-compare-block">
              <h3 className="spx-mitra-h3">
                Engineering Challenges We Solve
              </h3>
              <div className="spx-mitra-table-wrap">
                <table className="spx-mitra-table">
                  <thead>
                    <tr>
                      <th>Challenge</th>
                      <th>Why It Matters</th>
                      <th>Our Direction</th>
                    </tr>
                  </thead>
                  <tbody>
                    {AIRBORNE_CHALLENGES_SOLVED.map((row) => (
                      <tr key={row.challenge}>
                        <td><strong>{row.challenge}</strong></td>
                        <td>{row.why}</td>
                        <td>{row.direction}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* G. LIGHT THEME: 2-COLUMN FAQ ACCORDION */}
        <section className="ind-faq-section" aria-labelledby="airborne-faq-title">
          <div className="sdp-container">
            <div className="ind-faq-container">
              <div className="ind-section-header ind-faq-header">
                <h2 className="ind-section-title" id="airborne-faq-title">
                  Frequently Asked Questions
                </h2>
                <p className="ind-section-subtitle">
                  Clear answers on Airborne&apos;s Mac and Windows support, pricing goal, voice workflows, and coding assistance.
                </p>
              </div>

              <div className="ind-faq-columns">
                {[AIRBORNE_FAQS.slice(0, halfFaq), AIRBORNE_FAQS.slice(halfFaq)].map(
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
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenContact={(btnEl) => contactOverlayRef.current?.openFrom(btnEl)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
