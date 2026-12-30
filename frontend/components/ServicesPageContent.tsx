'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import { SERVICES_LIST } from '@/data/servicesData';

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
    <div className="services-page apple-page-root ind-has-top-banner">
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
        {/* 0. FULL-WIDTH 70VH TOP COVER VIDEO (erp.mp4) */}
        <section className="ind-cinematic-hero" aria-labelledby="services-hero-title">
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
                src="/videos/covers/erp-mob.mp4"
                type="video/mp4"
              />
              <source src="/videos/covers/erp.mp4" type="video/mp4" />
            </video>
            <div className="ind-cinematic-scrim" />
          </div>

          <div className="ind-cinematic-content sdp-cinematic-content">
            <span className="ind-cinematic-eyebrow">Our Services</span>
            <h1 className="ind-cinematic-title" id="services-hero-title">
              Software Engineering That Leads Your Market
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

        <section className="services-bento-main services-bento-section" aria-label="Services Directory">
          <div className="services-container">
            <div className="services-bento-header">
              <h2 className="services-bento-heading">
                OUR SERVICES
              </h2>
              <p className="services-bento-intro">
                We engineer custom AI agents, multi-tenant SaaS platforms, enterprise cloud ERP systems, corporate websites, and FinTech software for teams across Asia, the GCC, the Middle East, Europe, and global markets.
              </p>
            </div>

            <div className="services-bento-grid">
              {SERVICES_LIST.map((service) => (
                <Link
                  key={service.id}
                  href={service.href}
                  className="services-bento-card"
                  title={`Explore ${service.title}`}
                >
                  <div className="services-bento-card-inner">
                    <h2 className="services-bento-card-title">{service.title}</h2>
                    <p className="services-bento-card-desc">{service.subtitle}</p>
                  </div>
                </Link>
              ))}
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
