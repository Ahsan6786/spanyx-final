'use client';

import React from 'react';

interface AboutPreviewProps {
  onOpenContact?: (buttonEl: HTMLElement) => void;
  title?: string;
  subtitle?: string;
  values?: Array<{ title: string; description: string }>;
}

const DEFAULT_VALUES = [
  {
    title: 'Direct Collaboration',
    description:
      'Work directly with senior full-stack and AI engineers from our Pune, India headquarters—with timezone-aligned sprint demos, transparent architecture decisions, and zero agency handoffs.',
  },
  {
    title: 'Operational Clarity',
    description:
      'We transform fragmented spreadsheets, manual approvals, and disconnected legacy tools into unified ERP dashboards, client portals, and dependable digital workflows.',
  },
  {
    title: 'Direct Integration',
    description:
      'We build software that connects reliably with your existing CRM, accounting & ERP systems (SAP, NetSuite, Xero, QuickBooks, Tally), payment gateways (Stripe, Adyen, Razorpay), REST/GraphQL APIs, and cloud databases.',
  },
  {
    title: 'Disciplined Engineering',
    description:
      'Every system is built with clean TypeScript, Next.js, Node.js, and PostgreSQL architectures—backed by role-based access control, Core Web Vitals speed, and full client IP ownership.',
  },
];

export default function AboutPreview({
  onOpenContact,
  title = 'Engineering Dependable Software Built for Enterprise Scale',
  subtitle = 'Partner directly with senior full-stack and AI engineers to turn complex operations into fast, secure, and scalable digital systems across North America, Europe, the GCC, APAC, and India.',
  values,
}: AboutPreviewProps) {
  const cards = values && values.length > 0 ? values : DEFAULT_VALUES;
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
          {cards.map((val, idx) => (
            <div key={val.title} className="services-bento-card">
              <div className="services-bento-card-inner">
                <h3 id={`about-value-${idx + 1}`} className="services-bento-card-title">{val.title}</h3>
                <p className="services-bento-card-desc">{val.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

