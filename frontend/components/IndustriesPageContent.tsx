'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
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
    <div className="industries-page apple-page-root">
      {/* 1. TOP HEADER WITH EXACT LIQUID GLASS SLIDE NAVBAR (NO LOGO, BACK BUTTON IN FRONT OF CONTACT US) */}
      <div className="about-header-wrapper">
        <Header
          onOpenContact={handleOpenContact}
          alwaysOpen={true}
          showBackButton={true}
          showLogo={false}
          backHref="/"
        />
      </div>

      <main id="main-content" className="industries-main">
        {/* ============================================================
            HERO SECTION (Clean, Minimal, Consistent with Spanyx Theme)
            ============================================================ */}
        <section className="industries-hero-section">
          <div className="industries-container">
            <div className="industries-hero-header">
              <h1 className="industries-hero-title">Industries We Serve</h1>
              <p className="industries-hero-subtitle">
                We build custom software, compliance-ready portals, and AI-enabled digital platforms for 16 specialized industries across India, Dubai, and global markets—from real estate and healthcare to FinTech, EdTech, B2B, and e-commerce.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            16 INDUSTRIES GRID (Simple, Borderless Cards Matching Reference)
            ============================================================ */}
        <section className="industries-grid-section" aria-label="Industries Grid">
          <div className="industries-container">
            <div className="industries-grid">
              {INDUSTRIES_SUMMARY.map((industry) => (
                <Link
                  key={industry.id}
                  href={`/industries/${industry.id}`}
                  className="industry-card industry-book-slot"
                  id={industry.id}
                  data-industry-slug={industry.id}
                  title={`View ${industry.name}`}
                  onMouseEnter={() => prewarmIndustryImage(industry.id)}
                  onTouchStart={() => prewarmIndustryImage(industry.id)}
                  onFocus={() => prewarmIndustryImage(industry.id)}
                >
                  <div className="industry-book">
                    <div className="industry-book-flip">
                      <div className="industry-book-flip-inner">
                        <div className="industry-book-front">
                          <div className="industry-card-icon-wrap">
                            <img
                              src={industry.iconSrc}
                              alt={industry.name}
                              className="industry-card-icon"
                              loading="lazy"
                              decoding="async"
                              width={80}
                              height={80}
                            />
                          </div>

                          <h2 className="industry-card-title">
                            <span>{industry.name}</span>
                            <span className="industry-card-arrow" aria-hidden="true">
                              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                                <path
                                  d="M4 12L12 4M12 4H5.5M12 4V10.5"
                                  stroke="currentColor"
                                  strokeWidth="1.9"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          </h2>
                        </div>

                        <div className="industry-book-back" aria-hidden="true">
                          <img
                            src={industry.heroMobileWebp}
                            alt=""
                            width={600}
                            height={750}
                            className="industry-book-back-img"
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="industry-book-back-overlay">
                            <span className="industry-book-back-title">{industry.name}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="industry-book-inside">
                      <div className="industry-book-inside-inner">
                        <span className="industry-book-inside-title">{industry.name}</span>
                        <p className="industry-book-inside-text">{industry.subtitle}</p>
                        <span className="industry-book-inside-btn">
                          <span>Explore</span>
                          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <path
                              d="M4 12L12 4M12 4H5.5M12 4V10.5"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>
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
