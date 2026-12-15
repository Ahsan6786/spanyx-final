'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactOverlay, { ContactOverlayHandle } from '@/components/ContactOverlay';
import MosaicTileMedia from './MosaicTileMedia';
import {
  getIndustryLabel,
  getPermittedStories,
  getServiceLabel,
  getVerifiedImpactStats,
  INDUSTRY_FILTER_OPTIONS,
  MOSAIC_TILES,
  SERVICE_FILTER_OPTIONS,
  type ClientStory,
  type MosaicTile,
} from '@/lib/data/clientStories';

const MosaicParallax = dynamic(() => import('./MosaicParallax'), { ssr: false });
const StoryLightbox = dynamic(() => import('./StoryLightbox'), { ssr: false });
const AccessibleVideoPlayer = dynamic(() => import('./AccessibleVideoPlayer'), {
  ssr: false,
});

export default function TestimonialsPageContent() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const [selectedService, setSelectedService] = useState<string>('all');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [lightboxSlug, setLightboxSlug] = useState<string | null>(null);

  const permittedStories = useMemo(() => getPermittedStories(), []);
  const verifiedStats = useMemo(() => getVerifiedImpactStats(), []);
  const featuredStory = useMemo(
    () => permittedStories.find((s) => s.featured) || permittedStories[0] || null,
    [permittedStories]
  );

  // Sync filter state from URL hash on load / hashchange
  useEffect(() => {
    const readHash = () => {
      if (typeof window === 'undefined') return;
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash || hash === 'stories-section') return;
      const params = new URLSearchParams(hash);
      const svc = params.get('service');
      const ind = params.get('industry');
      if (svc && SERVICE_FILTER_OPTIONS.some((o) => o.slug === svc)) {
        setSelectedService(svc);
      }
      if (ind && INDUSTRY_FILTER_OPTIONS.some((o) => o.slug === ind)) {
        setSelectedIndustry(ind);
      }
    };
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, []);

  const updateFilterHash = (service: string, industry: string) => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams();
    if (service !== 'all') params.set('service', service);
    if (industry !== 'all') params.set('industry', industry);
    const nextHash = params.toString();
    const nextUrl = nextHash
      ? `${window.location.pathname}#${nextHash}`
      : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  };

  const handleSelectService = (slug: string) => {
    setSelectedService(slug);
    updateFilterHash(slug, selectedIndustry);
  };

  const handleSelectIndustry = (slug: string) => {
    setSelectedIndustry(slug);
    updateFilterHash(selectedService, slug);
  };

  const filteredStories = useMemo(() => {
    return permittedStories.filter((story) => {
      const matchService =
        selectedService === 'all' || story.serviceSlug === selectedService;
      const matchIndustry =
        selectedIndustry === 'all' || story.industrySlug === selectedIndustry;
      return matchService && matchIndustry;
    });
  }, [permittedStories, selectedService, selectedIndustry]);

  const columns = useMemo(() => {
    const cols: MosaicTile[][] = [[], [], [], [], [], [], []];
    for (const tile of MOSAIC_TILES) {
      cols[tile.column].push(tile);
    }
    return cols;
  }, []);

  const mobileTiles = useMemo(
    () => MOSAIC_TILES.filter((t) => t.showOnMobile).slice(0, 8),
    []
  );

  const mobileCols = useMemo(() => {
    const left: MosaicTile[] = [];
    const right: MosaicTile[] = [];
    mobileTiles.forEach((t, idx) => {
      if (idx % 2 === 0) left.push(t);
      else right.push(t);
    });
    return [left, right];
  }, [mobileTiles]);

  const lightboxIndex = lightboxSlug
    ? permittedStories.findIndex((s) => s.slug === lightboxSlug)
    : -1;
  const activeLightboxStory: ClientStory | null =
    lightboxIndex >= 0 ? permittedStories[lightboxIndex] : null;

  const handleOpenContact = (buttonEl: HTMLElement) => {
    contactOverlayRef.current?.openFrom(buttonEl);
  };

  const handleScrollToStories = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('stories-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Header onOpenContact={handleOpenContact} showBackButton backHref="/" />

      <main id="main-content" className="spx-stories-page">
        {/* 1. HERO & 7-COLUMN SYMMETRIC BOWL MOSAIC */}
        <section
          className="spx-mosaic-hero"
          aria-labelledby="spx-stories-hero-title"
        >
          <div className="spx-mosaic-hero-header">
            <h1 id="spx-stories-hero-title" className="spx-mosaic-hero-title">
              Built together. Proven in production.
            </h1>
            <p className="spx-mosaic-hero-sub">
              See how teams launched software with SPANYX.
            </p>
            <a
              href="#stories-section"
              onClick={handleScrollToStories}
              className="spx-mosaic-hero-cta"
            >
              <span>Explore the Stories</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M8 3.5V12.5M8 12.5L4 8.5M8 12.5L12 8.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          {/* Desktop 7-Column Staggered Bowl Mosaic */}
          <div className="spx-mosaic-stage" id="spx-mosaic-stage">
            <ul className="spx-mosaic-grid" aria-label="SPANYX production showcase mosaic">
              {columns.map((colTiles, colIdx) => (
                <li
                  key={colIdx}
                  className="spx-mosaic-col"
                  data-col={colIdx}
                >
                  {colTiles.map((tile) => (
                    <MosaicTileMedia
                      key={tile.id}
                      tile={tile}
                      onOpenStoryLightbox={setLightboxSlug}
                    />
                  ))}
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile (<768px) 2-Column Staggered Mosaic (Max 8 Tiles, No Video Previews) */}
          <ul
            className="spx-mosaic-mobile-grid"
            aria-label="SPANYX production showcase"
          >
            {mobileCols.map((colTiles, colIdx) => (
              <li
                key={colIdx}
                className="spx-mosaic-mobile-col"
                data-mcol={colIdx}
              >
                {colTiles.map((tile) => (
                  <MosaicTileMedia
                    key={tile.id}
                    tile={tile}
                    isMobileVariant
                    onOpenStoryLightbox={setLightboxSlug}
                  />
                ))}
              </li>
            ))}
          </ul>

          <div className="spx-mosaic-fade" aria-hidden="true" />
          <MosaicParallax containerId="spx-mosaic-stage" />
        </section>

        {/* 2. STATS STRIP (Hidden when fewer than 2 verified stats exist) */}
        {verifiedStats.length >= 2 && (
          <section className="spx-stats-strip" aria-label="Verified client impact metrics">
            <div className="spx-stats-grid">
              {verifiedStats.map((stat, idx) => (
                <div key={idx} className="spx-stat-item">
                  <span className="spx-stat-value">{stat.value}</span>
                  <span className="spx-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 3. FEATURED STORY (Rendered only when permitted featured story exists) */}
        {featuredStory && (
          <section
            className="spx-featured-section"
            aria-labelledby="spx-featured-heading"
          >
            <h2
              id="spx-featured-heading"
              style={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#0053fc',
                marginBottom: 16,
              }}
            >
              Featured Client Story
            </h2>
            <div className="spx-featured-card">
              <div className="spx-featured-media">
                {featuredStory.video ? (
                  <AccessibleVideoPlayer
                    src={featuredStory.video.src}
                    poster={featuredStory.video.poster}
                    captions={featuredStory.video.captions}
                    title={`${featuredStory.company} video story`}
                    autoPlayMutedPreview
                  />
                ) : (
                  <Image
                    src={featuredStory.cover}
                    alt={`${featuredStory.company} — ${featuredStory.headlineResult}`}
                    fill
                    sizes="(max-width: 900px) 100vw, 52vw"
                    style={{ objectFit: 'cover' }}
                  />
                )}
              </div>

              <div>
                <p className="spx-featured-result">{featuredStory.headlineResult}</p>
                {featuredStory.quote && (
                  <blockquote className="spx-featured-quote">
                    “{featuredStory.quote}”
                  </blockquote>
                )}
                <p className="spx-featured-meta">
                  <strong>{featuredStory.client}</strong>
                  {featuredStory.role ? ` — ${featuredStory.role}, ` : ' — '}
                  {featuredStory.company}
                </p>
                {featuredStory.stack.length > 0 && (
                  <div className="spx-stack-row">
                    {featuredStory.stack.map((tech) => (
                      <span key={tech} className="spx-stack-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <Link
                  href={`/testimonials/${featuredStory.slug}`}
                  className="spx-mosaic-hero-cta"
                >
                  Read the story →
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* 4. ALL STORIES GRID + SERVICE & INDUSTRY FILTER CHIPS */}
        <section
          id="stories-section"
          className="spx-stories-section"
          aria-labelledby="spx-all-stories-heading"
        >
          <div className="spx-stories-head">
            <h2 id="spx-all-stories-heading" className="spx-stories-heading">
              Client Stories
            </h2>
            <p className="spx-stories-sub">
              Filter software launches by engineering capability or industry domain.
            </p>
          </div>

          <div className="spx-filters-wrap" role="region" aria-label="Story filters">
            <div className="spx-filter-group">
              <span className="spx-filter-label">Service</span>
              <button
                type="button"
                className={`spx-filter-chip ${selectedService === 'all' ? 'is-active' : ''}`}
                onClick={() => handleSelectService('all')}
                aria-pressed={selectedService === 'all'}
              >
                All Services
              </button>
              {SERVICE_FILTER_OPTIONS.map((svc) => (
                <button
                  key={svc.slug}
                  type="button"
                  className={`spx-filter-chip ${
                    selectedService === svc.slug ? 'is-active' : ''
                  }`}
                  onClick={() => handleSelectService(svc.slug)}
                  aria-pressed={selectedService === svc.slug}
                >
                  {svc.label}
                </button>
              ))}
            </div>

            <div className="spx-filter-group">
              <span className="spx-filter-label">Industry</span>
              <button
                type="button"
                className={`spx-filter-chip ${selectedIndustry === 'all' ? 'is-active' : ''}`}
                onClick={() => handleSelectIndustry('all')}
                aria-pressed={selectedIndustry === 'all'}
              >
                All Industries
              </button>
              {INDUSTRY_FILTER_OPTIONS.map((ind) => (
                <button
                  key={ind.slug}
                  type="button"
                  className={`spx-filter-chip ${
                    selectedIndustry === ind.slug ? 'is-active' : ''
                  }`}
                  onClick={() => handleSelectIndustry(ind.slug)}
                  aria-pressed={selectedIndustry === ind.slug}
                >
                  {ind.label}
                </button>
              ))}
            </div>
          </div>

          {permittedStories.length === 0 ? (
            <div className="spx-stories-empty">
              <h3 className="spx-stories-empty-title">Client stories are coming soon</h3>
              <p className="spx-stories-empty-desc">
                We only publish verified client stories with explicit permission and
                real production metrics. While new case studies are being prepared,
                explore our engineering capabilities or start a conversation with our team.
              </p>
              <div className="spx-stories-empty-actions">
                <Link href="/contact" className="spx-mosaic-hero-cta">
                  Start Your Project
                </Link>
                <Link
                  href="/services"
                  className="spx-filter-chip"
                  style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
                >
                  Explore Services
                </Link>
              </div>
            </div>
          ) : filteredStories.length === 0 ? (
            <div className="spx-stories-empty">
              <h3 className="spx-stories-empty-title">No matching client stories</h3>
              <p className="spx-stories-empty-desc">
                No published stories match the selected service and industry combination yet.
              </p>
              <div className="spx-stories-empty-actions">
                <button
                  type="button"
                  className="spx-mosaic-hero-cta"
                  onClick={() => {
                    setSelectedService('all');
                    setSelectedIndustry('all');
                    updateFilterHash('all', 'all');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="spx-stories-grid">
              {filteredStories.map((story) => (
                <Link
                  key={story.slug}
                  href={`/testimonials/${story.slug}`}
                  className="spx-story-card"
                >
                  <div className="spx-story-card-thumb">
                    <Image
                      src={story.video?.poster || story.cover}
                      alt={`${story.company} — ${story.headlineResult}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="spx-story-card-body">
                    <h3 className="spx-story-card-result">{story.headlineResult}</h3>
                    <p className="spx-story-card-meta">
                      {story.company} · {getServiceLabel(story.serviceSlug)}
                    </p>
                    <div className="spx-stack-row" style={{ marginBottom: 8 }}>
                      <span className="spx-stack-chip">
                        {getIndustryLabel(story.industrySlug)}
                      </span>
                      {story.stack.slice(0, 2).map((t) => (
                        <span key={t} className="spx-stack-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="spx-story-card-link">Read story →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* 5. CLOSING BRAND-BLUE CTA PANEL */}
        <section className="spx-closing-cta-wrap" aria-label="Start a project with SPANYX">
          <div className="spx-closing-cta">
            <div>
              <h2 className="spx-closing-cta-title">Have a project in mind?</h2>
              <p className="spx-closing-cta-sub">
                Talk directly with SPANYX engineers or explore technical options in XSearch.
              </p>
            </div>
            <div className="spx-closing-cta-actions">
              <Link href="/contact" className="spx-btn-white">
                Contact Us
              </Link>
              <Link href="/xsearch" className="spx-btn-outline-white">
                Ask XSearch
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenContact={handleOpenContact} />
      <ContactOverlay ref={contactOverlayRef} />

      <StoryLightbox
        story={activeLightboxStory}
        onClose={() => setLightboxSlug(null)}
        onPrev={
          permittedStories.length > 1 && lightboxIndex >= 0
            ? () => {
                const prevIdx =
                  (lightboxIndex - 1 + permittedStories.length) %
                  permittedStories.length;
                setLightboxSlug(permittedStories[prevIdx].slug);
              }
            : undefined
        }
        onNext={
          permittedStories.length > 1 && lightboxIndex >= 0
            ? () => {
                const nextIdx = (lightboxIndex + 1) % permittedStories.length;
                setLightboxSlug(permittedStories[nextIdx].slug);
              }
            : undefined
        }
      />
    </>
  );
}
