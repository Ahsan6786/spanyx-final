'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  SHOWCASE_CATEGORIES,
  ShowcaseCategoryDetail,
} from '@/data/whatWeCreateData';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import DynamicIslandNav from '@/components/DynamicIslandNav';
import Footer from '@/components/Footer';
import { handleSmartBackNavigation } from '@/components/navigation/ScrollRestorationManager';

interface ServiceDetailPageProps {
  category: ShowcaseCategoryDetail;
}

export default function ServiceDetailPage({
  category,
}: ServiceDetailPageProps) {
  const router = useRouter();
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const heroFrameRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const mobileFrameRef = useRef<HTMLDivElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);

  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isHeroInView, setIsHeroInView] = useState(true);
  const [shouldLoadMobileVideo, setShouldLoadMobileVideo] = useState(false);
  const [isMobileInView, setIsMobileInView] = useState(false);
  const [isMobileVideoReady, setIsMobileVideoReady] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Hero video visibility observer: auto-play immediately on open, pause when scrolled away
  useEffect(() => {
    setIsVideoReady(false);
    if (!category.video) return;

    const vid = heroVideoRef.current;
    if (vid) {
      if (vid.readyState >= 2) {
        setIsVideoReady(true);
      }
      vid.play().catch(() => {});
    }

    const frame = heroFrameRef.current;
    if (!frame || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsHeroInView(entry.isIntersecting);
        }
      },
      { rootMargin: '80px 0px', threshold: 0.05 }
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, [category.slug, category.video]);

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (!vid || !category.video) return;
    if (isHeroInView) {
      vid.play().catch(() => { });
    } else if (!vid.paused) {
      vid.pause();
    }
  }, [isHeroInView, category.video]);

  // Mobile showcase video: pre-buffer early on scroll approach (or idle) & auto-play when scrolled into view
  useEffect(() => {
    setIsMobileVideoReady(false);
    setShouldLoadMobileVideo(false);
    setIsMobileInView(false);

    const mobileVideo = category.mobileShowcase?.video;
    if (!mobileVideo) return;

    const frame = mobileFrameRef.current;
    if (!frame || typeof IntersectionObserver === 'undefined') {
      setShouldLoadMobileVideo(true);
      setIsMobileInView(true);
      return;
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoadMobileVideo(true);
            preloadObserver.disconnect();
          }
        }
      },
      { rootMargin: '850px 0px', threshold: 0 }
    );

    const playbackObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoadMobileVideo(true);
          }
          setIsMobileInView(entry.isIntersecting);
        }
      },
      { rootMargin: '80px 0px', threshold: 0.08 }
    );

    preloadObserver.observe(frame);
    playbackObserver.observe(frame);

    // Quietly prewarm during browser idle time if user is not on Data Saver mode
    const conn =
      typeof navigator !== 'undefined'
        ? (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
        : undefined;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    if (!conn?.saveData) {
      idleTimer = setTimeout(() => {
        setShouldLoadMobileVideo(true);
      }, 350);
    }

    return () => {
      preloadObserver.disconnect();
      playbackObserver.disconnect();
      if (idleTimer) clearTimeout(idleTimer);
    };
  }, [category.slug, category.mobileShowcase?.video]);

  useEffect(() => {
    const vid = mobileVideoRef.current;
    if (!vid || !shouldLoadMobileVideo) return;
    if (vid.readyState >= 2) {
      setIsMobileVideoReady(true);
    }
    if (isMobileInView) {
      vid.play().catch(() => { });
    } else if (!vid.paused) {
      vid.pause();
    }
  }, [shouldLoadMobileVideo, isMobileInView]);

  const handleOpenContact = (e?: React.MouseEvent<HTMLElement> | HTMLElement) => {
    if (e && 'preventDefault' in e) {
      e.preventDefault();
      e.stopPropagation();
      contactOverlayRef.current?.openFrom(e.currentTarget);
    } else if (e instanceof HTMLElement) {
      contactOverlayRef.current?.openFrom(e);
    }
  };

  const handleScrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="sdp-page">
      {/* Dynamic Island Navigation Bar */}
      <DynamicIslandNav onOpenContact={(btn) => handleOpenContact(btn)} />

      {/* Seamless Top Header: Logo + Back Button on left, Contact on right */}
      <header className="sdp-header">
        <div className="sdp-header-inner">
          {/* Left: Back Button in place of logo */}
          <div className="sdp-header-left">
            <Link
              href="/#what-we-create"
              className="sdp-circle-back-btn"
              title="Back to We Create"
              aria-label="Back to We Create"
              onClick={(e) => {
                const cardIdx = Math.max(
                  0,
                  SHOWCASE_CATEGORIES.findIndex((c) => c.slug === category.slug)
                );
                handleSmartBackNavigation(e, router, '/#what-we-create', {
                  requireParentMatch: true,
                  showcaseFallback: {
                    slug: category.slug,
                    cardIndex: cardIdx,
                  },
                });
              }}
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

          {/* Right: Contact Us Button */}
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
          </div>
        </div>
      </header>

      <main id="main-content" className="sdp-main">
        {/* A. HERO SECTION */}
        <section className="sdp-hero" aria-labelledby="sdp-hero-title">
          <div className="sdp-container">
            <div className="sdp-hero-grid">
              <div className="sdp-hero-copy">
                <h1 className="sdp-hero-category-title" id="sdp-hero-title">
                  {category.title}
                </h1>

                <p className="sdp-hero-headline">{category.heroHeadline}</p>

                <p className="sdp-hero-intro">{category.heroIntro}</p>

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
                        d="M4 12L12 4H5.5M12 4V10.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {category.slug === 'scroll-driven-animations' && (
                    <Link
                      href="/what-we-create/scroll-driven-animations/demo"
                      className="sdp-btn-secondary sdp-btn-demo"
                    >
                      <span>Demo Preview</span>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 12L12 4H5.5M12 4V10.5"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  )}
                </div>
              </div>

              <div className="sdp-hero-visual">
                <div className="sdp-visual-stage">
                  <div
                    ref={heroFrameRef}
                    className={[
                      'sdp-visual-frame',
                      category.video && 'has-video',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={{ position: 'relative' }}
                  >
                    <picture>
                      {category.mobileImage && (
                        <source
                          media="(max-width: 767px)"
                          srcSet={category.mobileImage}
                          type="image/webp"
                        />
                      )}
                      <source
                        srcSet={category.image.replace(/\.(png|jpe?g)$/i, '.webp')}
                        type="image/webp"
                      />
                      <img
                        src={category.image}
                        alt={`${category.title} — SPANYX Showcase`}
                        className="sdp-visual-img"
                        width={1280}
                        height={960}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                      />
                    </picture>
                    {category.video && (
                      <video
                        key={category.video}
                        ref={heroVideoRef}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        poster={category.mobileImage || category.image.replace(/\.(png|jpe?g)$/i, '.webp')}
                        onLoadedData={(e) => {
                          setIsVideoReady(true);
                          e.currentTarget.play().catch(() => {});
                        }}
                        onPlaying={() => setIsVideoReady(true)}
                        onCanPlay={(e) => {
                          setIsVideoReady(true);
                          e.currentTarget.play().catch(() => {});
                        }}
                        className="sdp-visual-img"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          opacity: isVideoReady ? 1 : 0,
                          transition: 'opacity 0.18s ease-out',
                        }}
                      >
                        {category.mobileVideo && (
                          <source
                            media="(max-width: 767px)"
                            src={category.mobileVideo}
                            type="video/mp4"
                          />
                        )}
                        <source src={category.video} type="video/mp4" />
                      </video>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* B. ABOUT THE SERVICE */}
        <section className="sdp-section sdp-about-section">
          <div className="sdp-container">
            <div className="sdp-about-wrap">
              <div className="sdp-about-header">
                <h2 className="sdp-about-headline">
                  {category.aboutHeadline}
                </h2>
              </div>

              <div className="sdp-about-columns">
                <div className="sdp-about-lead-col">
                  <div className="sdp-about-lead-card">
                    <p className="sdp-about-lead">{category.aboutLead}</p>
                  </div>
                </div>

                <div className="sdp-about-body-col">
                  {category.aboutBody.map((paragraph, idx) => (
                    <p key={idx} className="sdp-about-paragraph">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MOBILE & DEVICE SHOWCASE SECTION */}
        {category.mobileShowcase && (
          <section
            className="sdp-section sdp-mobile-section"
            aria-label="Device and Mobile Showcase"
          >
            <div className="sdp-container">
              <div className="sdp-mobile-grid">
                <div className="sdp-mobile-copy">
                  <h2 className="sdp-section-heading sdp-mobile-heading">
                    {category.mobileShowcase.heading}
                  </h2>
                  <p className="sdp-mobile-desc">
                    {category.mobileShowcase.description}
                  </p>

                  {category.mobileShowcase.details &&
                    category.mobileShowcase.details.length > 0 && (
                      <ul className="sdp-mobile-points-list">
                        {category.mobileShowcase.details.map((point) => (
                          <li key={point} className="sdp-mobile-point-item">
                            <span className="sdp-mobile-point-icon">
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                                aria-hidden="true"
                              >
                                <path
                                  d="M3.5 8.5L6.5 11.5L12.5 4.5"
                                  stroke="currentColor"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                </div>

                <div className="sdp-mobile-visual">
                  <div
                    ref={mobileFrameRef}
                    className={[
                      'sdp-mobile-frame',
                      category.mobileShowcase.video && 'has-video',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <picture>
                      {category.mobileShowcase.mobileImage && (
                        <source
                          media="(max-width: 767px)"
                          srcSet={category.mobileShowcase.mobileImage}
                          type="image/webp"
                        />
                      )}
                      <source
                        srcSet={category.mobileShowcase.image.replace(/\.(png|jpe?g)$/i, '.webp')}
                        type="image/webp"
                      />
                      <img
                        src={category.mobileShowcase.image}
                        alt={category.mobileShowcase.heading}
                        className="sdp-mobile-img"
                        width={1280}
                        height={960}
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>

                    {category.mobileShowcase.video && shouldLoadMobileVideo && (
                      <video
                        key={category.mobileShowcase.video}
                        ref={mobileVideoRef}
                        autoPlay={isMobileInView}
                        loop
                        muted
                        playsInline
                        preload="auto"
                        onLoadedData={(e) => {
                          setIsMobileVideoReady(true);
                          if (isMobileInView) {
                            e.currentTarget.play().catch(() => { });
                          }
                        }}
                        onPlaying={() => setIsMobileVideoReady(true)}
                        onCanPlay={(e) => {
                          setIsMobileVideoReady(true);
                          if (isMobileInView) {
                            e.currentTarget.play().catch(() => { });
                          }
                        }}
                        className="sdp-mobile-video-layer"
                        style={{
                          opacity: isMobileVideoReady ? 1 : 0,
                        }}
                      >
                        {category.mobileShowcase.mobileVideo && (
                          <source
                            media="(max-width: 767px)"
                            src={category.mobileShowcase.mobileVideo}
                            type="video/mp4"
                          />
                        )}
                        <source
                          src={category.mobileShowcase.video}
                          type="video/mp4"
                        />
                      </video>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* WHAT WE OFFER — CLEAN 3 CARDS SECTION */}
        {category.capabilities && category.capabilities.length > 0 && (
          <section
            className="sdp-section sdp-offer-clean-section"
            aria-labelledby="sdp-offer-title"
          >
            <div className="sdp-container">
              <div className="sdp-offer-clean-header">
                <h2 className="sdp-offer-clean-title" id="sdp-offer-title">
                  What We Offer
                </h2>
                {category.capabilitiesIntro && (
                  <p className="sdp-offer-clean-subtitle">
                    {category.capabilitiesIntro}
                  </p>
                )}
              </div>

              <div className="sdp-offer-clean-grid">
                {category.capabilities.slice(0, 3).map((item) => (
                  <div key={item.title} className="sdp-offer-clean-card">
                    <h3 className="sdp-offer-clean-card-title">{item.title}</h3>
                    <p className="sdp-offer-clean-card-desc">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FREQUENTLY ASKED QUESTIONS */}
        {category.faqs && category.faqs.length > 0 && (
          <section className="ind-faq-section" aria-labelledby="sdp-faq-title">
            <div className="sdp-container">
              <div className="ind-faq-container">
                <div className="ind-section-header ind-faq-header">
                  <h2 className="ind-section-title" id="sdp-faq-title">
                    Frequently Asked Questions
                  </h2>
                  <p className="ind-section-subtitle">
                    Clear answers on architecture, ownership, security, and delivery for {category.title}.
                  </p>
                </div>

                <div className="ind-faq-list">
                  {category.faqs.map((faq, idx) => {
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
              </div>
            </div>
          </section>
        )}

        <section className="sdp-offer-section" aria-label="Related Industries and Contact">
          <div className="sdp-container">
            <div className="sdp-offer-inner">
              <h2 className="sdp-section-title">
                Industries &amp; Next Steps
              </h2>
              <p className="sdp-section-desc">
                Explore how SPANYX applies {category.title.toLowerCase()} across
                Indian and global industries, or speak directly with our
                engineering team.
              </p>
              <div className="sdp-offer-actions">
                <Link href="/industries/real-estate" className="sdp-btn-secondary">
                  Real Estate Software India
                </Link>
                <Link href="/industries/banking-finance" className="sdp-btn-secondary">
                  Banking &amp; FinTech Software India
                </Link>
                <Link href="/industries/e-commerce" className="sdp-btn-secondary">
                  Custom E-Commerce Development India
                </Link>
                <Link href="/industries" className="sdp-btn-secondary">
                  All 16 Industries
                </Link>
                <button
                  type="button"
                  className="sdp-btn-primary"
                  onClick={(e) => handleOpenContact(e)}
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FULL-WIDTH ATMOSPHERIC GRADIENT FOOTER (REFERENCE DESIGN) */}
      <Footer onOpenContact={(buttonEl) => contactOverlayRef.current?.openFrom(buttonEl)} />

      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
