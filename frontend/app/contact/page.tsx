import React from 'react';
import type { Metadata } from 'next';
import ContactPageContent from '@/components/ContactPageContent';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';

const CONTACT_TITLE = 'Contact SPANYX | Software Consultation India';
const CONTACT_DESC =
  'Contact SPANYX in India for custom software, SaaS, ERP, and AI agent development. Email spanyx.ai@gmail.com or send your project brief today.';
const CONTACT_URL = `${SITE_CONFIG.domain}/contact`;

export const metadata: Metadata = {
  title: {
    absolute: CONTACT_TITLE,
  },
  description: CONTACT_DESC,
  alternates: {
    canonical: CONTACT_URL,
  },
  openGraph: {
    title: CONTACT_TITLE,
    description: CONTACT_DESC,
    url: CONTACT_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/hero/long1.webp',
        width: 1200,
        height: 630,
        alt: 'Contact SPANYX Engineering Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: CONTACT_TITLE,
    description: CONTACT_DESC,
    images: ['/images/hero/long1.webp'],
  },
};

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Contact', url: '/contact' },
  ]);

  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${CONTACT_URL}/#contactpage`,
    name: CONTACT_TITLE,
    description: CONTACT_DESC,
    url: CONTACT_URL,
    mainEntity: {
      '@id': `${SITE_CONFIG.domain}/#organization`,
    },
  };

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, contactPageSchema]} />
      <ContactPageContent />
    </>
  );
}
