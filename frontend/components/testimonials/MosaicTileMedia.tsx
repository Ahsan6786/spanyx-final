'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { MosaicTile } from '@/lib/data/clientStories';

const BLUR_DATA_URL =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTciIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE3IiBoZWlnaHQ9IjIwIiBmaWxsPSIjZWFlOGUyIi8+PC9zdmc+';

interface MosaicTileMediaProps {
  tile: MosaicTile;
  isMobileVariant?: boolean;
  onOpenStoryLightbox?: (storySlug: string) => void;
}

export default function MosaicTileMedia({
  tile,
  isMobileVariant = false,
  onOpenStoryLightbox,
}: MosaicTileMediaProps) {
  const tileRef = useRef<HTMLDivElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    if (isMobileVariant || tile.type !== 'video' || !tile.videoSrc) return;
    if (typeof window === 'undefined') return;

    const isSmallScreen = window.matchMedia('(max-width: 767px)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
        ?.saveData
    );
    if (isSmallScreen || reducedMotion || saveData) return;

    const el = tileRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [isMobileVariant, tile.type, tile.videoSrc]);

  const imgSrc = isMobileVariant && tile.mobileImage
    ? tile.mobileImage
    : tile.image || tile.poster;

  const isDarkTint =
    tile.tint === '#0053fc' || tile.tint === '#0a2259';

  const innerContent = (
    <div ref={tileRef} style={{ position: 'relative', width: '100%', height: '100%' }}>
      {tile.type === 'brand' && (
        <div
          className="spx-mosaic-brand-tile"
          style={{ background: tile.tint || '#eaf2ff' }}
        >
          <Image
            src="/logos/small-logo.webp"
            alt=""
            width={48}
            height={44}
            className="spx-mosaic-brand-mark"
            style={{
              height: 'auto',
              ...(isDarkTint ? { filter: 'brightness(0) invert(1)' } : {}),
            }}
            priority={Boolean(tile.priority)}
          />
        </div>
      )}

      {tile.type === 'cta' && (
        <div
          className="spx-mosaic-cta-tile"
          style={{ background: tile.tint || '#eaf2ff' }}
        >
          <Image
            src="/logos/small-logo.webp"
            alt=""
            width={36}
            height={33}
            style={{ height: 'auto' }}
          />
          <div>
            <p className="spx-mosaic-cta-title">{tile.label || 'Your story could be here'}</p>
            <span className="spx-mosaic-cta-link">{tile.resultLabel || 'Start a project →'}</span>
          </div>
        </div>
      )}

      {(tile.type === 'photo' ||
        tile.type === 'screenshot' ||
        tile.type === 'logo' ||
        tile.type === 'video') &&
        imgSrc && (
          <>
            <Image
              src={imgSrc}
              alt={tile.alt}
              fill
              sizes="(max-width: 767px) 46vw, 17vw"
              className="spx-mosaic-tile-img"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              priority={Boolean(tile.priority)}
            />
            {tile.type === 'video' && shouldLoadVideo && tile.videoSrc && (
              <video
                className="spx-mosaic-tile-video"
                src={tile.videoSrc}
                poster={tile.poster}
                muted
                loop
                autoPlay
                playsInline
                preload="none"
                aria-hidden="true"
              />
            )}
            {tile.type === 'video' && (
              <span className="spx-mosaic-play-badge" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <path d="M3 2.2L10 6L3 9.8V2.2Z" />
                </svg>
              </span>
            )}
          </>
        )}

      {tile.type !== 'brand' && tile.type !== 'cta' && tile.label && (
        <div className="spx-mosaic-chip" aria-hidden="true">
          <span className="spx-mosaic-chip-name">{tile.label}</span>
          {tile.resultLabel && (
            <span className="spx-mosaic-chip-result">{tile.resultLabel}</span>
          )}
        </div>
      )}
    </div>
  );

  // Decorative brand tiles are not focusable
  if (tile.type === 'brand' && !tile.href && !tile.storySlug) {
    return (
      <div className="spx-mosaic-tile" aria-hidden="true">
        {innerContent}
      </div>
    );
  }

  if (tile.storySlug && tile.type === 'video' && onOpenStoryLightbox) {
    return (
      <button
        type="button"
        className="spx-mosaic-tile"
        onClick={() => onOpenStoryLightbox(tile.storySlug!)}
        aria-label={`${tile.label || tile.alt}${tile.resultLabel ? ` — ${tile.resultLabel}` : ''}`}
      >
        {innerContent}
      </button>
    );
  }

  const targetHref = tile.storySlug
    ? `/testimonials/${tile.storySlug}`
    : tile.href || '/contact';

  return (
    <Link
      href={targetHref}
      className="spx-mosaic-tile"
      aria-label={`${tile.label || tile.alt}${tile.resultLabel ? ` — ${tile.resultLabel}` : ''}`}
    >
      {innerContent}
    </Link>
  );
}
