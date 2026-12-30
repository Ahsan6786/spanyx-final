'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';

interface HomeCaseStudyItem {
  id: string;
  name: string;
  headline: string;
  summary: string;
  href: string;
  image: string;
  alt: string;
  contain?: boolean;
}

const HOME_CASE_STUDIES: HomeCaseStudyItem[] = [
  {
    id: 'mitra-ai',
    name: 'MitraAI',
    headline: 'MitraAI — Multimodal Emotion Intelligence',
    summary:
      'Real-time facial, voice, text, and gesture AI with persistent emotional memory.',
    href: '/case-studies/mitra-ai',
    image: '/images/case-studies/mitra-mockup-1.jpg',
    alt: 'MitraAI multimodal AI emotion recognition platform on Studio Display',
  },
  {
    id: 'airborne',
    name: 'Airborne',
    headline: 'Airborne — Voice & Prompt Desktop AI Agent',
    summary:
      'Affordable OpenAI Skydive alternative for Mac and Windows.',
    href: '/case-studies/airborne',
    image: '/images/case-studies/airborne.png',
    alt: 'Airborne AI Desktop Agent logo',
    contain: true,
  },
  {
    id: 'quicklens',
    name: 'QuickLens',
    headline: 'QuickLens — AI Form Analysis at MIT-WPU',
    summary:
      'One-click ERP AI analysis for 120,000+ annual student forms.',
    href: '/case-studies/quicklens',
    image: '/images/case-studies/quicklens-mockup-1.jpg',
    alt: 'QuickLens MIT-WPU ERP AI form analysis dashboard on Studio Display',
  },
];

export default function HomeCaseStudiesShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HOME_CASE_STUDIES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const active = HOME_CASE_STUDIES[activeIdx] || HOME_CASE_STUDIES[0];

  return (
    <section
      className="spx-home-cs-section"
      id="case-studies"
      aria-labelledby="home-cs-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="sdp-container">
        <div className="spx-home-cs-topbar">
          <h2 id="home-cs-heading" className="landing-section-title">
            Verified Project Stories and Client Outcomes
          </h2>
        </div>

        <div className="spx-home-cs-grid">
          <div className="spx-home-cs-left">
            <p className="spx-home-cs-eyebrow">PROPRIETARY AI PRODUCTS</p>

            <div className="spx-home-cs-tabs" role="tablist" aria-label="Case Studies">
              {HOME_CASE_STUDIES.map((cs, idx) => (
                <button
                  key={cs.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  className={`spx-home-cs-tab${idx === activeIdx ? ' is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  {cs.name}
                </button>
              ))}
            </div>

            <div className="spx-home-cs-active-copy" key={active.id}>
              <h3 className="spx-home-cs-active-title">{active.headline}</h3>
              <p className="spx-home-cs-active-desc">{active.summary}</p>
            </div>

            <div className="spx-home-cs-actions">
              <Link href={active.href} className="sdp-btn-primary">
                <span>See Case Study</span>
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
              <WhatsAppCtaButton variant="light" label="WhatsApp" />
            </div>
          </div>

          <div className="spx-home-cs-right">
            <Link
              href={active.href}
              className="spx-home-cs-frame"
              aria-label={`View ${active.name} case study`}
            >
              <div className="spx-home-cs-stage">
                {HOME_CASE_STUDIES.map((cs, idx) => (
                  <img
                    key={cs.id}
                    src={cs.image}
                    alt={cs.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`spx-home-cs-img${cs.contain ? ' is-contain' : ''}${idx === activeIdx ? ' is-active' : ''
                      }`}
                  />
                ))}
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
