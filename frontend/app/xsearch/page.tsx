import React, { Suspense } from 'react';
import type { Metadata, Viewport } from 'next';
import XSearchExperience from '@/components/XSearchExperience';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: '#ffffff',
};
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';
import './xsearch.css';

export const metadata: Metadata = {
  title: {
    absolute: 'XSearch: AI Software Project Discovery | SPANYX',
  },
  description:
    'Discover SPANYX AI agents, SaaS, ERP, and industry solutions via XSearch — interactive AI software project discovery for India. Ask now.',
  alternates: {
    canonical: `${SITE_CONFIG.domain}/xsearch`,
  },
  openGraph: {
    title: 'XSearch: AI Software Project Discovery | SPANYX',
    description:
      'Discover SPANYX AI agents, SaaS, ERP, and industry solutions via XSearch — interactive AI software project discovery for India. Ask now.',
    url: `${SITE_CONFIG.domain}/xsearch`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/hero/long1.webp',
        width: 1200,
        height: 630,
        alt: 'XSearch – Intelligence by SPANYX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'XSearch – Intelligence by SPANYX',
    description:
      'Conversational AI discovery for SPANYX custom software, SaaS, ERP, FinTech, and AI agent engineering.',
    images: ['/images/hero/long1.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function XSearchPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'XSearch', url: '/xsearch' },
  ]);

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${SITE_CONFIG.domain}/xsearch/#webapp`,
    name: 'XSearch – Intelligence by SPANYX',
    url: `${SITE_CONFIG.domain}/xsearch`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    description:
      'AI-powered conversational discovery assistant for exploring SPANYX software engineering services, architectures, and project enquiries.',
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
    },
  };

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, webAppSchema]} />
      <Suspense
        fallback={
          <div className="xs-page">
            <main id="main-content" className="xs-main">
              <section className="xs-welcome" aria-labelledby="xs-heading-fallback">
                <div className="xs-welcome-inner">
                  <div className="xs-welcome-center">
                    <p className="xs-welcome-caption">
                      Hey there! &middot; XSearch by SPANYX
                    </p>
                    <h1 id="xs-heading-fallback" className="xs-welcome-heading">
                      AI Solution &amp; Software Project Discovery
                    </h1>
                  </div>
                </div>
              </section>
            </main>
          </div>
        }
      >
        <XSearchExperience />
      </Suspense>
    </>
  );
}
