'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import type { ClientStory } from '@/lib/data/clientStories';
import AccessibleVideoPlayer from './AccessibleVideoPlayer';

interface StoryLightboxProps {
  story: ClientStory | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export default function StoryLightbox({
  story,
  onClose,
  onPrev,
  onNext,
}: StoryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!story) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = setTimeout(() => {
      const firstFocusable = dialogRef.current?.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowLeft' && onPrev) {
        e.preventDefault();
        onPrev();
        return;
      }
      if (e.key === 'ArrowRight' && onNext) {
        e.preventDefault();
        onNext();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [story, onClose, onPrev, onNext]);

  if (!story) return null;

  return (
    <div
      className="spx-lightbox-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="spx-lightbox-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="spx-lightbox-title"
      >
        <div className="spx-lightbox-head">
          <div>
            <h2 id="spx-lightbox-title" style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
              {story.permission ? story.company : 'SPANYX Client Story'}
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 14, color: '#4a5568' }}>
              {story.headlineResult}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {onPrev && (
              <button
                type="button"
                className="spx-lightbox-close"
                onClick={onPrev}
                aria-label="Previous story"
              >
                ←
              </button>
            )}
            {onNext && (
              <button
                type="button"
                className="spx-lightbox-close"
                onClick={onNext}
                aria-label="Next story"
              >
                →
              </button>
            )}
            <button
              type="button"
              className="spx-lightbox-close"
              onClick={onClose}
              aria-label="Close story dialog"
            >
              ×
            </button>
          </div>
        </div>

        {story.video && (
          <div style={{ aspectRatio: '16 / 9', marginBottom: 20 }}>
            <AccessibleVideoPlayer
              src={story.video.src}
              poster={story.video.poster}
              captions={story.video.captions}
              title={`${story.company} client story video`}
            />
          </div>
        )}

        {story.video?.transcript && story.video.transcript.length > 0 && (
          <details className="spx-transcript-details">
            <summary className="spx-transcript-summary">Video Transcript</summary>
            <div style={{ marginTop: 10, display: 'grid', gap: 8 }}>
              {story.video.transcript.map((line, i) => (
                <p key={i} style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: '#4a5568' }}>
                  <strong>{line.time}</strong> {line.speaker ? `${line.speaker}: ` : ''}
                  {line.text}
                </p>
              ))}
            </div>
          </details>
        )}

        {story.quote && (
          <blockquote style={{ margin: '16px 0', fontSize: 17, lineHeight: 1.6 }}>
            “{story.quote}”
          </blockquote>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
          <Link href={`/testimonials/${story.slug}`} className="spx-mosaic-hero-cta">
            Read full story →
          </Link>
        </div>
      </div>
    </div>
  );
}
