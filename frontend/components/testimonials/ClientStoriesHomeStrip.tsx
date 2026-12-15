'use client';

import React from 'react';
import Link from 'next/link';
import { getPermittedStories } from '@/lib/data/clientStories';

export default function ClientStoriesHomeStrip() {
  const permittedCount = getPermittedStories().length;

  return (
    <section
      aria-labelledby="spx-home-stories-title"
      style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '40px 24px 56px',
      }}
    >
      <div
        style={{
          borderRadius: 28,
          background: '#faf9f6',
          border: '1px solid rgba(20, 33, 61, 0.08)',
          padding: 'clamp(28px, 4vw, 48px)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <div style={{ maxWidth: 620 }}>
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#0053fc',
              margin: '0 0 8px',
            }}
          >
            Client Stories
          </p>
          <h2
            id="spx-home-stories-title"
            style={{
              fontSize: 'clamp(24px, 3vw, 36px)',
              fontWeight: 800,
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
              color: '#14213d',
              margin: '0 0 10px',
            }}
          >
            Built together. Proven in production.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.55,
              color: '#4a5568',
              margin: 0,
            }}
          >
            {permittedCount > 0
              ? 'Explore real software launches, production metrics, and engineering stories from teams working with SPANYX.'
              : 'Explore our production showcase mosaic and see how SPANYX engineers custom web platforms, SaaS, ERP, and AI systems.'}
          </p>
        </div>

        <Link
          href="/testimonials"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            minHeight: 48,
            padding: '13px 26px',
            borderRadius: 9999,
            background: '#0053fc',
            color: '#ffffff',
            fontSize: 15,
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          <span>Explore Client Stories</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
