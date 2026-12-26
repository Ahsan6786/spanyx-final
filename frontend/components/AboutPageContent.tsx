'use client';

import React, { useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import TeamSection from '@/components/TeamSection';
import TrustedClientsSection from '@/components/TrustedClientsSection';
import ContactSection from '@/components/ContactSection';

export default function AboutPageContent() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);

  const handleOpenContact = (buttonEl?: HTMLElement) => {
    if (buttonEl) {
      contactOverlayRef.current?.openFrom(buttonEl);
    } else {
      const fallbackBtn = (document.getElementById('navContactBtn') ||
        document.querySelector('.btn-contact-nav')) as HTMLElement | null;
      contactOverlayRef.current?.openFrom(fallbackBtn || document.body);
    }
  };

  return (
    <div className="about-page apple-page-root ind-has-top-banner">
      {/* 1. TOP HEADER WITH LIQUID GLASS NAVIGATION */}
      <div className="about-header-wrapper">
        <Header
          onOpenContact={(buttonEl) => handleOpenContact(buttonEl)}
          alwaysOpen={false}
          showBackButton={true}
          showLogo={false}
          backHref="/"
        />
      </div>

      <main id="main-content" className="about-main">
        {/* ============================================================
            SECTION 1: 70VH COVER VIDEO HERO
            ============================================================ */}
        <section className="ind-cinematic-hero" aria-labelledby="about-hero-title">
          <div className="ind-cinematic-media" aria-hidden="true">
            <video
              className="ind-cinematic-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/images/hero/long1.webp"
            >
              <source
                media="(max-width: 767px)"
                src="/videos/covers/business-mob.mp4"
                type="video/mp4"
              />
              <source src="/videos/covers/business.mp4" type="video/mp4" />
            </video>
            <div className="ind-cinematic-scrim" />
          </div>

          <div className="ind-cinematic-content sdp-cinematic-content">
            <span className="ind-cinematic-eyebrow">About SPANYX</span>
            <h1 className="ind-cinematic-title" id="about-hero-title">
              Custom Software Engineering Company
            </h1>
            <button
              type="button"
              className="spx-banner-demo-btn"
              onClick={(e) => handleOpenContact(e.currentTarget)}
            >
              Book a Free Demo
            </button>
          </div>
        </section>

        {/* ============================================================
            SECTION 2: FOUNDERS & LEADERSHIP TEAM
            ============================================================ */}
        <TeamSection
          id="team"
          title="The Minds Behind SPANYX"
          subtitle="The founders, engineers, and strategists crafting dependable digital platforms."
          showEyebrow={false}
        />

        {/* ============================================================
            SECTION 3: WHO WE ARE (Clean Bordered Card Matching Reference)
            ============================================================ */}
        <section className="about-who-section" aria-labelledby="about-who-title">
          <div className="about-container">
            <div className="about-who-card">
              <div className="about-who-copy">
                <h2 id="about-who-title" className="about-who-title">
                  WHO WE ARE
                </h2>
                <p className="about-who-paragraph">
                  Spanyx is an independent custom software engineering company partnering with growth-stage startups, mid-market enterprises, and academic institutions across Asia, the GCC, the Middle East, Europe, and global markets.
                </p>
                <p className="about-who-paragraph">
                  Our work spans custom cloud ERP systems, multi-tenant SaaS platforms, low-latency FinTech and trading dashboards, high-performance Next.js web applications, and autonomous AI agent workflows engineered for real operational reliability and 100% client IP ownership.
                </p>
              </div>

              <div className="about-who-media">
                <img
                  src="/logos/spanyx-logo-good.png"
                  alt="SPANYX"
                  className="about-who-logo-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 4: VISION & MISSION (Two Clean White Bordered Cards)
            ============================================================ */}
        <section className="about-vm-section" aria-label="Vision and Mission">
          <div className="about-container">
            <div className="about-vm-grid">
              <div className="about-vm-card">
                <h2 className="about-vm-card-title">OUR VISION</h2>
                <p className="about-vm-card-text">
                  To be the most trusted software engineering partner for ambitious organizations worldwide—turning fragmented workflows and complex operational bottlenecks into resilient, high-speed digital platforms.
                </p>
              </div>

              <div className="about-vm-card">
                <h2 className="about-vm-card-title">OUR MISSION</h2>
                <p className="about-vm-card-text">
                  To design and build custom ERP, SaaS, FinTech, and autonomous AI systems with transparent milestones, direct senior engineer collaboration, rigorous security, and 100% client source-code ownership.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 5: OUR CLIENTS
            ============================================================ */}
        <section className="about-clients-section" aria-labelledby="about-clients-title">
          <div className="about-container about-clients-container">
            <div className="about-clients-header">
              <h2 id="about-clients-title" className="about-clients-title">
                Our Clients
              </h2>
              <p className="about-clients-subtitle">
                Partnering with enterprises, academic institutions, and high-growth businesses to engineer dependable software solutions.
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

        {/* Trusted by Leading Organizations & Academic Institutions */}
        <TrustedClientsSection
          onOpenContact={(btnEl) => handleOpenContact(btnEl)}
        />

        {/* ============================================================
            SECTION 6: CONTACT CARD
            ============================================================ */}
        <ContactSection />
      </main>

      {/* Atmospheric Footer & Contact Overlay */}
      <Footer onOpenContact={(btnEl) => contactOverlayRef.current?.openFrom(btnEl)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}

