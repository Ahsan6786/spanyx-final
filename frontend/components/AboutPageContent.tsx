'use client';

import React, { useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import TeamSection from '@/components/TeamSection';

export default function AboutPageContent() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);

  const handleOpenContact = (buttonEl: HTMLElement) => {
    contactOverlayRef.current?.openFrom(buttonEl);
  };

  return (
    <div className="about-page apple-page-root">
      {/* 1. TOP HEADER WITH EXACT LIQUID GLASS SLIDE NAVBAR (ALWAYS OPEN, NO LOGO, CENTERED BACK BUTTON) */}
      <div className="about-header-wrapper">
        <Header
          onOpenContact={handleOpenContact}
          alwaysOpen={true}
          showBackButton={true}
          showLogo={false}
          backHref="/"
        />
      </div>

      <main id="main-content" className="about-main">
        {/* ============================================================
            SECTION 1: HERO SECTION
            ============================================================ */}
        <section className="about-hero-section">
          <div className="about-container">
            <div className="about-hero-header">
              <h1 className="about-hero-title">
                Custom Software Engineering Company in India
              </h1>
              <p className="about-hero-subtitle">
                We engineer custom software, enterprise ERP platforms, multi-tenant SaaS products, and autonomous AI systems built for stability, clarity, and real-world performance across India, Dubai, and global markets.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 2: MAKING SOFTWARE BETTER FOR EVERYONE
            Clean Editorial Layout (matching what-we-create/erp-solutions)
            ============================================================ */}
        <section className="about-story-section" aria-labelledby="about-story-title">
          <div className="about-container about-story-container">
            <div className="about-story-editorial">
              <div className="about-story-heading-wrap">
                <h2 id="about-story-title" className="about-story-title">
                  Engineering dependable software for real operational needs
                </h2>
              </div>
              <div className="about-story-body">
                <p className="about-story-paragraph">
                  Spanyx is an independent custom software engineering company in India. We partner with Indian SMEs, UAE and Dubai enterprises, high-growth startups, and academic institutions to build software that handles real operational complexity. Rather than relying on rigid off-the-shelf templates or fragile no-code glue, we engineer bespoke systems designed around how your teams actually work.
                </p>
                <p className="about-story-paragraph">
                  Our engineering capabilities span custom ERP solutions with GST invoicing and Tally sync, multi-tenant SaaS platforms with Razorpay and Stripe billing, low-latency FinTech and trading dashboards, high-performance Next.js web applications, and agentic AI workflow automation powered by RAG and deterministic tool-calling guardrails.
                </p>
                <p className="about-story-paragraph">
                  We approach every engagement with disciplined full-stack execution—combining TypeScript, React, Node.js, PostgreSQL, and cloud-native infrastructure with role-based access control, DPDP-aligned data protection, and 100% client source-code and IP ownership.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 3: THE MINDS BEHIND SPANYX
            ============================================================ */}
        <TeamSection id="team" />

        {/* ============================================================
            SECTION 4: OUR CLIENTS
            ============================================================ */}
        <section className="about-clients-section" aria-labelledby="about-clients-title">
          <div className="about-container about-clients-container">
            {/* Section Header */}
            <div className="about-clients-header">
              <h2 id="about-clients-title" className="about-clients-title">
                Our Clients
              </h2>
              <p className="about-clients-subtitle">
                Trusted by leading organizations, academic institutions, and high-growth businesses to engineer dependable software solutions.
              </p>
            </div>

            {/* Client Logos Grid (Simple & Borderless like Screenshot) */}
            <div className="about-clients-logo-grid" aria-label="Our Clients">
              <div className="about-client-logo-card">
                <picture>
                  <source srcSet="/images/clients/partner-logo-1.webp" type="image/webp" />
                  <img
                    src="/images/clients/partner-logo-1.png"
                    alt="MIT-WPU"
                    width={240}
                    height={96}
                    className="about-client-logo-img"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <div className="about-client-logo-card">
                <picture>
                  <source srcSet="/images/clients/ltc.webp" type="image/webp" />
                  <img
                    src="/images/clients/ltc.png"
                    alt="LTC"
                    width={240}
                    height={96}
                    className="about-client-logo-img"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <div className="about-client-logo-card">
                <picture>
                  <source srcSet="/images/clients/trademax.webp" type="image/webp" />
                  <img
                    src="/images/clients/trademax.png"
                    alt="TradeMax"
                    width={240}
                    height={96}
                    className="about-client-logo-img"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <div className="about-client-logo-card">
                <picture>
                  <source srcSet="/images/clients/rural-immersion.webp" type="image/webp" />
                  <img
                    src="/images/clients/rural-immersion.png"
                    alt="Rural Immersion"
                    width={240}
                    height={96}
                    className="about-client-logo-img is-contained"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <div className="about-client-logo-card">
                <img
                  src="/images/clients/revial.webp"
                  alt="Revial"
                  width={240}
                  height={96}
                  className="about-client-logo-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="about-client-logo-card">
                <picture>
                  <source srcSet="/images/clients/logoo.webp" type="image/webp" />
                  <img
                    src="/images/clients/logoo.jpg"
                    alt="Client Partner"
                    width={240}
                    height={96}
                    className="about-client-logo-img is-contained"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>

            {/* Impact Scale Numbers Strip */}
            <div className="about-clients-stats-strip">
              <div className="about-client-stat">
                <span className="about-client-stat-num">Full</span>
                <span className="about-client-stat-label">Lifecycle Delivery</span>
              </div>
              <div className="about-client-stat-divider" aria-hidden="true"></div>
              <div className="about-client-stat">
                <span className="about-client-stat-num">100%</span>
                <span className="about-client-stat-label">Code &amp; IP Ownership</span>
              </div>
              <div className="about-client-stat-divider" aria-hidden="true"></div>
              <div className="about-client-stat">
                <span className="about-client-stat-num">Custom</span>
                <span className="about-client-stat-label">Modular Architecture</span>
              </div>
              <div className="about-client-stat-divider" aria-hidden="true"></div>
              <div className="about-client-stat">
                <span className="about-client-stat-num">Direct</span>
                <span className="about-client-stat-label">Engineer Collaboration</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 4: OUR CORE VALUES (4 PILLARS)
            Using carddd.png Dark Frosted Glass Cards
            ============================================================ */}
        <section className="about-values-section" aria-labelledby="about-values-title">
          <div className="about-container about-values-container">
            <div className="about-values-header">
              <h2 id="about-values-title" className="about-values-title">Our core values</h2>
              <p className="about-values-subtitle">
                The engineering principles and collaborative standards that guide how we build software and partner with clients.
              </p>
            </div>

            <div className="about-values-grid">
              {/* Card 1: Direct Collaboration */}
              <div className="about-value-card">
                <div className="about-value-card-top">
                  <div className="about-value-icon-box">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <span className="about-value-index">01</span>
                </div>
                <div className="about-value-card-content">
                  <h3 className="about-value-card-title">Direct Collaboration</h3>
                  <p className="about-value-card-statement">
                    We work closely with your team throughout development, maintaining clear milestones and transparent communication from day one.
                  </p>
                </div>
              </div>

              {/* Card 2: Operational Clarity */}
              <div className="about-value-card">
                <div className="about-value-card-top">
                  <div className="about-value-icon-box">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="18" y1="20" x2="18" y2="10" />
                      <line x1="12" y1="20" x2="12" y2="4" />
                      <line x1="6" y1="20" x2="6" y2="14" />
                    </svg>
                  </div>
                  <span className="about-value-index">02</span>
                </div>
                <div className="about-value-card-content">
                  <h3 className="about-value-card-title">Operational Clarity</h3>
                  <p className="about-value-card-statement">
                    We turn complex operational requirements and fragmented data into intuitive interfaces and dependable digital workflows.
                  </p>
                </div>
              </div>

              {/* Card 3: Seamless Integration */}
              <div className="about-value-card">
                <div className="about-value-card-top">
                  <div className="about-value-icon-box">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </div>
                  <span className="about-value-index">03</span>
                </div>
                <div className="about-value-card-content">
                  <h3 className="about-value-card-title">Seamless Integration</h3>
                  <p className="about-value-card-statement">
                    We build software that connects reliably with your existing tools, databases, and third-party APIs without workflow disruption.
                  </p>
                </div>
              </div>

              {/* Card 4: Disciplined Engineering */}
              <div className="about-value-card">
                <div className="about-value-card-top">
                  <div className="about-value-icon-box">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="9" y1="21" x2="9" y2="9" />
                    </svg>
                  </div>
                  <span className="about-value-index">04</span>
                </div>
                <div className="about-value-card-content">
                  <h3 className="about-value-card-title">Disciplined Engineering</h3>
                  <p className="about-value-card-statement">
                    We write clean, well-tested code backed by resilient architecture, ensuring long-term maintainability, security, and uptime.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Atmospheric Footer & Contact Overlay */}
      <Footer onOpenContact={(btnEl) => contactOverlayRef.current?.openFrom(btnEl)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}

