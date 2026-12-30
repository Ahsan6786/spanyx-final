'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { IndustryDetail } from '@/data/industriesData';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import RelatedBlogsSection from '@/components/RelatedBlogsSection';
import DynamicIslandNav from '@/components/DynamicIslandNav';
import SdpMobileMenuButton from '@/components/SdpMobileMenuButton';
import Footer from '@/components/Footer';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';
import { handleSmartBackNavigation } from '@/components/navigation/ScrollRestorationManager';

const INDUSTRIES_WITH_VIDEO = new Set([
  'b2c',
  'medical-doctors',
  'real-estate',
  'school-education',
  'tours-travel',
]);

const INDUSTRY_COVER_FALLBACK_VIDEOS: Record<string, string> = {
  'b2b': '/videos/covers/devops.mp4',
  'banking-finance': '/videos/covers/banking.mp4',
  'e-commerce': '/videos/covers/sas-dev.mp4',
  'jobs-recruiters': '/videos/covers/video6.mp4',
  'hotels-restaurants': '/videos/covers/restraunt.mp4',
  'food-beverage': '/videos/covers/restraunt.mp4',
  'health-beauty': '/videos/covers/health.mp4',
  'jewelry-fashion': '/videos/covers/mobile-add-dev.mp4',
  'news-blogs-publications': '/videos/covers/ai-agent.mp4',
  'community-web-design': '/videos/covers/video4.mp4',
  'matrimonial': '/videos/covers/erp.mp4',
};

const INDUSTRY_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  'b2b': { width: 1376, height: 768 },
  'b2c': { width: 1264, height: 848 },
  'banking-finance': { width: 1376, height: 768 },
  'community-web-design': { width: 1376, height: 768 },
  'e-commerce': { width: 1376, height: 768 },
  'food-beverage': { width: 1264, height: 848 },
  'health-beauty': { width: 1376, height: 768 },
  'hotels-restaurants': { width: 1376, height: 768 },
  'jewelry-fashion': { width: 1376, height: 768 },
  'jobs-recruiters': { width: 1024, height: 683 },
  'matrimonial': { width: 1264, height: 848 },
  'medical-doctors': { width: 1264, height: 848 },
  'news-blogs-publications': { width: 1445, height: 1088 },
  'real-estate': { width: 1024, height: 682 },
  'school-education': { width: 1264, height: 848 },
  'tours-travel': { width: 1264, height: 848 },
};

interface GrowthSolutionCard {
  title: string;
  items: string[];
}

const FALLBACK_GROWTH_SOLUTIONS: GrowthSolutionCard[] = [
  {
    title: 'Domain Strategy',
    items: [
      'Complete Technology Audit',
      'In-depth Market & Competitor Research',
      'Tailored Architecture Roadmap',
      'User Journey & Funnel Optimization',
      'Integration Feasibility Assessment',
      'Scalability & Governance Blueprint',
    ],
  },
  {
    title: 'Custom Engineering',
    items: [
      'Headless High-Speed Architecture',
      'Secure Multi-Tenant Cloud Database',
      'Reliable REST & GraphQL APIs',
      'Third-Party Ecosystem Connectors',
      'Automated Data Pipelines',
      'High-Availability Microservices',
    ],
  },
  {
    title: 'Design & Creative',
    items: [
      'Distinct Brand Identity & Aesthetics',
      'Accessible Mobile-First UI Systems',
      'High-Conversion User Experience',
      'Interactive Micro-Animations',
      'Clean Dashboard & Portal Layouts',
      'Visual Data Representation',
    ],
  },
  {
    title: 'Audience Acquisition',
    items: [
      'High-Intent Organic Search Architecture',
      'Targeted Digital Ad Campaign Funnels',
      'Conversion Rate Optimization (CRO)',
      'Automated Multi-Channel Outreach',
      'Referral & Loyalty Growth Loops',
      'Domain Authority Thought Leadership',
    ],
  },
  {
    title: 'Telemetry & Analytics',
    items: [
      'Real-Time Operational Dashboards',
      'User Behavior & Drop-off Telemetry',
      'Conversion Funnel Diagnostics',
      'System Performance Monitoring (APM)',
      'Customer Retention & Cohort Metrics',
      'Revenue Attribution Modeling',
    ],
  },
  {
    title: 'Security & Compliance',
    items: [
      'End-to-End Data Encryption at Rest & Transit',
      'Role-Based Granular Access Control',
      'Full Vulnerability Auditing',
      'Regulatory Compliance Conformance',
      'Automated Disaster Recovery Backups',
      'Zero-Trust Network Architecture',
    ],
  },
  {
    title: 'Workflow Automation',
    items: [
      'Automated Customer Communication Sequences',
      'Third-Party Accounting & ERP Sync',
      'Scheduled Invoice & Statement Generation',
      'Exception Handling & Alert Desks',
      'Operational Task Routing Rules',
      'Self-Service Customer Support Hubs',
    ],
  },
  {
    title: 'Scale & Monetization',
    items: [
      'Multi-Branch & Regional Expansion Support',
      'Flexible Subscription & Paywall Tiers',
      'Partner API Ecosystem & Monetization',
      'Automated Payment Gateway Routing',
      'White-Label Portal Capabilities',
      'Enterprise SLA & High-Availability Upgrades',
    ],
  },
];

interface IndustryDetailPageProps {
  industry: IndustryDetail;
}

export default function IndustryDetailPage({
  industry,
}: IndustryDetailPageProps) {
  const router = useRouter();
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleOpenContact = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    contactOverlayRef.current?.openFrom(e.currentTarget);
  };

  const displayName = industry.name.toLowerCase().includes('website')
    ? industry.name
    : `${industry.name} Websites`;

  const hasDedicatedVideo = INDUSTRIES_WITH_VIDEO.has(industry.slug);
  const coverVideoSrc = hasDedicatedVideo
    ? `/videos/industries/${industry.slug}.mp4`
    : INDUSTRY_COVER_FALLBACK_VIDEOS[industry.slug];
  const coverVideoMobSrc =
    coverVideoSrc && coverVideoSrc.startsWith('/videos/covers/')
      ? coverVideoSrc.replace(/\.mp4$/i, '-mob.mp4')
      : undefined;

  const growthCards =
    industry.growthSolutions && industry.growthSolutions.length > 0
      ? industry.growthSolutions
      : FALLBACK_GROWTH_SOLUTIONS;

  return (
    <div className="sdp-page apple-page-root ind-has-top-banner">
      {/* Dynamic Island Navigation Bar */}
      <DynamicIslandNav onOpenContact={(btn) => contactOverlayRef.current?.openFrom(btn)} />

      {/* 1. TOP HEADER */}
      <header className="sdp-header">
        <div className="sdp-header-inner">
          <div className="sdp-header-left">
            <Link
              href="/industries"
              className="sdp-circle-back-btn"
              title="Back to Industries We Serve"
              aria-label="Back to Industries We Serve"
              onClick={(e) => handleSmartBackNavigation(e, router, '/industries')}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <div className="sdp-header-right">
            <button
              type="button"
              className="sdp-nav-contact-btn"
              onClick={handleOpenContact}
            >
              <span>Contact Us</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 12L12 4M12 4H5.5M12 4V10.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <SdpMobileMenuButton
              onOpenContact={(btn) => contactOverlayRef.current?.openFrom(btn)}
            />
          </div>
        </div>
      </header>

      <main id="main-content" className="sdp-main">
        {/* ============================================================
            0. FULL-WIDTH 70VH TOP BANNER (Video if present, else Black)
            Covers behind the top navbar; centered title only.
            ============================================================ */}
        <section className="ind-cinematic-hero" aria-labelledby="ind-banner-title">
          {coverVideoSrc && (
            <div className="ind-cinematic-media" aria-hidden="true">
              <video
                key={coverVideoSrc}
                className="ind-cinematic-video"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                {coverVideoMobSrc && (
                  <source
                    media="(max-width: 767px)"
                    src={coverVideoMobSrc}
                    type="video/mp4"
                  />
                )}
                <source src={coverVideoSrc} type="video/mp4" />
              </video>
              <div className="ind-cinematic-scrim" />
            </div>
          )}

          <div className="ind-cinematic-content">
            <h1 className="ind-cinematic-title" id="ind-banner-title">
              {displayName}
            </h1>
            <div className="spx-banner-actions">
              <button
                type="button"
                className="spx-banner-demo-btn"
                onClick={handleOpenContact}
              >
                Book a Free Demo
              </button>
              <WhatsAppCtaButton variant="banner" label="WhatsApp" />
            </div>
          </div>
        </section>

        {/* ============================================================
            A. ORIGINAL HERO SECTION (Unchanged Structure & Image)
            ============================================================ */}
        <section className="sdp-hero" aria-labelledby="sdp-hero-title">
          <div className="sdp-container">
            <div className="sdp-hero-grid">
              <div className="sdp-hero-copy">
                <h2 className="sdp-hero-category-title" id="sdp-hero-title">
                  {displayName}
                </h2>

                <p className="sdp-hero-headline">{industry.heroHeadline}</p>

                <p className="sdp-hero-intro">{industry.heroIntro}</p>

                <div className="sdp-hero-actions">
                  <button
                    type="button"
                    className="sdp-btn-primary"
                    onClick={handleOpenContact}
                  >
                    <span>Start a Conversation</span>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 12L12 4M12 4H5.5M12 4V10.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="sdp-hero-visual">
                <div className="sdp-visual-stage">
                  <div
                    className="sdp-visual-frame"
                    style={{
                      aspectRatio: `${
                        (INDUSTRY_IMAGE_DIMENSIONS[industry.slug] || { width: 1264, height: 848 }).width
                      } / ${
                        (INDUSTRY_IMAGE_DIMENSIONS[industry.slug] || { width: 1264, height: 848 }).height
                      }`,
                    }}
                  >
                    <picture>
                      <source
                        media="(max-width: 767px)"
                        srcSet={industry.image.replace(/\.(png|jpe?g)$/i, '-mob.avif')}
                        type="image/avif"
                      />
                      <source
                        media="(min-width: 768px)"
                        srcSet={industry.image.replace(/\.(png|jpe?g)$/i, '.avif')}
                        type="image/avif"
                      />
                      <source
                        media="(max-width: 767px)"
                        srcSet={industry.image.replace(/\.(png|jpe?g)$/i, '-mob.webp')}
                        type="image/webp"
                      />
                      <source
                        media="(min-width: 768px)"
                        srcSet={industry.image.replace(/\.(png|jpe?g)$/i, '.webp')}
                        type="image/webp"
                      />
                      <img
                        src={industry.image}
                        alt={`${industry.name} — SPANYX Architecture`}
                        className="sdp-visual-img"
                        width={
                          (INDUSTRY_IMAGE_DIMENSIONS[industry.slug] || { width: 1264, height: 848 }).width
                        }
                        height={
                          (INDUSTRY_IMAGE_DIMENSIONS[industry.slug] || { width: 1264, height: 848 }).height
                        }
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                      />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            B. ABOUT THE INDUSTRY (Split Lead & Editorial Body)
            ============================================================ */}
        <section className="sdp-section sdp-about-section">
          <div className="sdp-container">
            <div className="sdp-about-wrap">
              <div className="sdp-about-header">
                <h2 className="sdp-about-headline">
                  {industry.aboutHeadline}
                </h2>
              </div>

              <div className="sdp-about-columns">
                <div className="sdp-about-lead-col">
                  <div className="sdp-about-lead-card">
                    <p className="sdp-about-lead">{industry.aboutLead}</p>
                  </div>
                </div>

                <div className="sdp-about-body-col">
                  {industry.aboutBody.map((paragraph, idx) => (
                    <p key={idx} className="sdp-about-paragraph">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* ============================================================
            C. CORE INDUSTRY CAPABILITIES (6 Domain-Specific Cards)
            ============================================================ */}
        {industry.capabilities && industry.capabilities.length > 0 && (
          <section
            className="sdp-section sdp-offer-clean-section"
            aria-labelledby="ind-capabilities-title"
          >
            <div className="sdp-container">
              <div className="sdp-offer-clean-header">
                <h2 className="sdp-offer-clean-title" id="ind-capabilities-title">
                  Core {industry.name} Software Capabilities
                </h2>
                {industry.capabilitiesIntro && (
                  <p className="sdp-offer-clean-subtitle">
                    {industry.capabilitiesIntro}
                  </p>
                )}
              </div>

              <div className="services-bento-grid ind-cap-bento-grid">
                {industry.capabilities.map((cap) => (
                  <div key={cap.title} className="services-bento-card">
                    <div className="services-bento-card-inner">
                      <h3 className="services-bento-card-title">{cap.title}</h3>
                      <p className="services-bento-card-desc">{cap.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            D. GROWTH-DRIVEN SOLUTIONS (8 Bespoke Domain Black Cards)
            ============================================================ */}
        <section
          id="industry-capabilities"
          className="growth-solutions-section"
          aria-labelledby="growth-solutions-title"
        >
          <div className="sdp-container">
            <div className="growth-solutions-header">
              <h2
                className="growth-solutions-heading"
                id="growth-solutions-title"
              >
                Spanyx Growth-Driven Solutions
              </h2>
            </div>

            <div className="growth-solutions-grid">
              {growthCards.map((card, idx) => (
                <div key={idx} className="growth-solution-card">
                  <h3 className="growth-solution-title">{card.title}</h3>
                  <ul className="growth-solution-list">
                    {card.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="growth-solution-item">
                        <span className="growth-bullet" aria-hidden="true">
                          •
                        </span>
                        <span className="growth-item-text">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="growth-solutions-cta-wrap">
              <button
                type="button"
                className="growth-solutions-cta-btn"
                onClick={handleOpenContact}
              >
                <span>Start a Conversation</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 8H12.5M8.5 4L12.5 8L8.5 12"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================
            D2. IN-DEPTH INDUSTRY ENGINEERING GUIDE (Matches AI Agents)
            ============================================================ */}
        {industry.educationalGuide && (
          <section
            className="sdp-section sdp-edu-section"
            aria-labelledby="ind-edu-title"
          >
            <div className="sdp-container">
              <div className="sdp-edu-layout">
                <div className="sdp-edu-intro-col">
                  <h2 className="sdp-edu-title" id="ind-edu-title">
                    {industry.educationalGuide.title}
                  </h2>
                  <p className="sdp-edu-intro">{industry.educationalGuide.intro}</p>
                  <div className="sdp-edu-banner-wrap">
                    <img
                      src={industry.educationalGuide.image}
                      alt={industry.educationalGuide.imageAlt}
                      width={1600}
                      height={891}
                      loading="lazy"
                      decoding="async"
                      className="sdp-edu-banner-img"
                    />
                  </div>
                </div>

                <div className="sdp-edu-chapters-col">
                  {industry.educationalGuide.chapters.map((chapter) => (
                    <article key={chapter.heading} className="sdp-edu-chapter">
                      <h3 className="sdp-edu-chapter-heading">{chapter.heading}</h3>
                      {chapter.paragraphs.map((p, idx) => (
                        <p key={idx} className="sdp-edu-chapter-p">
                          {p}
                        </p>
                      ))}
                      {chapter.takeaways && chapter.takeaways.length > 0 && (
                        <ul className="sdp-edu-takeaways">
                          {chapter.takeaways.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            E. FREQUENTLY ASKED QUESTIONS (Smooth Accordion, Black Active/Hover)
            ============================================================ */}
        {industry.faqs && industry.faqs.length > 0 && (
          <section className="ind-faq-section" aria-labelledby="ind-faq-title">
            <div className="sdp-container">
              <div className="ind-faq-container">
                <div className="ind-section-header ind-faq-header">
                  <h2 className="ind-section-title" id="ind-faq-title">
                    Frequently Asked Questions
                  </h2>
                  <p className="ind-section-subtitle">
                    Key insights into our engineering approach, system integration, and security protocols for {industry.name}.
                  </p>
                </div>

                <div className="ind-faq-columns">
                  {[
                    industry.faqs.slice(0, Math.ceil(industry.faqs.length / 2)),
                    industry.faqs.slice(Math.ceil(industry.faqs.length / 2)),
                  ].map((colFaqs, colIdx) => {
                    const offset = colIdx === 0 ? 0 : Math.ceil(industry.faqs!.length / 2);
                    return (
                      <div key={colIdx} className="ind-faq-col">
                        {colFaqs.map((faq, localIdx) => {
                          const idx = offset + localIdx;
                          const isOpen = openFaqIndex === idx;
                          return (
                            <div
                              key={idx}
                              className={`ind-faq-item ${isOpen ? 'is-open' : ''}`}
                            >
                              <button
                                type="button"
                                className="ind-faq-button"
                                onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                                aria-expanded={isOpen}
                              >
                                <span className="ind-faq-question">{faq.question}</span>
                                <span className="ind-faq-icon" aria-hidden="true">
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                  >
                                    <path
                                      d="M4 6L8 10L12 6"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </span>
                              </button>
                              <div
                                className="ind-faq-collapse"
                                aria-hidden={!isOpen}
                              >
                                <div className="ind-faq-answer-inner">
                                  <div className="ind-faq-answer">
                                    <p>{faq.answer}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3 RELEVANT BLOGS ABOVE CONTACT US FORM */}
        <RelatedBlogsSection slug={industry.slug} contextLabel={industry.name} />
        </main>

      {/* Atmospheric Footer & Contact Overlay */}
      <Footer
        onOpenContact={(buttonEl) => contactOverlayRef.current?.openFrom(buttonEl)}
      />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
