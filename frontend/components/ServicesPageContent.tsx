'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import { SERVICES_LIST, ServiceListingItem } from '@/data/servicesData';

function ServiceCardVisual({
  service,
  isPriority = false,
}: {
  service: ServiceListingItem;
  isPriority?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    if (!service.video) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoadVideo(true);
      setIsInView(true);
      return;
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoadVideo(true);
            preloadObserver.disconnect();
          }
        }
      },
      { rootMargin: '150px 0px', threshold: 0 }
    );

    const playObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoadVideo(true);
          }
          setIsInView(entry.isIntersecting);
        }
      },
      { rootMargin: '60px 0px', threshold: 0.1 }
    );

    preloadObserver.observe(el);
    playObserver.observe(el);

    return () => {
      preloadObserver.disconnect();
      playObserver.disconnect();
    };
  }, [service.video]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !shouldLoadVideo) return;
    if (vid.readyState >= 2) {
      setIsVideoReady(true);
    }
    if (isInView) {
      vid.play().catch(() => {});
    } else if (!vid.paused) {
      vid.pause();
    }
  }, [shouldLoadVideo, isInView]);

  return (
    <div ref={containerRef} className="service-card-visual">
      <picture>
        {service.mobileImage && (
          <source
            media="(max-width: 767px)"
            srcSet={service.mobileImage}
            type="image/webp"
          />
        )}
        <source srcSet={service.webpImage} type="image/webp" />
        <img
          src={service.image}
          alt={`${service.title} — SPANYX Service`}
          className="service-card-img"
          loading={isPriority ? 'eager' : 'lazy'}
          fetchPriority={isPriority ? 'high' : undefined}
          decoding="async"
          width={1280}
          height={960}
        />
      </picture>

      {service.video && shouldLoadVideo && (
        <video
          ref={videoRef}
          autoPlay={isInView}
          loop
          muted
          playsInline
          preload="metadata"
          poster={service.mobileImage || service.webpImage}
          onLoadedData={(e) => {
            setIsVideoReady(true);
            if (isInView) {
              e.currentTarget.play().catch(() => {});
            }
          }}
          onPlaying={() => setIsVideoReady(true)}
          onCanPlay={(e) => {
            setIsVideoReady(true);
            if (isInView) {
              e.currentTarget.play().catch(() => {});
            }
          }}
          className="service-card-video-layer"
          style={{ opacity: isVideoReady ? 1 : 0 }}
        >
          {service.mobileVideo && (
            <source
              media="(max-width: 767px)"
              src={service.mobileVideo}
              type="video/mp4"
            />
          )}
          <source src={service.video} type="video/mp4" />
        </video>
      )}
    </div>
  );
}

export default function ServicesPageContent() {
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
    <div className="services-page apple-page-root">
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

      <main id="main-content" className="services-main">
        {/* ============================================================
            HERO SECTION
            ============================================================ */}
        <section className="services-hero-section" aria-labelledby="services-hero-title">
          <div className="services-container">
            <div className="services-hero-header">
              <h1 className="services-hero-title" id="services-hero-title">
                Software, AI &amp; Web Development Services
              </h1>
              <p className="services-hero-subtitle">
                Choose what you need: AI agents, SaaS, ERP, business websites, scroll experiences, portfolios, web apps or FinTech platforms—engineered for businesses across the USA, UK, UAE, Saudi Arabia, GCC and worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            7 SERVICES GRID (Generous spacing, perfectly fitted images, concise copy)
            ============================================================ */}
        <section className="services-grid-section" aria-label="Services Catalog">
          <div className="services-container">
            <div className="services-grid">
              {SERVICES_LIST.map((service, index) => (
                <Link
                  key={service.id}
                  href={service.href}
                  className="service-card"
                  title={`View ${service.title}`}
                >
                  {/* Service Visual Preview Frame (Exact 4:3 fit) */}
                  <ServiceCardVisual service={service} isPriority={index === 0} />

                  {/* Concise Service Card Content */}
                  <div className="service-card-body">
                    <h2 className="service-card-title">{service.title}</h2>
                    <p className="service-card-desc">{service.subtitle}</p>

                    <div className="service-card-action">
                      <span>Explore</span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 12L12 4M12 4H5.5M12 4V10.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            ENTERPRISE ENGINEERING GUIDE (High-SEO Keyword Depth)
            ============================================================ */}
        <section
          className="sdp-section sdp-edu-section"
          aria-labelledby="services-edu-title"
        >
          <div className="sdp-container">
            <div className="sdp-edu-layout">
              <div className="sdp-edu-intro-col">
                <h2 className="sdp-edu-title" id="services-edu-title">
                  Custom Software &amp; Enterprise AI Engineering for Global Teams
                </h2>
                <p className="sdp-edu-intro">
                  SPANYX partners with funded startups, SMEs, and enterprises across the USA, UK, UAE, Saudi Arabia, and global markets to architect Next.js web applications, multi-tenant SaaS platforms, custom ERP systems, and autonomous AI agents with full source-code ownership.
                </p>
                <div className="sdp-edu-banner-wrap">
                  <img
                    src="/images/services/black-square.svg"
                    alt="SPANYX Enterprise Software Engineering Architecture"
                    width={1600}
                    height={891}
                    loading="lazy"
                    decoding="async"
                    className="sdp-edu-banner-img"
                  />
                </div>
              </div>

              <div className="sdp-edu-chapters-col">
                <article className="sdp-edu-chapter">
                  <h3 className="sdp-edu-chapter-heading">
                    1. Custom Software Engineering vs. Rigid Off-the-Shelf Suites
                  </h3>
                  <p className="sdp-edu-chapter-p">
                    Growing businesses outgrow fragmented spreadsheets and per-seat SaaS subscriptions quickly. Generic tools force finance, operations, and sales teams into manual workarounds, duplicate data entry, and disconnected reporting.
                  </p>
                  <p className="sdp-edu-chapter-p">
                    As a global custom software development partner, SPANYX designs unified cloud ERPs, client portals, and B2B platforms tailored to your exact approval hierarchies, Stripe and regional payment gateways, and ERP accounting integrations.
                  </p>
                </article>

                <article className="sdp-edu-chapter">
                  <h3 className="sdp-edu-chapter-heading">
                    2. Full-Stack Architecture: Next.js, Node.js, PostgreSQL &amp; Agentic AI
                  </h3>
                  <p className="sdp-edu-chapter-p">
                    Every digital product is engineered on a modern, type-safe stack—React and Next.js App Router for fast Core Web Vitals, Node.js and Python APIs for concurrent backends, and PostgreSQL or SQLite WAL for ACID-compliant data integrity.
                  </p>
                  <p className="sdp-edu-chapter-p">
                    For AI automation, we combine deterministic business rules with Retrieval-Augmented Generation (RAG), structured JSON tool-calling, and human-in-the-loop checkpoints aligned with regional privacy standards including GDPR, UK GDPR, UAE PDPL, and India&apos;s DPDP Act.
                  </p>
                  <ul className="sdp-edu-takeaways">
                    <li>Full source-code and intellectual property ownership with zero per-user licensing fees from us.</li>
                    <li>Built for global &amp; GCC operations: multi-currency billing, VAT/tax readiness, e-invoicing workflows, Stripe, and regional payment rails.</li>
                    <li>Technical SEO, JSON-LD structured data, and fast mobile loading engineered into every public web platform.</li>
                  </ul>
                </article>

                <article className="sdp-edu-chapter">
                  <h3 className="sdp-edu-chapter-heading">
                    3. Transparent Sprint Delivery Across USA, UK, UAE, KSA &amp; Global Markets
                  </h3>
                  <p className="sdp-edu-chapter-p">
                    You collaborate directly with senior full-stack and AI engineers—reviewing weekly staging builds, API documentation, and automated test suites from architecture discovery through cloud deployment and long-term SLA maintenance.
                  </p>
                </article>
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
