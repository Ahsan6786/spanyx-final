import React, { Suspense } from 'react';
import type { Metadata, Viewport } from 'next';
import XSearchExperience from '@/components/XSearchExperience';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: '#ffffff',
};
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';
import './xsearch.css';

export const metadata: Metadata = {
  title: 'XSearch – Intelligence by SPANYX | AI Solution & Project Discovery',
  description:
    'Explore SPANYX engineering capabilities, AI agents, SaaS platforms, ERP systems, industry solutions, and client work through XSearch — conversational AI discovery by SPANYX.',
  alternates: {
    canonical: `${SITE_CONFIG.domain}/xsearch`,
  },
  openGraph: {
    title: 'XSearch – Intelligence by SPANYX',
    description:
      'Discover SPANYX services, technical architecture, and client work or scope your custom software project with XSearch.',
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
      <Suspense fallback={<div className="xs-page" />}>
        <XSearchExperience />
      </Suspense>
    </>
  );
}
