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
          alwaysOpen={true}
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
                Services &amp; Digital Solutions
              </h1>
              <p className="services-hero-subtitle">
                We build custom software, modern business websites, and intelligent digital systems tailored to help your company run efficiently and grow.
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
      </main>

      {/* Atmospheric Footer & Contact Overlay */}
      <Footer onOpenContact={(btnEl) => contactOverlayRef.current?.openFrom(btnEl)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
