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
import HomeCaseStudiesShowcase from '@/components/HomeCaseStudiesShowcase';
import DynamicIslandNav from '@/components/DynamicIslandNav';
import SdpMobileMenuButton from '@/components/SdpMobileMenuButton';
import Footer from '@/components/Footer';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';
import RelatedBlogsSection from '@/components/RelatedBlogsSection';
import { handleSmartBackNavigation } from '@/components/navigation/ScrollRestorationManager';

interface ServiceDetailPageProps {
  category: ShowcaseCategoryDetail;
}

const SERVICE_COVER_VIDEOS: Record<string, string> = {
  'ai-agents': '/videos/covers/ai-copilot.mp4',
  'saas-platforms': '/videos/covers/sas-dev.mp4',
  'erp-solutions': '/videos/covers/erp.mp4',
  'business-websites': '/videos/covers/business.mp4',
  'scroll-driven-animations': '/videos/covers/video4.mp4',
  'brand-portfolio-websites': '/videos/covers/video5.mp4',
  'web-applications': '/videos/covers/mobile-add-dev.mp4',
  'trading-fintech-platforms': '/videos/covers/cyber-sec.mp4',
};

const VIDEOS_WITHOUT_MOBILE_VARIANT = new Set([
  '/videos/covers/cyber-sec.mp4',
  '/videos/covers/ai-copilot.mp4',
]);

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
  const [activeEduId, setActiveEduId] = useState<string | null>(
    () => category.educationalGuide?.chapters.find((c) => c.id)?.id ?? null
  );

  // Scroll-spy for the sticky guide Table of Contents
  useEffect(() => {
    const chapters = category.educationalGuide?.chapters;
    if (!chapters || typeof window === 'undefined') return;
    const ids = chapters.map((c) => c.id).filter(Boolean) as string[];
    if (ids.length === 0) return;

    setActiveEduId(ids[0]);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveEduId(entry.target.id);
          }
        }
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [category.slug, category.educationalGuide]);

  // Hero video visibility observer: auto-play immediately on open, pause when scrolled away
  useEffect(() => {
    setIsVideoReady(false);
    if (!category.video) return;

    const vid = heroVideoRef.current;
    if (vid) {
      if (vid.readyState >= 2) {
        setIsVideoReady(true);
      }
      vid.play().catch(() => { });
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

  const coverVideoSrc = SERVICE_COVER_VIDEOS[category.slug];
  const coverVideoMobSrc =
    coverVideoSrc && !VIDEOS_WITHOUT_MOBILE_VARIANT.has(coverVideoSrc)
      ? coverVideoSrc.replace(/\.mp4$/i, '-mob.mp4')
      : undefined;

  return (
    <div className="sdp-page ind-has-top-banner">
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
            <SdpMobileMenuButton
              onOpenContact={(btn) => contactOverlayRef.current?.openFrom(btn)}
            />
          </div>
        </div>
      </header>

      <main id="main-content" className="sdp-main">
        {/* 0. FULL-WIDTH 70VH TOP COVER VIDEO (Matches /industries/real-estate) */}
        <section className="ind-cinematic-hero" aria-labelledby="sdp-banner-title">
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

          <div className="ind-cinematic-content sdp-cinematic-content">
            <span className="ind-cinematic-eyebrow">{category.title}</span>
            <p className="ind-cinematic-title" id="sdp-banner-title">
              {category.coverHeadline || category.title}
            </p>
            <div className="spx-banner-actions">
              <button
                type="button"
                className="spx-banner-demo-btn"
                onClick={(e) => handleOpenContact(e.currentTarget)}
              >
                Book a Free Demo
              </button>
              <WhatsAppCtaButton variant="banner" label="WhatsApp" />
              {category.slug === 'ai-agents' && (
                <Link href="/xsearch" className="spx-banner-xsearch-btn">
                  Use XSearch AI
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* A. HERO SECTION */}
        <section className="sdp-hero" aria-labelledby="sdp-hero-title">
          <div className="sdp-container">
            <div className="sdp-hero-grid">
              <div className="sdp-hero-copy">
                <h1 className="sdp-hero-category-title" id="sdp-hero-title">
                  {category.heroTitle || category.title}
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
                        alt={category.heroImageAlt || `${category.title} — SPANYX Showcase`}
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
                          e.currentTarget.play().catch(() => { });
                        }}
                        onPlaying={() => setIsVideoReady(true)}
                        onCanPlay={(e) => {
                          setIsVideoReady(true);
                          e.currentTarget.play().catch(() => { });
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
                        preload="metadata"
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

        {/* GROWTH-DRIVEN SOLUTIONS (Black Section with 8 Sharp White Cards) */}
        {((category.growthSolutions && category.growthSolutions.length > 0) ||
          (category.capabilities && category.capabilities.length > 0)) && (
          <section
            id="service-capabilities"
            className="growth-solutions-section"
            aria-labelledby="sdp-offer-title"
          >
            <div className="sdp-container">
              <div className="growth-solutions-header">
                <h2 className="growth-solutions-heading" id="sdp-offer-title">
                  Spanyx Growth-Driven Solutions
                </h2>
              </div>

              <div className="growth-solutions-grid">
                {category.growthSolutions && category.growthSolutions.length > 0
                  ? category.growthSolutions.map((card, idx) => (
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
                    ))
                  : category.capabilities.map((item) => (
                      <div key={item.title} className="growth-solution-card">
                        <h3 className="growth-solution-title">{item.title}</h3>
                        <ul className="growth-solution-list">
                          <li className="growth-solution-item">
                            <span className="growth-bullet" aria-hidden="true">
                              •
                            </span>
                            <span className="growth-item-text">
                              {item.description}
                            </span>
                          </li>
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
          </section>
        )}

        {/* IN-DEPTH EDUCATIONAL GUIDE & VISUAL (When provided, e.g. AI Agents) */}
        {category.educationalGuide && (
          <section
            className="sdp-section sdp-edu-section"
            aria-labelledby="sdp-edu-title"
          >
            <div className="sdp-container">
              <div className="sdp-edu-header-box">
                <h2 className="sdp-edu-title" id="sdp-edu-title">
                  {category.educationalGuide.title}
                </h2>
                <p className="sdp-edu-intro">{category.educationalGuide.intro}</p>
              </div>

              <div className="sdp-edu-layout">
                <div className="sdp-edu-intro-col">
                  <div className="sdp-edu-banner-wrap">
                    <img
                      src={category.educationalGuide.image}
                      alt={category.educationalGuide.imageAlt}
                      width={1600}
                      height={891}
                      loading="lazy"
                      decoding="async"
                      className="sdp-edu-banner-img"
                    />
                  </div>
                  {category.educationalGuide.chapters.some((c) => c.id) && (
                    <nav className="sdp-edu-toc" aria-label="On this page">
                      <p className="sdp-edu-toc-title">On this page</p>
                      <ul className="sdp-edu-toc-list">
                        {category.educationalGuide.chapters.map((chapter) =>
                          chapter.id ? (
                            <li key={chapter.id}>
                              <a
                                href={`#${chapter.id}`}
                                className={`sdp-edu-toc-link${
                                  activeEduId === chapter.id ? ' is-active' : ''
                                }`}
                                onClick={(e) => {
                                  setActiveEduId(chapter.id!);
                                  handleScrollToSection(e, chapter.id!);
                                }}
                              >
                                <span>{chapter.heading}</span>
                                <span className="sdp-edu-toc-arrow" aria-hidden="true">
                                  →
                                </span>
                              </a>
                            </li>
                          ) : null
                        )}
                      </ul>
                    </nav>
                  )}
                </div>

                <div className="sdp-edu-chapters-col">
                  {category.educationalGuide.chapters.map((chapter) => (
                    <article
                      key={chapter.heading}
                      id={chapter.id}
                      className="sdp-edu-chapter"
                    >
                      <h3 className="sdp-edu-chapter-heading">{chapter.heading}</h3>
                      {chapter.paragraphs.map((p, idx) => (
                        <p key={idx} className="sdp-edu-chapter-p">
                          {p}
                        </p>
                      ))}
                      {chapter.table && (
                        <div className="sdp-edu-table-wrap">
                          <table className="sdp-edu-table">
                            <caption className="sdp-edu-table-caption">
                              {chapter.table.caption}
                            </caption>
                            <thead>
                              <tr>
                                {chapter.table.headers.map((header) => (
                                  <th
                                    key={header}
                                    scope="col"
                                    className="sdp-edu-th"
                                  >
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {chapter.table.rows.map((row, rowIdx) => (
                                <tr key={rowIdx}>
                                  {row.map((cell, cellIdx) =>
                                    cellIdx === 0 ? (
                                      <th
                                        key={cellIdx}
                                        scope="row"
                                        className="sdp-edu-td-head"
                                      >
                                        {cell}
                                      </th>
                                    ) : (
                                      <td key={cellIdx} className="sdp-edu-td">
                                        {cell}
                                      </td>
                                    )
                                  )}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {chapter.takeaways && chapter.takeaways.length > 0 && (
                        <ul className="sdp-edu-takeaways">
                          {chapter.takeaways.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}
                      {chapter.closingParagraph && (
                        <p className="sdp-edu-closing">
                          {chapter.closingParagraph}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* FREQUENTLY ASKED QUESTIONS */}
        {category.slug === 'ai-agents' && <HomeCaseStudiesShowcase />}

        {category.faqs && category.faqs.length > 0 && (
          <section className="ind-faq-section" aria-labelledby="sdp-faq-title">
            <div className="sdp-container">
              <div className="ind-faq-container">
                <div className="ind-section-header ind-faq-header">
                  <h2 className="ind-section-title" id="sdp-faq-title">
                    {category.faqHeading || 'Frequently Asked Questions'}
                  </h2>
                  <p className="ind-section-subtitle">
                    Clear answers on architecture, ownership, security, and delivery for {category.title}.
                  </p>
                </div>

                <div className="ind-faq-columns">
                  {[
                    category.faqs.slice(0, Math.ceil(category.faqs.length / 2)),
                    category.faqs.slice(Math.ceil(category.faqs.length / 2)),
                  ].map((colFaqs, colIdx) => {
                    const offset = colIdx === 0 ? 0 : Math.ceil(category.faqs!.length / 2);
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
                                <h3 className="ind-faq-question">{faq.question}</h3>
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

        <section className="sdp-offer-section" aria-label="Related Industries and Contact">
          <div className="sdp-container">
            <div className="sdp-offer-inner">
              <h2 className="sdp-section-title">
                {category.ctaHeadline || 'Industries & Next Steps'}
              </h2>
              <p className="sdp-section-desc">
                {category.ctaSubtext ||
                  `Explore how SPANYX applies ${category.title.toLowerCase()} across global industries, or speak directly with our engineering team.`}
              </p>
              <div className="sdp-offer-actions">
                {category.slug === 'ai-agents' && (
                  <>
                    <Link href="/what-we-create/saas-platforms" className="sdp-btn-secondary">
                      SaaS Platforms
                    </Link>
                    <Link href="/what-we-create/erp-solutions" className="sdp-btn-secondary">
                      ERP Solutions
                    </Link>
                    <Link href="/what-we-create/web-applications" className="sdp-btn-secondary">
                      Web Applications
                    </Link>
                  </>
                )}
                {category.slug === 'saas-platforms' && (
                  <>
                    <Link href="/what-we-create/web-applications" className="sdp-btn-secondary">
                      Web Applications
                    </Link>
                    <Link href="/what-we-create/ai-agents" className="sdp-btn-secondary">
                      AI Agents
                    </Link>
                    <Link href="/what-we-create/erp-solutions" className="sdp-btn-secondary">
                      ERP Solutions
                    </Link>
                  </>
                )}
                {category.slug === 'erp-solutions' && (
                  <>
                    <Link href="/what-we-create/web-applications" className="sdp-btn-secondary">
                      Web Applications
                    </Link>
                    <Link href="/what-we-create/ai-agents" className="sdp-btn-secondary">
                      AI Agents
                    </Link>
                    <Link href="/what-we-create/saas-platforms" className="sdp-btn-secondary">
                      SaaS Platforms
                    </Link>
                  </>
                )}
                {category.slug === 'business-websites' && (
                  <>
                    <Link href="/what-we-create/brand-portfolio-websites" className="sdp-btn-secondary">
                      Brand &amp; Portfolio Websites
                    </Link>
                    <Link href="/what-we-create/scroll-driven-animations" className="sdp-btn-secondary">
                      Scroll-Driven Animations
                    </Link>
                    <Link href="/what-we-create/web-applications" className="sdp-btn-secondary">
                      Web Applications
                    </Link>
                  </>
                )}
                {category.slug === 'scroll-driven-animations' && (
                  <>
                    <Link href="/what-we-create/brand-portfolio-websites" className="sdp-btn-secondary">
                      Brand &amp; Portfolio Websites
                    </Link>
                    <Link href="/what-we-create/business-websites" className="sdp-btn-secondary">
                      Custom Software Development
                    </Link>
                  </>
                )}
                {category.slug === 'brand-portfolio-websites' && (
                  <>
                    <Link href="/what-we-create/scroll-driven-animations" className="sdp-btn-secondary">
                      Scroll-Driven Animations
                    </Link>
                    <Link href="/what-we-create/business-websites" className="sdp-btn-secondary">
                      Custom Software Development
                    </Link>
                  </>
                )}
                {category.slug === 'web-applications' && (
                  <>
                    <Link href="/what-we-create/saas-platforms" className="sdp-btn-secondary">
                      SaaS Platforms
                    </Link>
                    <Link href="/what-we-create/ai-agents" className="sdp-btn-secondary">
                      AI Agents
                    </Link>
                    <Link href="/what-we-create/trading-fintech-platforms" className="sdp-btn-secondary">
                      Trading &amp; FinTech
                    </Link>
                  </>
                )}
                {category.slug === 'trading-fintech-platforms' && (
                  <>
                    <Link href="/what-we-create/web-applications" className="sdp-btn-secondary">
                      Web Applications
                    </Link>
                    <Link href="/what-we-create/saas-platforms" className="sdp-btn-secondary">
                      SaaS Platforms
                    </Link>
                  </>
                )}
                <button
                  type="button"
                  className="sdp-btn-primary"
                  onClick={(e) => handleOpenContact(e)}
                >
                  {category.ctaButtonLabel || 'Contact Us'}
                </button>
              </div>
            </div>
          </div>
        </section>
        {/* 3 RELEVANT BLOGS ABOVE CONTACT US FORM */}
        <RelatedBlogsSection slug={category.slug} contextLabel={category.title} />
      </main>

      {/* FULL-WIDTH ATMOSPHERIC GRADIENT FOOTER (REFERENCE DESIGN) */}
      <Footer onOpenContact={(buttonEl) => contactOverlayRef.current?.openFrom(buttonEl)} />

      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
