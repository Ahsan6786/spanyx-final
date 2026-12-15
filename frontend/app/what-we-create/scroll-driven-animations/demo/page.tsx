import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';

const DEMO_TITLE = 'Scroll-Driven Storefront Demo | SPANYX';
const DEMO_DESCRIPTION =
  'Interactive WebGL2 and GSAP ScrollTrigger demo engineered by SPANYX in India to showcase high-frame-rate scroll-driven web animations.';
const DEMO_URL = `${SITE_CONFIG.domain}/what-we-create/scroll-driven-animations/demo`;

export const metadata: Metadata = {
  title: {
    absolute: DEMO_TITLE,
  },
  description: DEMO_DESCRIPTION,
  alternates: {
    canonical: DEMO_URL,
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: DEMO_TITLE,
    description: DEMO_DESCRIPTION,
    url: DEMO_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/hero/long1.webp',
        width: 1200,
        height: 630,
        alt: 'SPANYX Scroll-Driven Interactive Demo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEMO_TITLE,
    description: DEMO_DESCRIPTION,
    images: ['/images/hero/long1.webp'],
  },
};

export default function ScrollDrivenDemoPage() {
  return (
    <main id="main-content" style={{ background: '#08080A', color: '#ffffff' }}>
      <div
        style={{
          position: 'relative',
          width: '100vw',
          height: '100dvh',
          overflow: 'hidden',
          background: '#08080A',
        }}
      >
        <Link
          href="/what-we-create/scroll-driven-animations"
          aria-label="Back to Scroll-Driven Animations"
          title="Back to Scroll-Driven Animations"
          style={{
            position: 'fixed',
            top: 'max(16px, env(safe-area-inset-top, 16px))',
            left: 'max(16px, env(safe-area-inset-left, 16px))',
            zIndex: 99999,
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: '#ffffff',
            color: '#060e24',
            border: '1px solid rgba(6, 14, 36, 0.14)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            textDecoration: 'none',
            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.35)',
          }}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 3.5L5.5 8L10 12.5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        <iframe
          src="/demo/spanyx-supply/index.html"
          title="SPANYX Supply — Interactive Scroll-Driven Demo"
          style={{
            width: '100%',
            height: '100%',
            border: 0,
            display: 'block',
            background: '#08080A',
          }}
          allow="fullscreen"
        />
      </div>

      <section
        aria-labelledby="demo-overview-heading"
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '48px 24px 64px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          fontFamily: 'var(--font)',
        }}
      >
        <h1
          id="demo-overview-heading"
          style={{
            fontSize: 'clamp(22px, 3vw, 32px)',
            fontWeight: 700,
            margin: '0 0 14px',
            letterSpacing: '-0.02em',
          }}
        >
          SPANYX Supply: Scroll-Driven WebGL2 &amp; GSAP Interactive Demo
        </h1>
        <p
          style={{
            fontSize: '15.5px',
            lineHeight: 1.68,
            color: 'rgba(255, 255, 255, 0.8)',
            margin: '0 0 18px',
          }}
        >
          This interactive demo showcases how SPANYX engineers custom scroll-driven
          animations for brands, SaaS launches, and digital storefronts in India.
          Built with WebGL2 signed-distance shaders, GSAP ScrollTrigger choreography,
          and smooth Lenis wheel physics, every scroll step drives real-time 3D
          perspective transforms, optical aperture transitions, and responsive
          product inspection drawers without sacrificing frame rate.
        </p>
        <Link
          href="/what-we-create/scroll-driven-animations"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            borderRadius: '9999px',
            background: '#ffffff',
            color: '#060e24',
            fontSize: '14px',
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Explore Scroll-Driven Animation Services &rarr;
        </Link>
      </section>
    </main>
  );
}
