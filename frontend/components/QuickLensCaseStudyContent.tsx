'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import DynamicIslandNav from '@/components/DynamicIslandNav';
import SdpMobileMenuButton from '@/components/SdpMobileMenuButton';
import Footer from '@/components/Footer';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import QuickLensDiagram from '@/components/QuickLensDiagram';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';
import {
  QUICKLENS_BEFORE_AFTER_ROWS,
  QUICKLENS_FAQS,
  QUICKLENS_SCALE_ROWS,
  QUICKLENS_STAKEHOLDER_CARDS,
  QUICKLENS_STICKY_PILLARS,
} from '@/data/quicklensCaseStudyData';

export default function QuickLensCaseStudyContent() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const pillarRefs = useRef<Array<HTMLDivElement | null>>([]);
  const programmaticScrollRef = useRef(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  const handleOpenContact = (
    eOrBtn?: React.MouseEvent<HTMLElement> | HTMLElement | null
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

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const syncViewport = () => setIsMobileViewport(mq.matches);
    syncViewport();
    mq.addEventListener('change', syncViewport);
    return () => mq.removeEventListener('change', syncViewport);
  }, []);

  useEffect(() => {
    if (!isMobileViewport) return;
    const timer = window.setInterval(() => {
      setActivePillarIdx((prev) => (prev + 1) % QUICKLENS_STICKY_PILLARS.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [isMobileViewport]);

  useEffect(() => {
    if (isMobileViewport) return;
    const els = pillarRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (programmaticScrollRef.current) return;
        let bestIdx = -1;
        let bestRatio = 0;

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            const idx = Number((entry.target as HTMLElement).dataset.pillarIndex);
            if (!Number.isNaN(idx)) {
              bestRatio = entry.intersectionRatio;
              bestIdx = idx;
            }
          }
        });

        if (bestIdx !== -1) {
          setActivePillarIdx(bestIdx);
        }
      },
      {
        rootMargin: '-28% 0px -42% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isMobileViewport]);

  const activePillar = QUICKLENS_STICKY_PILLARS[activePillarIdx] || QUICKLENS_STICKY_PILLARS[0];
  const halfFaq = Math.ceil(QUICKLENS_FAQS.length / 2);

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
        <section className="ind-cinematic-hero" aria-labelledby="quicklens-banner-title">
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
            <p className="ind-cinematic-title" id="quicklens-banner-title">
              QuickLens — AI Form Analysis for 120,000+ Student Forms at MIT-WPU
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

        {/* A. LIGHT THEME HERO + MOCKUP SHOWCASE (Same as Airborne) */}
        <section className="sdp-hero spx-mitra-sdp-hero" aria-labelledby="quicklens-hero-title">
          <div className="sdp-container">
            <div className="sdp-hero-grid">
              <div className="sdp-hero-copy">
                <h1 className="sdp-hero-category-title" id="quicklens-hero-title">
                  AI Form Analysis in One Click
                </h1>

                <p className="sdp-hero-intro">
                  Built for MIT World Peace University&apos;s Life Transformation Centre
                  (LTC), QuickLens unifies 50,000 to 120,000 annual student forms inside
                  the university ERP and replaces manual reading with one-click AI analysis.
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
                    src="/images/case-studies/quicklens-mockup-1.jpg"
                    alt="QuickLens MIT-WPU ERP Form Analysis Studio Display interface"
                    className="spx-airborne-hero-img"
                    loading="eager"
                    decoding="async"
                   width={1000} height={750}/>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* B. BLACK THEME (#000000) WITH WHITE CARDS: BACKGROUND + PROBLEM STATEMENT */}
        <section className="spx-mitra-dark-section" aria-labelledby="quicklens-bg-title">
          <div className="sdp-container">
            <div className="spx-mitra-two-col">
              <div className="spx-mitra-light-on-dark-card">
                <div className="spx-airborne-card-media">
                  <img
                    src="/images/case-studies/quicklens-mockup-2.jpg"
                    alt="QuickLens one-click bulk AI form analysis on Studio Display"
                    loading="lazy"
                    className="spx-airborne-card-mockup-img"
                   width={1000} height={750}/>
                </div>
                <p className="spx-cs-eyebrow">PROJECT BACKGROUND</p>
                <h2 id="quicklens-bg-title" className="spx-cs-h2">
                  MIT-WPU Life Transformation Centre (LTC)
                </h2>
                <p className="spx-mitra-p">
                  MIT-WPU&apos;s Life Transformation Centre at Boribel (Pune district),
                  officially inaugurated on 12 March 2026, runs a five-day immersive
                  programme uniting agriculture, physical fitness, patriotism, leadership,
                  and spirituality for personal growth.
                </p>
                <p className="spx-mitra-p">
                  With 5,000 to 10,000 students participating each year and submitting 10 to
                  12 forms each, yearly volume reaches 50,000 to 120,000 forms—far beyond
                  what manual assessment could sustain.
                </p>
                <div className="spx-mitra-what-we-did">
                  <span className="spx-mitra-wwd-kicker">What we did</span>
                  <dl className="spx-mitra-wwd-grid">
                    <div>
                      <dt>Institution</dt>
                      <dd>MIT-WPU, Pune</dd>
                    </div>
                    <div>
                      <dt>Programme</dt>
                      <dd>Life Transformation Centre (LTC)</dd>
                    </div>
                    <div>
                      <dt>Annual Scale</dt>
                      <dd>50,000 – 120,000 Forms / Year</dd>
                    </div>
                    <div>
                      <dt>Solution</dt>
                      <dd>ERP Integration + One-Click AI</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="spx-mitra-light-on-dark-card">
                <div className="spx-airborne-card-media">
                  <img
                    src="/images/case-studies/quicklens-mockup-3.jpg"
                    alt="QuickLens class-wise segregation and batch analytics on Studio Display"
                    loading="lazy"
                    className="spx-airborne-card-mockup-img"
                   width={1000} height={750}/>
                </div>
                <p className="spx-cs-eyebrow">PROBLEM STATEMENT</p>
                <h2 id="quicklens-problem-title" className="spx-cs-h2">
                  Problem Statement
                </h2>
                <p className="spx-mitra-p">
                  At 3 minutes per form, reviewing 60,000 to 120,000 responses manually
                  would require 3,000 to 6,000 hours (375 to 750 working days). Five core
                  bottlenecks held teams back:
                </p>
                <ul className="spx-mitra-list">
                  <li>
                    <strong>Time:</strong> Reading every form manually took far more hours
                    than a small coordination team could spare.
                  </li>
                  <li>
                    <strong>Consistency:</strong> Different human reviewers judged similar
                    student reflections differently.
                  </li>
                  <li>
                    <strong>Sorting:</strong> Separating tens of thousands of forms by
                    class or batch by hand was slow and error-prone.
                  </li>
                  <li>
                    <strong>Hidden insight &amp; delay:</strong> Valuable student
                    suggestions stayed buried until after the next batch arrived.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* B1. WHAT CHANGED AFTER QUICKLENS (Simple Clean Before & After Comparison) */}
        <section className="spx-quicklens-ba-section" aria-labelledby="quicklens-ba-title">
          <div className="sdp-container">
            <div className="spx-mitra-section-head spx-mitra-section-head--center">
              <p className="spx-cs-eyebrow">WORKLOAD REDUCTION</p>
              <h2 id="quicklens-ba-title" className="spx-cs-h2">
                What Changed After QuickLens
              </h2>
              <p className="spx-cs-sub">
                Replacing 3,000 to 6,000 hours of manual form reading with one-click ERP-integrated AI analysis.
              </p>
            </div>

            <div className="spx-quicklens-ba-grid">
              <article className="spx-quicklens-ba-card">
                <div className="spx-quicklens-ba-media">
                  <img
                    src="/images/case-studies/quicklens-before.webp"
                    alt="Before QuickLens: staff overwhelmed by stacks of 50,000 to 120,000 student forms"
                    loading="lazy"
                    decoding="async"
                    className="spx-quicklens-ba-img"
                   width={960} height={640}/>
                </div>
                <div className="spx-quicklens-ba-body">
                  <p className="spx-cs-eyebrow">BEFORE QUICKLENS</p>
                  <h3 className="spx-quicklens-ba-title">
                    Manual Reading Backlog (3,000–6,000 Hours/Year)
                  </h3>
                  <p className="spx-quicklens-ba-desc">
                    Coordinators faced 50,000 to 120,000 individual forms each year—requiring
                    manual sorting by class, inconsistent human review, and weeks of effort
                    before insights surfaced.
                  </p>
                </div>
              </article>

              <article className="spx-quicklens-ba-card">
                <div className="spx-quicklens-ba-media">
                  <img
                    src="/images/case-studies/quicklens-after.webp"
                    alt="After QuickLens: relaxed coordinator completing bulk AI form analysis in one click"
                    loading="lazy"
                    decoding="async"
                    className="spx-quicklens-ba-img"
                   width={960} height={640}/>
                </div>
                <div className="spx-quicklens-ba-body">
                  <p className="spx-cs-eyebrow">AFTER QUICKLENS</p>
                  <h3 className="spx-quicklens-ba-title">
                    One-Click AI Analysis Inside the ERP
                  </h3>
                  <p className="spx-quicklens-ba-desc">
                    All forms sit in the university ERP and are analysed in one
                    click—automatically segregating cohorts by class, shortlisting standout
                    students, and surfacing actionable recommendations.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* B2. LIGHT THEME: PRE-IMPLEMENTATION SCENARIO + PROCESS (INTELISYNC-STYLE IMAGE CARDS) */}
        <section className="spx-mitra-scenario-section" aria-labelledby="quicklens-scenario-title">
          <div className="sdp-container">
            <div className="spx-mitra-section-head">
              <h2 id="quicklens-scenario-title" className="spx-cs-h2">
                Pre-Implementation Scenario
              </h2>
              <p className="spx-cs-sub">
                The operational bottlenecks before ERP integration and QuickLens AI:
              </p>
            </div>

            <div className="spx-airborne-4col-grid">
              {[
                {
                  eyebrow: '01 / SCALE BOTTLENECK',
                  title: '120,000 Annual Forms',
                  desc: 'Up to 10,000 students submitting 10–12 forms each created an unmanageable manual reading backlog.',
                  img: '/images/case-studies/airborne-as/business-first_002_U-nu.avif',
                },
                {
                  eyebrow: '02 / MANUAL SORTING',
                  title: 'Error-Prone Grouping',
                  desc: 'Separating student forms by class, batch, and cohort by hand slowed down coordinator reporting.',
                  img: '/images/case-studies/airborne-as/built-for-scale_005_U-nu.avif',
                },
                {
                  eyebrow: '03 / BURIED FEEDBACK',
                  title: 'Missed Top Entries',
                  desc: 'Strong student reflections and sharp problem statements went unnoticed inside massive response piles.',
                  img: '/images/case-studies/airborne-as/knowledge-driven_007_U-nu.avif',
                },
                {
                  eyebrow: '04 / DELAYED ACTION',
                  title: 'Slow Batch Turnaround',
                  desc: 'Late manual findings made it difficult for leadership to act before the next five-day cohort began.',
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
                    title: 'Submit & Store',
                    desc: 'Students submit their 10–12 programme forms directly into MIT-WPU’s unified ERP system.',
                    img: '/images/case-studies/airborne-as/generative-ai_008_U-nu.avif',
                  },
                  {
                    eyebrow: 'STEP 02',
                    title: 'Analyse in One Click',
                    desc: 'QuickLens reads and processes all captured responses in bulk on a single coordinator click.',
                    img: '/images/case-studies/airborne-as/knowledge-intelligence_002_U-nu.avif',
                  },
                  {
                    eyebrow: 'STEP 03',
                    title: 'Segregate by Class',
                    desc: 'Forms are automatically grouped by class, batch, and ERP fields for comparable views.',
                    img: '/images/case-studies/airborne-as/built-for-scale_005_U-nu.avif',
                  },
                  {
                    eyebrow: 'STEP 04',
                    title: 'Identify & Recommend',
                    desc: 'Standout students, problem statements, and service improvement ideas are shortlisted for review.',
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
        <section className="spx-mitra-sticky-section" aria-labelledby="quicklens-solution-title">
          <div className="sdp-container">
            <div className="spx-mitra-section-head spx-mitra-section-head--center">
              <h2 id="quicklens-solution-title" className="spx-cs-h2">
                Proposed Solution
              </h2>
            </div>

            <div className="spx-mitra-split-grid">
              <div className="spx-mitra-sticky-col">
                <QuickLensDiagram type={activePillar.mockupType} />
              </div>

              <div className="spx-mitra-scroll-col">
                {QUICKLENS_STICKY_PILLARS.map((pillar, idx) => (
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

        {/* D. BLACK THEME (#000000): STAKEHOLDER IMPACT & RESPONSIBLE USE */}
        <section className="growth-solutions-section" aria-labelledby="quicklens-impact-title">
          <div className="sdp-container">
            <div className="growth-solutions-header">
              <h2 className="growth-solutions-heading" id="quicklens-impact-title">
                Stakeholder Impact, Responsible AI &amp; Future Roadmap
              </h2>
            </div>

            <div className="growth-solutions-grid">
              {QUICKLENS_STAKEHOLDER_CARDS.map((card) => (
                <div key={card.role} className="growth-solution-card">
                  <h3 className="growth-solution-title">{card.role}</h3>
                  <ul className="growth-solution-list">
                    {card.items.map((text) => (
                      <li key={text} className="growth-solution-item">
                        <span className="growth-bullet" aria-hidden="true">•</span>
                        <span className="growth-item-text">{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* E. LIGHT THEME: BEFORE & AFTER + SCALE COMPARISON */}
        <section className="spx-mitra-arch-section" aria-labelledby="quicklens-compare-title">
          <div className="sdp-container">
            <div className="spx-mitra-section-head">
              <p className="spx-cs-eyebrow">MEASURABLE TRANSFORMATION</p>
              <h2 id="quicklens-compare-title" className="spx-cs-h2">
                Before &amp; After QuickLens
              </h2>
            </div>

            <div className="spx-mitra-table-wrap">
              <table className="spx-mitra-table">
                <thead>
                  <tr>
                    <th>Area</th>
                    <th>Before</th>
                    <th>After</th>
                  </tr>
                </thead>
                <tbody>
                  {QUICKLENS_BEFORE_AFTER_ROWS.map((row) => (
                    <tr key={row.area}>
                      <td><strong>{row.area}</strong></td>
                      <td>{row.before}</td>
                      <td>{row.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="spx-mitra-compare-block">
              <h3 className="spx-mitra-h3">
                Annual Form Volume &amp; Manual Effort Replaced
              </h3>
              <div className="spx-mitra-table-wrap">
                <table className="spx-mitra-table">
                  <thead>
                    <tr>
                      <th>Annual Student Cohort</th>
                      <th>Forms per Student</th>
                      <th>Total Annual Forms</th>
                      <th>Estimated Manual Effort (at 3 min/form)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {QUICKLENS_SCALE_ROWS.map((row) => (
                      <tr key={row.cohort}>
                        <td><strong>{row.cohort}</strong></td>
                        <td>{row.formsPerStudent}</td>
                        <td>{row.annualVolume}</td>
                        <td>{row.manualEffort}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* G. LIGHT THEME: 2-COLUMN FAQ ACCORDION */}
        <section className="ind-faq-section" aria-labelledby="quicklens-faq-title">
          <div className="sdp-container">
            <div className="ind-faq-container">
              <div className="ind-section-header ind-faq-header">
                <h2 className="ind-section-title" id="quicklens-faq-title">
                  Frequently Asked Questions
                </h2>
                <p className="ind-section-subtitle">
                  Key details on MIT-WPU&apos;s ERP integration, one-click AI form analysis, and DPDP Act safeguards.
                </p>
              </div>

              <div className="ind-faq-columns">
                {[QUICKLENS_FAQS.slice(0, halfFaq), QUICKLENS_FAQS.slice(halfFaq)].map(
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
