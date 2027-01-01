'use client';

import React from 'react';
import Link from 'next/link';
import ContactSection from './ContactSection';
import GlobalMarketsStrip from './GlobalMarketsStrip';

interface FooterProps {
  onOpenContact?: (buttonEl: HTMLElement) => void;
  hideContactForm?: boolean;
}

export default function Footer({ onOpenContact, hideContactForm = false }: FooterProps) {
  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {!hideContactForm && <ContactSection />}
      <GlobalMarketsStrip />
      <footer className="sp-gradient-footer" aria-label="Spanyx Footer">
      <div className="sp-foot-canvas">
        {/* Top Header Row with Full-Width Navigation Columns */}
        <div className="sp-foot-top-row">
          <nav className="sp-foot-nav sp-foot-desktop-only" aria-label="Company Links">
            <span className="sp-foot-col-heading">Company</span>
            <Link href="/" className="sp-foot-nav-item">
              Home
            </Link>
            <Link href="/about" className="sp-foot-nav-item">
              About
            </Link>
            <Link href="/spanyx-ai" className="sp-foot-nav-item">
              SpanyXAi
            </Link>
            <Link href="/xsearch" className="sp-foot-nav-item">
              XSearch AI
            </Link>
            <Link href="/blog" className="sp-foot-nav-item">
              Blog
            </Link>
            <Link href="/careers" className="sp-foot-nav-item">
              Careers
            </Link>
            <Link href="/events" className="sp-foot-nav-item">
              Events
            </Link>
            <Link href="/contact" className="sp-foot-nav-item">
              Contact
            </Link>
            <Link href="/privacy-policy" className="sp-foot-nav-item">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="sp-foot-nav-item">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              className="sp-foot-nav-item"
              onClick={() => {
                if (typeof window !== 'undefined' && window.SpanyxConsent?.openPreferences) {
                  window.SpanyxConsent.openPreferences();
                }
              }}
            >
              Cookie Settings
            </button>
          </nav>

          <nav className="sp-foot-nav sp-foot-desktop-only" aria-label="Services Links">
            <span className="sp-foot-col-heading">Services</span>
            <Link href="/services" className="sp-foot-nav-item">
              All Services
            </Link>
            <Link href="/what-we-create/ai-agents/ai-services-solutions" className="sp-foot-nav-item">
              AI Services &amp; Solutions
            </Link>
            <Link href="/what-we-create/ai-agents" className="sp-foot-nav-item">
              AI Agent Development
            </Link>
            <Link href="/what-we-create/ai-agents/ai-chatbot-development" className="sp-foot-nav-item">
              AI Chatbot Development
            </Link>
            <Link href="/what-we-create/ai-agents/generative-ai-development" className="sp-foot-nav-item">
              Generative AI Development
            </Link>
            <Link href="/what-we-create/ai-agents/agentic-ai" className="sp-foot-nav-item">
              Agentic AI Systems
            </Link>
            <Link href="/what-we-create/saas-platforms" className="sp-foot-nav-item">
              SaaS Platforms
            </Link>
            <Link href="/what-we-create/erp-solutions" className="sp-foot-nav-item">
              Enterprise ERP
            </Link>
            <Link href="/what-we-create/web-applications" className="sp-foot-nav-item">
              Web Applications
            </Link>
            <Link href="/what-we-create/business-websites" className="sp-foot-nav-item">
              Custom Software Development
            </Link>
            <Link href="/what-we-create/scroll-driven-animations" className="sp-foot-nav-item">
              Scroll-Driven Animations
            </Link>
            <Link href="/what-we-create/brand-portfolio-websites" className="sp-foot-nav-item">
              Brand &amp; Portfolio Sites
            </Link>
            <Link href="/what-we-create/trading-fintech-platforms" className="sp-foot-nav-item">
              FinTech &amp; Trading
            </Link>
          </nav>

          <nav className="sp-foot-nav sp-foot-desktop-only" aria-label="Industries Links">
            <span className="sp-foot-col-heading">Industries</span>
            <Link href="/industries" className="sp-foot-nav-item">
              All 16 Industries
            </Link>
            <Link href="/industries/real-estate" className="sp-foot-nav-item">
              Real Estate
            </Link>
            <Link href="/industries/banking-finance" className="sp-foot-nav-item">
              Banking &amp; FinTech
            </Link>
            <Link href="/industries/medical-doctors" className="sp-foot-nav-item">
              Healthcare &amp; Medical
            </Link>
            <Link href="/industries/e-commerce" className="sp-foot-nav-item">
              E-Commerce
            </Link>
            <Link href="/industries/b2b" className="sp-foot-nav-item">
              B2B Wholesale
            </Link>
            <Link href="/industries/b2c" className="sp-foot-nav-item">
              B2C Consumer
            </Link>
            <Link href="/industries/school-education" className="sp-foot-nav-item">
              EdTech &amp; Education
            </Link>
            <Link href="/industries/jobs-recruiters" className="sp-foot-nav-item">
              Jobs &amp; Recruiters
            </Link>
            <Link href="/industries/tours-travel" className="sp-foot-nav-item">
              Tours &amp; Travel
            </Link>
            <Link href="/industries/hotels-restaurants" className="sp-foot-nav-item">
              Hotels &amp; Hospitality
            </Link>
            <Link href="/industries/food-beverage" className="sp-foot-nav-item">
              Food &amp; Beverage
            </Link>
            <Link href="/industries/matrimonial" className="sp-foot-nav-item">
              Matrimonial
            </Link>
          </nav>

          <nav className="sp-foot-nav sp-foot-desktop-only" aria-label="Case Studies and Global Presence">
            <span className="sp-foot-col-heading">Case Studies &amp; Global</span>
            <Link href="/case-studies/airborne" className="sp-foot-nav-item">
              Airborne Case Study
            </Link>
            <Link href="/case-studies/mitra-ai" className="sp-foot-nav-item">
              MitraAI Case Study
            </Link>
            <Link href="/case-studies/quicklens" className="sp-foot-nav-item">
              QuickLens Case Study
            </Link>
            <Link href="/newyork" className="sp-foot-nav-item">
              United States
            </Link>
            <Link href="/london" className="sp-foot-nav-item">
              United Kingdom
            </Link>
            <Link href="/dubai" className="sp-foot-nav-item">
              UAE
            </Link>
            <Link href="/riyadh" className="sp-foot-nav-item">
              Saudi Arabia
            </Link>
            <Link href="/toronto" className="sp-foot-nav-item">
              Canada
            </Link>
            <Link href="/sydney" className="sp-foot-nav-item">
              Australia
            </Link>
            <Link href="/berlin" className="sp-foot-nav-item">
              Germany
            </Link>
            <Link href="/" className="sp-foot-nav-item">
              India
            </Link>
          </nav>

          {/* Mobile-only clean centered Global Presence + Legal links */}
          <nav className="sp-foot-mobile-global" aria-label="Mobile Global Presence Navigation">
            <Link href="/newyork" className="sp-foot-mobile-link">United States</Link>
            <Link href="/london" className="sp-foot-mobile-link">United Kingdom</Link>
            <Link href="/dubai" className="sp-foot-mobile-link">UAE</Link>
            <Link href="/riyadh" className="sp-foot-mobile-link">Saudi Arabia</Link>
            <Link href="/toronto" className="sp-foot-mobile-link">Canada</Link>
            <Link href="/sydney" className="sp-foot-mobile-link">Australia</Link>
            <Link href="/berlin" className="sp-foot-mobile-link">Germany</Link>
            <Link href="/" className="sp-foot-mobile-link">India</Link>
            <div className="sp-foot-mobile-legal-row">
              <Link href="/privacy-policy" className="sp-foot-mobile-link">Privacy Policy</Link>
              <Link href="/terms-and-conditions" className="sp-foot-mobile-link">Terms &amp; Conditions</Link>
            </div>
            <button
              type="button"
              className="sp-foot-mobile-link sp-foot-mobile-cookie-btn"
              onClick={() => {
                if (typeof window !== 'undefined' && window.SpanyxConsent?.openPreferences) {
                  window.SpanyxConsent.openPreferences();
                }
              }}
            >
              Cookie Settings
            </button>
          </nav>
        </div>

        {/* Ambient atmospheric sunrise sky transition zone */}
        <div className="sp-foot-ambient-sky" aria-hidden="true" />

        {/* Bottom Section: Giant Spanyx Wordmark & Bottom Controls */}
        <div className="sp-foot-bottom-section">
          <div className="sp-foot-brand-row">
            <div className="sp-foot-wordmark-wrap">
              <h2 id="footer-brand-title" className="sp-foot-giant-wordmark">
                SpanyX<span className="sp-foot-copyright-mark">©</span>
              </h2>
            </div>

            <div className="sp-foot-right-meta">
              <div className="sp-foot-meta-divider" aria-hidden="true" />
              <div className="sp-foot-meta-actions">
                <span className="sp-foot-tagline">© 2027 SpanyX</span>
                <button
                  type="button"
                  className="sp-foot-back-top-btn"
                  onClick={handleScrollToTop}
                >
                  <span>Back to top</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 12.5V3.5M8 3.5L4 7.5M8 3.5L12 7.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
