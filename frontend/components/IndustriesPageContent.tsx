'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import { prewarmIndustryImage } from '@/lib/performance/imagePrewarm';
import { INDUSTRIES_SUMMARY } from '@/data/industriesSummary';

export default function IndustriesPageContent() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);

  const handleOpenContact = (buttonEl: HTMLElement) => {
    contactOverlayRef.current?.openFrom(buttonEl);
  };

  return (
    <div className="industries-page apple-page-root ind-has-top-banner">
      {/* 1. TOP HEADER WITH EXACT LIQUID GLASS SLIDE NAVBAR */}
      <div className="about-header-wrapper">
        <Header
          onOpenContact={handleOpenContact}
          alwaysOpen={false}
          showBackButton={true}
          showLogo={false}
          backHref="/"
        />
      </div>

      <main id="main-content" className="industries-main">
        {/* 0. FULL-WIDTH 70VH TOP COVER VIDEO (video4.mp4) */}
        <section className="ind-cinematic-hero" aria-labelledby="industries-hero-title">
          <div className="ind-cinematic-media" aria-hidden="true">
            <video
              className="ind-cinematic-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source
                media="(max-width: 767px)"
                src="/videos/covers/video4-mob.mp4"
                type="video/mp4"
              />
              <source src="/videos/covers/video4.mp4" type="video/mp4" />
            </video>
            <div className="ind-cinematic-scrim" />
          </div>

          <div className="ind-cinematic-content sdp-cinematic-content">
            <span className="ind-cinematic-eyebrow">Industries We Serve</span>
            <h1 className="ind-cinematic-title" id="industries-hero-title">
              Industry-Specific Software Built to Lead Your Sector
            </h1>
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

        {/* ============================================================
            16 INDUSTRIES BENTO GRID (Matches OUR SERVICES Architectural Cards)
            ============================================================ */}
        <section className="services-bento-main industries-bento-main" aria-label="Industries Directory">
          <div className="services-container">
            <div className="services-bento-header">
              <h2 className="services-bento-heading">
                INDUSTRIES WE SERVE
              </h2>
              <p className="services-bento-intro">
                We build dependable custom software, compliance-ready enterprise portals, and AI platforms for 16 specialized industries worldwide—supporting real estate, healthcare, FinTech, education, B2B supply chains, and e-commerce.
              </p>
            </div>

            <div className="services-bento-grid industries-bento-grid">
              {INDUSTRIES_SUMMARY.map((industry) => (
                <Link
                  key={industry.id}
                  href={`/industries/${industry.id}`}
                  className="services-bento-card"
                  id={industry.id}
                  data-industry-slug={industry.id}
                  title={`Explore ${industry.name}`}
                  onMouseEnter={() => prewarmIndustryImage(industry.id)}
                  onTouchStart={() => prewarmIndustryImage(industry.id)}
                  onFocus={() => prewarmIndustryImage(industry.id)}
                >
                  <div className="services-bento-card-inner">
                    <h2 className="services-bento-card-title">{industry.name}</h2>
                    <p className="services-bento-card-desc">{industry.subtitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            BOTTOM ACTION: START A CONVERSATION (Simple, Clean, Centered)
            ============================================================ */}
        <section className="industries-cta-section" aria-label="Start a conversation">
          <div className="industries-container industries-cta-container">
            <button
              type="button"
              className="industries-simple-cta-btn"
              onClick={(e) => handleOpenContact(e.currentTarget)}
            >
              <span>Start a Conversation</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </section>
      </main>

      {/* Atmospheric Footer & Contact Overlay */}
      <Footer onOpenContact={(btnEl) => contactOverlayRef.current?.openFrom(btnEl)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
