'use client';

import React from 'react';

interface AboutPreviewProps {
  onOpenContact?: (buttonEl: HTMLElement) => void;
  title?: string;
  subtitle?: string;
}

const VALUES = [
  {
    title: 'Direct Collaboration',
    statement: 'Work directly with senior full-stack and AI engineers across India and the UAE—with clear sprint milestones, transparent architecture decisions, and zero agency handoffs.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Operational Clarity',
    statement: 'We transform fragmented spreadsheets, manual approvals, and disconnected legacy tools into unified ERP dashboards, client portals, and dependable digital workflows.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    title: 'Seamless Integration',
    statement: 'We build software that connects reliably with your existing CRM, Tally/SAP accounting, Razorpay/UPI payment gateways, REST/GraphQL APIs, and cloud databases.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    title: 'Disciplined Engineering',
    statement: 'Every system is built with clean TypeScript, Next.js, Node.js, and PostgreSQL/SQLite architectures—backed by role-based security, Core Web Vitals speed, and full IP ownership.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    ),
  },
];

export default function AboutPreview({
  onOpenContact,
  title = 'Engineering Dependable Software Built for Enterprise Scale',
  subtitle = 'Partner directly with senior full-stack and AI engineers to turn complex operations into fast, secure, and scalable digital systems across Asia, the GCC, Europe, and global markets.',
}: AboutPreviewProps) {
  return (
    <section className="about-preview-section" id="about-preview" aria-labelledby="about-preview-title">
      <div className="about-preview-container">
        <div className="landing-section-header about-preview-header">
          <h2 id="about-preview-title" className="landing-section-title">
            {title}
          </h2>
          <p className="landing-section-subtitle">
            {subtitle}
          </p>
        </div>
      </div>

      {/* 4 Core Value Pillars using /services Bento Card design */}
      <div className="about-values-container about-preview-values-container">
        <div className="services-bento-grid about-values-bento-grid">
          {VALUES.map((val) => (
            <div key={val.title} className="services-bento-card">
              <div className="services-bento-card-inner">
                <h3 className="services-bento-card-title">{val.title}</h3>
                <p className="services-bento-card-desc">{val.statement}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

