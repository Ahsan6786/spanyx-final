'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactOverlay, { ContactOverlayHandle } from '@/components/ContactOverlay';
import {
  getIndustryLabel,
  getServiceLabel,
  type ClientStory,
} from '@/lib/data/clientStories';

const AccessibleVideoPlayer = dynamic(() => import('./AccessibleVideoPlayer'), {
  ssr: false,
});

interface StoryDetailContentProps {
  story: ClientStory;
  relatedStories: ClientStory[];
}

export default function StoryDetailContent({
  story,
  relatedStories,
}: StoryDetailContentProps) {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);

  const handleOpenContact = (buttonEl: HTMLElement) => {
    contactOverlayRef.current?.openFrom(buttonEl);
  };

  return (
    <>
      <Header
        onOpenContact={handleOpenContact}
        showBackButton
        backHref="/testimonials"
      />

      <main id="main-content" className="spx-stories-page">
        <article className="spx-story-detail">
          <nav className="spx-story-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/testimonials">Client Stories</Link>
            <span aria-hidden="true">/</span>
            <span>{story.permission ? story.company : 'Case Study'}</span>
          </nav>

          {story.permission && story.logo && (
            <div style={{ marginBottom: 16 }}>
              <Image
                src={story.logo}
                alt={`${story.company} logo`}
                width={120}
                height={36}
                style={{ objectFit: 'contain', width: 'auto', height: 32 }}
              />
            </div>
          )}

          <h1 className="spx-story-hero-title">{story.headlineResult}</h1>

          {story.permission && (
            <p style={{ fontSize: 16, color: '#4a5568', marginBottom: 16 }}>
              <strong>{story.client}</strong>
              {story.role ? ` — ${story.role}, ` : ' — '}
              {story.company}
            </p>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
            <Link
              href={`/what-we-create/${story.serviceSlug}`}
              className="spx-stack-chip"
              style={{ textDecoration: 'none' }}
            >
              Service: {getServiceLabel(story.serviceSlug)}
            </Link>
            <Link
              href={`/industries/${story.industrySlug}`}
              className="spx-stack-chip"
              style={{ textDecoration: 'none' }}
            >
              Industry: {getIndustryLabel(story.industrySlug)}
            </Link>
          </div>

          <div className="spx-story-cover">
            {story.video ? (
              <AccessibleVideoPlayer
                src={story.video.src}
                poster={story.video.poster}
                captions={story.video.captions}
                title={`${story.company} story video`}
              />
            ) : (
              <Image
                src={story.cover}
                alt={`${story.company} — ${story.headlineResult}`}
                fill
                sizes="(max-width: 1040px) 100vw, 1040px"
                style={{ objectFit: 'cover' }}
                priority
              />
            )}
          </div>

          {story.video?.transcript && story.video.transcript.length > 0 && (
            <details className="spx-transcript-details">
              <summary className="spx-transcript-summary">Video Transcript</summary>
              <div style={{ marginTop: 10, display: 'grid', gap: 8 }}>
                {story.video.transcript.map((line, i) => (
                  <p
                    key={i}
                    style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: '#4a5568' }}
                  >
                    <strong>{line.time}</strong> {line.speaker ? `${line.speaker}: ` : ''}
                    {line.text}
                  </p>
                ))}
              </div>
            </details>
          )}

          {story.stats.length > 0 && (
            <div className="spx-stats-grid" style={{ margin: '32px 0' }}>
              {story.stats.map((stat, i) => (
                <div key={i} className="spx-stat-item">
                  <span className="spx-stat-value">{stat.value}</span>
                  <span className="spx-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="spx-story-sections">
            <section className="spx-story-block">
              <h2>The challenge</h2>
              <p>{story.challenge}</p>
            </section>

            <section className="spx-story-block">
              <h2>What we built</h2>
              <p>{story.solution}</p>
            </section>

            <section className="spx-story-block">
              <h2>The result</h2>
              <p>{story.result}</p>
            </section>
          </div>

          {story.quote && (
            <blockquote
              style={{
                margin: '32px 0',
                padding: '24px 28px',
                borderRadius: 24,
                background: '#faf9f6',
                fontSize: 19,
                lineHeight: 1.6,
                color: '#14213d',
              }}
            >
              “{story.quote}”
              {story.permission && (
                <footer style={{ marginTop: 12, fontSize: 14, color: '#4a5568' }}>
                  — {story.client}
                  {story.role ? `, ${story.role}` : ''}, {story.company}
                </footer>
              )}
            </blockquote>
          )}

          {story.stack.length > 0 && (
            <div style={{ marginBottom: 40 }}>
              <h2
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  marginBottom: 12,
                  color: '#14213d',
                }}
              >
                Technology Stack
              </h2>
              <div className="spx-stack-row">
                {story.stack.map((tech) => (
                  <span key={tech} className="spx-stack-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {relatedStories.length > 0 && (
            <section aria-labelledby="spx-related-heading" style={{ marginTop: 56 }}>
              <h2
                id="spx-related-heading"
                style={{ fontSize: 24, fontWeight: 800, marginBottom: 20 }}
              >
                Related Client Stories
              </h2>
              <div className="spx-stories-grid">
                {relatedStories.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/testimonials/${rel.slug}`}
                    className="spx-story-card"
                  >
                    <div className="spx-story-card-thumb">
                      <Image
                        src={rel.video?.poster || rel.cover}
                        alt={`${rel.company} — ${rel.headlineResult}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <div className="spx-story-card-body">
                      <h3 className="spx-story-card-result">{rel.headlineResult}</h3>
                      <p className="spx-story-card-meta">{rel.company}</p>
                      <span className="spx-story-card-link">Read story →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        <section className="spx-closing-cta-wrap" aria-label="Start a project">
          <div className="spx-closing-cta">
            <div>
              <h2 className="spx-closing-cta-title">Have a project in mind?</h2>
              <p className="spx-closing-cta-sub">
                Discuss your requirements directly with SPANYX engineers.
              </p>
            </div>
            <div className="spx-closing-cta-actions">
              <Link href="/contact" className="spx-btn-white">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenContact={handleOpenContact} />
      <ContactOverlay ref={contactOverlayRef} />
    </>
  );
}
