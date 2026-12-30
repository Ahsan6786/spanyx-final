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
    title: 'Talk to Developers',
    description:
      'Work directly with our senior software and AI engineers, with regular demos in your time zone, clear decisions and no middlemen.',
  },
  {
    title: 'Business Automation',
    description:
      'Replace spreadsheets, manual approvals and old tools with a custom ERP, dashboard or client portal that keeps your work in one place.',
  },
  {
    title: 'Software Integration',
    description:
      'We connect your CRM, accounting and ERP tools (SAP, NetSuite, Xero, QuickBooks, Tally), payment gateways (Stripe, Adyen, Razorpay) and APIs.',
  },
  {
    title: 'Secure & Scalable Code',
    description:
      'We build with TypeScript, Next.js, Node.js and PostgreSQL for fast, secure and scalable software. You own the code after project milestones are complete.',
  },
];

export default function AboutPreview({
  onOpenContact,
  title = 'Custom Software Built to Grow With Your Business',
  subtitle = 'Work directly with our senior software and AI engineers to build fast, secure and scalable software for your business, wherever you are in the world.',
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

