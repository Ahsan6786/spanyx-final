'use client';

import React from 'react';
import Link from 'next/link';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';

interface CaseStudyCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
  contain?: boolean;
}

const CASE_STUDY_CARDS: CaseStudyCard[] = [
  {
    id: 'mitra-ai',
    eyebrow: 'MULTIMODAL INTELLIGENCE',
    title: 'MITRAAI — TURN EVERY HUMAN SIGNAL INTO ADAPTIVE EMOTIONAL INTELLIGENCE',
    description:
      'Enterprise-grade affective intelligence combining real-time computer vision, voice prosody analysis, persistent emotional memory, and deterministic guardrails.',
    href: '/case-studies/mitra-ai',
    image: '/images/case-studies/mitra-ai-human-ai.jpg',
    alt: 'MitraAI multimodal AI emotional intelligence',
  },
  {
    id: 'airborne',
    eyebrow: 'DESKTOP AI AGENT',
    title: 'AIRBORNE — PLAIN-LANGUAGE AI AGENT FOR MAC & WINDOWS',
    description:
      'An affordable OpenAI Skydive alternative that turns plain voice and text requests into finished desktop work—from everyday tasks to writing code.',
    href: '/case-studies/airborne',
    image: '/images/case-studies/airborne.webp',
    alt: 'Airborne AI Desktop Agent logo',
    contain: true,
  },
  {
    id: 'quicklens',
    eyebrow: 'ERP + ONE-CLICK AI',
    title: 'QUICKLENS — AI FORM ANALYSIS FOR 120,000+ STUDENT FORMS AT MIT-WPU',
    description:
      'Unifies 50,000 to 120,000 annual student forms inside the university ERP and replaces 3,000–6,000 manual reading hours with one-click AI analysis.',
    href: '/case-studies/quicklens',
    image: '/images/case-studies/airborne-as/knowledge-intelligence_002_U-nu.avif',
    alt: 'QuickLens ERP and one-click AI form analysis',
  },
];

export default function HomeCaseStudiesShowcase() {
  return (
    <section
      className="spx-home-cs3-section"
      id="case-studies"
      aria-labelledby="home-cs3-heading"
    >
      <div className="sdp-container">
        <div className="spx-home-cs3-header">
          <div>
            <p className="spx-home-cs3-kicker">CASE STUDIES</p>
            <h2 id="home-cs3-heading" className="ind-section-title">
              ENTERPRISE AI CASE STUDIES
            </h2>
          </div>

          <div className="spx-home-cs3-head-actions">
            <WhatsAppCtaButton variant="light" label="WHATSAPP" />
            <Link href="/case-studies/airborne" className="spx-home-cs3-view-all">
              <span>VIEW ALL CASE STUDIES</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="spx-home-cs3-divider" />

        <div className="spx-home-cs3-grid">
          {CASE_STUDY_CARDS.map((card) => (
            <Link key={card.id} href={card.href} className="spx-home-cs3-card">
              <div
                className={`spx-home-cs3-media${card.contain ? ' is-contain' : ''}`}
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  decoding="async"
                  className="spx-home-cs3-img"
                 width={1200} height={800}/>
              </div>

              <div className="spx-home-cs3-body">
                <span className="spx-home-cs3-eyebrow">{card.eyebrow}</span>
                <h3 className="spx-home-cs3-title">{card.title}</h3>
                <p className="spx-home-cs3-desc">{card.description}</p>
                <span className="spx-home-cs3-link">
                  <span>READ CASE STUDY</span>
                  <span aria-hidden="true">↗</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
