'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SHOWCASE_CATEGORIES,
  ShowcaseCategoryDetail,
} from '@/data/whatWeCreateData';
import {
  clearShowcaseFallbackDescriptor,
  getPendingShowcaseCardRestore,
  isHistoryPopRestoring,
  recordShowcaseDeparture,
  updatePendingPopTargetY,
} from '@/components/navigation/ScrollRestorationManager';

gsap.registerPlugin(ScrollTrigger);
if (typeof window !== 'undefined' && typeof ScrollTrigger.clearScrollMemory === 'function') {
  ScrollTrigger.clearScrollMemory('manual');
}

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const TRANSPARENT_PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export type ShowcaseCategory = ShowcaseCategoryDetail;

interface StackedShowcaseProps {
  onOpenContact: (buttonEl: HTMLElement) => void;
  headingLine1?: string;
  headingLine2?: string;
  mobileHeading?: string;
}

const ShowcaseCards = React.memo(function ShowcaseCards({
  categories,
  cardsRef,
  dimOverlaysRef,
  activeIndex,
  unlockedMaxIndex,
  shouldStreamVideo,
  isSectionVisible,
}: {
  categories: ShowcaseCategoryDetail[];
  cardsRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
  dimOverlaysRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
  activeIndex: number;
  unlockedMaxIndex: number;
  shouldStreamVideo: boolean;
  isSectionVisible: boolean;
}) {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [videoReadyMap, setVideoReadyMap] = useState<Record<number, boolean>>({});
  const [preferMobileMedia, setPreferMobileMedia] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    setPreferMobileMedia(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPreferMobileMedia(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (vid.readyState >= 2) {
        setVideoReadyMap((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
      }
      const isNearActiveCard = idx <= activeIndex + 1 && idx >= activeIndex - 2;
      if (isSectionVisible && shouldStreamVideo && isNearActiveCard) {
        vid.play().catch(() => {});
      } else if (!vid.paused) {
        vid.pause();
      }
    });
  }, [isSectionVisible, shouldStreamVideo, activeIndex, unlockedMaxIndex, preferMobileMedia]);

  return (
    <div className="showcase-cards-container">
      {categories.map((cat, idx) => {
        const isUnlocked = idx <= unlockedMaxIndex;
        const desktopWebp = cat.image.replace(/\.(png|jpe?g)$/i, '.webp');
        const mobileWebp = cat.mobileImage || desktopWebp;
        const videoSrc =
          cat.video && shouldStreamVideo && isUnlocked
            ? preferMobileMedia && cat.mobileVideo
              ? cat.mobileVideo
              : cat.video
            : undefined;
        const isVideoReady = Boolean(videoReadyMap[idx] && videoSrc);
        const shouldAutoPlayCard =
          isSectionVisible && idx <= activeIndex + 1 && idx >= activeIndex - 2;

        return (
          <article
            key={cat.id}
            className="showcase-card"
            data-card-index={idx}
            style={{ zIndex: idx + 1 }}
            ref={(el) => {
              cardsRef.current[idx] = el as HTMLDivElement | null;
            }}
            aria-label={cat.title}
          >
            <div className="showcase-card-inner">
              <picture>
                {isUnlocked ? (
                  <>
                    <source
                      media="(max-width: 767px)"
                      srcSet={mobileWebp}
                      type="image/webp"
                    />
                    <source
                      media="(min-width: 768px)"
                      srcSet={desktopWebp}
                      type="image/webp"
                    />
                  </>
                ) : (
                  <source srcSet={TRANSPARENT_PIXEL} />
                )}
                <img
                  src={isUnlocked ? cat.image : TRANSPARENT_PIXEL}
                  alt={`${cat.title} — SpanyX project showcase`}
                  className="showcase-card-img"
                  width={1280}
                  height={960}
                  loading="lazy"
                  decoding="async"
                />
              </picture>

              {cat.video && videoSrc && (
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={videoSrc}
                  preload="metadata"
                  poster={cat.mobileImage || cat.image.replace(/\.(png|jpe?g)$/i, '.webp')}
                  autoPlay={shouldAutoPlayCard}
                  loop
                  muted
                  playsInline
                  onLoadedData={(e) => {
                    setVideoReadyMap((prev) =>
                      prev[idx] ? prev : { ...prev, [idx]: true }
                    );
                    if (shouldAutoPlayCard) {
                      e.currentTarget.play().catch(() => {});
                    }
                  }}
                  onPlaying={() =>
                    setVideoReadyMap((prev) =>
                      prev[idx] ? prev : { ...prev, [idx]: true }
                    )
                  }
                  onCanPlay={(e) => {
                    setVideoReadyMap((prev) =>
                      prev[idx] ? prev : { ...prev, [idx]: true }
                    );
                    if (shouldAutoPlayCard) {
                      e.currentTarget.play().catch(() => {});
                    }
                  }}
                  className="showcase-card-img showcase-card-video-layer"
                  style={{
                    objectFit: 'cover',
                    opacity: isVideoReady ? 1 : 0,
                  }}
                />
              )}

              <div
                className="showcase-card-dim"
                ref={(el) => {
                  dimOverlaysRef.current[idx] = el;
                }}
                aria-hidden="true"
              />
            </div>
          </article>
        );
      })}
    </div>
  );
});

export default function StackedShowcase({
  onOpenContact,
  headingLine1 = 'We',
  headingLine2 = 'create',
  mobileHeading = 'We create',
}: StackedShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const dimOverlaysRef = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [unlockedMaxIndex, setUnlockedMaxIndex] = useState(0);
  const [shouldStreamVideo, setShouldStreamVideo] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(false);

  // Preload 2 adjacent cards ahead whenever activeIndex advances
  useEffect(() => {
    setUnlockedMaxIndex((prev) =>
      Math.max(prev, Math.min(SHOWCASE_CATEGORIES.length - 1, activeIndex + 2))
    );
  }, [activeIndex]);

  // IntersectionObserver: defer video streaming and adjacent card prewarming until user approaches section
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;

    let hasScrolledOrApproached = false;

    const unlockApproachMedia = () => {
      if (hasScrolledOrApproached) return;
      hasScrolledOrApproached = true;
      setShouldStreamVideo(true);
      setUnlockedMaxIndex((prev) =>
        Math.max(prev, Math.min(SHOWCASE_CATEGORIES.length - 1, 4))
      );
    };

    const approachObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (window.scrollY > 24 || entry.intersectionRatio >= 0.25) {
              unlockApproachMedia();
            }
          }
        }
      },
      { rootMargin: '200px 0px', threshold: [0, 0.25] }
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsSectionVisible(entry.isIntersecting);
          if (entry.isIntersecting && (window.scrollY > 24 || entry.intersectionRatio >= 0.35)) {
            unlockApproachMedia();
          }
        }
      },
      { rootMargin: '40px 0px', threshold: [0, 0.35] }
    );

    const handleFirstScroll = () => {
      if (window.scrollY > 24) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight + 800) {
          unlockApproachMedia();
          window.removeEventListener('scroll', handleFirstScroll);
        }
      }
    };

    approachObserver.observe(section);
    visibilityObserver.observe(section);
    window.addEventListener('scroll', handleFirstScroll, { passive: true });

    return () => {
      approachObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener('scroll', handleFirstScroll);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const pinWrap = pinWrapRef.current;
    if (!section || !pinWrap) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const total = SHOWCASE_CATEGORIES.length;

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, idx) => {
        if (!card) return;
        gsap.set(card, {
          zIndex: idx + 1,
          yPercent: idx === 0 ? 0 : 112,
          y: 0,
          scale: 1,
          transformOrigin: 'center top',
        });
      });

      dimOverlaysRef.current.forEach((overlay) => {
        if (!overlay) return;
        gsap.set(overlay, { opacity: 0 });
      });

      const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: pinWrap,
          start: 'top top',
          end: () => `+=${window.innerHeight * (isMobile ? total * 0.25 : total * 0.62)}`,
          scrub: isMobile ? 0.14 : 0.24,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const rawStep = self.progress * (total - 0.65);
            setActiveIndex((prev) => {
              let next = prev;
              if (rawStep > prev + 0.58 && prev < total - 1) {
                next = Math.min(total - 1, Math.floor(rawStep + 0.42));
              } else if (rawStep < prev - 0.42 && prev > 0) {
                next = Math.max(0, Math.ceil(rawStep - 0.58));
              }
              return next !== prev ? next : prev;
            });
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger || null;

      for (let i = 1; i < total; i++) {
        const stepLabel = `card-${i}`;
        tl.addLabel(stepLabel, i - 1);

        const currentCard = cardsRef.current[i];
        if (currentCard) {
          tl.to(
            currentCard,
            {
              yPercent: 0,
              y: 0,
              scale: 1,
              duration: 1,
              ease: 'power2.inOut',
            },
            stepLabel
          );
        }

        for (let j = 0; j < i; j++) {
          const prevCard = cardsRef.current[j];
          const prevOverlay = dimOverlaysRef.current[j];
          const depth = i - j;

          const yOffset = (isMobile ? -8 : -19) * depth;
          const scaleVal = 1 - (isMobile ? 0.024 : 0.044) * depth;
          const dimVal = Math.min(0.58, depth * (isMobile ? 0.10 : 0.13));

          if (prevCard) {
            tl.to(
              prevCard,
              {
                y: yOffset,
                scale: scaleVal,
                duration: 1,
                ease: 'power2.inOut',
              },
              stepLabel
            );
          }

          if (prevOverlay) {
            tl.to(
              prevOverlay,
              {
                opacity: dimVal,
                duration: 1,
                ease: 'power2.inOut',
              },
              stepLabel
            );
          }
        }
      }

      tl.to({}, { duration: 0.35 });

      // If returning from a /what-we-create/[slug] detail page (via Browser Back or in-page ← button),
      // unlock and snap directly to that exact showcase card before paint (zero sweep through earlier cards).
      const pendingCard = getPendingShowcaseCardRestore();
      const st = tl.scrollTrigger;
      if (pendingCard && st) {
        ScrollTrigger.clearScrollMemory('manual');
        st.refresh();

        const bySlugIdx = SHOWCASE_CATEGORIES.findIndex(
          (c) => c.slug === pendingCard.slug
        );
        const restoredIdx =
          bySlugIdx >= 0
            ? bySlugIdx
            : Math.max(0, Math.min(total - 1, pendingCard.cardIndex));

        setActiveIndex(restoredIdx);
        setUnlockedMaxIndex((prev) =>
          Math.max(prev, Math.min(total - 1, Math.max(4, restoredIdx + 2)))
        );
        setShouldStreamVideo(true);

        const totalTimelineDuration = total - 1 + 0.35;
        const targetProgress =
          restoredIdx === 0 ? 0 : restoredIdx / totalTimelineDuration;
        const stStart = Number.isFinite(st.start) ? st.start : 0;
        const stEnd = Number.isFinite(st.end) && st.end > stStart ? st.end : stStart;
        const canonicalScrollY = Math.round(
          stStart + (stEnd - stStart) * targetProgress
        );

        let exactY = canonicalScrollY;
        if (
          pendingCard.mode === 'history' &&
          typeof pendingCard.scrollY === 'number' &&
          Number.isFinite(pendingCard.scrollY) &&
          stEnd > stStart &&
          pendingCard.scrollY >= stStart &&
          pendingCard.scrollY <= stEnd
        ) {
          const savedProgress =
            (pendingCard.scrollY - stStart) / (stEnd - stStart);
          const savedStep = savedProgress * totalTimelineDuration;
          if (Math.abs(savedStep - restoredIdx) <= 0.55) {
            exactY = Math.round(pendingCard.scrollY);
          }
        }

        if (Number.isFinite(exactY) && exactY >= 0) {
          updatePendingPopTargetY(exactY);
          window.scrollTo({ top: exactY, left: 0, behavior: 'instant' });
          st.update();
          st.getTween()?.progress(1);
          tl.progress(st.progress);
        }

        if (pendingCard.mode === 'fallback') {
          clearShowcaseFallbackDescriptor();
        }
      }
    }, section);

    // Check if URL landed with #what-we-create or #get-started (fresh forward navigation only, NOT on refresh or showcase card return)
    let timer: NodeJS.Timeout | null = null;
    if (typeof window !== 'undefined') {
      const navEntry = window.performance?.getEntriesByType(
        'navigation'
      )[0] as PerformanceNavigationTiming | undefined;
      const isReload =
        navEntry?.type === 'reload' ||
        // @ts-ignore fallback for legacy browsers
        window.performance?.navigation?.type === 1;

      if (!isReload && !isHistoryPopRestoring() && !getPendingShowcaseCardRestore()) {
        const hash = window.location.hash;
        if (hash === '#what-we-create' || hash === '#get-started') {
          timer = setTimeout(() => {
            if (!isHistoryPopRestoring() && !getPendingShowcaseCardRestore()) {
              section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 150);
        }
      }
    }

    return () => {
      ctx.revert();
      if (timer) clearTimeout(timer);
    };
  }, []);

  const scrollToCard = (targetIndex: number) => {
    setShouldStreamVideo(true);
    setUnlockedMaxIndex((prev) =>
      Math.max(prev, Math.min(SHOWCASE_CATEGORIES.length - 1, targetIndex + 2))
    );
    const st = scrollTriggerRef.current;
    if (!st) return;
    const total = SHOWCASE_CATEGORIES.length;
    const totalTimelineDuration = total - 1 + 0.35;
    const targetProgress =
      targetIndex === 0 ? 0 : targetIndex / totalTimelineDuration;
    const targetScroll = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  };

  const handleContactTrigger = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onOpenContact(e.currentTarget);
  };

  const activeCategory = SHOWCASE_CATEGORIES[activeIndex];

  return (
    <section
      className={['showcase-section', isSectionVisible && 'is-in-view']
        .filter(Boolean)
        .join(' ')}
      id="what-we-create"
      ref={sectionRef}
      aria-label="We Create — Selected Work"
    >
      <div id="get-started" style={{ position: 'absolute', top: 0, left: 0, width: '1px', height: '1px', pointerEvents: 'none' }} />
      <div className="showcase-pin-wrap" ref={pinWrapRef}>
        <div className="showcase-stage">
          {/* LEFT COLUMN: Clean Heading, Pure Glassmorphic Category Buttons & Action */}
          <div className="showcase-left">
            <div className="showcase-title-block">
              <h2 id="showcase-heading-desktop" className="showcase-heading">
                <span className="showcase-heading-line1">{headingLine1}</span>{' '}
                <span className="showcase-heading-line2">{headingLine2}</span>
              </h2>

              <nav
                className="showcase-cat-nav"
                aria-label="Showcase categories"
              >
                {SHOWCASE_CATEGORIES.map((cat, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      className={['showcase-cat-btn', isActive && 'is-active'].filter(Boolean).join(' ')}
                      onClick={() => scrollToCard(idx)}
                    >
                      <span className="showcase-cat-label">{cat.title}</span>
                    </button>
                  );
                })}
              </nav>

              <button
                type="button"
                className="showcase-all-link"
                id="showcaseStartProjectBtn"
                onClick={handleContactTrigger}
              >
                <span>Start a project</span>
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

          {/* CENTER COLUMN: Stacked Cards & Centered Project Caption */}
          <div className="showcase-center">
            <div className="showcase-mobile-header">
              <h2 id="showcase-heading-mobile" className="showcase-mobile-heading">{mobileHeading}</h2>
            </div>

            <div className="showcase-stack-viewport">
              <div
                className="showcase-ambient-layer showcase-ambient-layer-2"
                aria-hidden="true"
              />
              <div
                className="showcase-ambient-layer showcase-ambient-layer-1"
                aria-hidden="true"
              />

              <ShowcaseCards
                categories={SHOWCASE_CATEGORIES}
                cardsRef={cardsRef}
                dimOverlaysRef={dimOverlaysRef}
                activeIndex={activeIndex}
                unlockedMaxIndex={unlockedMaxIndex}
                shouldStreamVideo={shouldStreamVideo}
                isSectionVisible={isSectionVisible}
              />
            </div>

            <div className="showcase-caption-bar">
              <div className="showcase-caption-center">
                <h3 id="showcase-active-title" className="showcase-caption-title">
                  {activeCategory.title}
                </h3>
                <p className="showcase-caption-sub">
                  {activeCategory.subtitle}
                </p>
                <Link
                  href={`/what-we-create/${activeCategory.slug}`}
                  className="showcase-discover-mobile"
                  onClick={() =>
                    recordShowcaseDeparture(
                      activeCategory.slug,
                      activeIndex,
                      typeof window !== 'undefined' ? window.scrollY : 0
                    )
                  }
                >
                  <span>Discover More</span>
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
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Discover More Button */}
          <div className="showcase-right">
            <Link
              href={`/what-we-create/${activeCategory.slug}`}
              className="showcase-see-all-card showcase-discover-btn"
              aria-label={`Discover more about ${activeCategory.title}`}
              onClick={() =>
                recordShowcaseDeparture(
                  activeCategory.slug,
                  activeIndex,
                  typeof window !== 'undefined' ? window.scrollY : 0
                )
              }
            >
              <span className="showcase-see-all-label">Discover More</span>
              <span className="showcase-discover-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M4 12L12 4M12 4H5.5M12 4V10.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
