import type { Metadata } from 'next';
import { CountryLandingData } from '@/data/globalPresenceData';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from '@/lib/seo/schema';

export function buildCountryMetadata(country: CountryLandingData): Metadata {
  const canonicalUrl = `${SITE_CONFIG.domain}/${country.slug}`;
  return {
    title: {
      absolute: country.metaTitle,
    },
    description: country.metaDescription,
    keywords: [country.primaryKeyword, ...country.secondaryKeywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: country.metaTitle,
      description: country.metaDescription,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: 'website',
      images: [
        {
          url: '/images/hero/long1.webp',
          width: 1200,
          height: 630,
          alt: country.h1,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: country.metaTitle,
      description: country.metaDescription,
      images: ['/images/hero/long1.webp'],
    },
  };
}

export function buildCountryJsonLd(country: CountryLandingData) {
  const pageUrl = `${SITE_CONFIG.domain}/${country.slug}`;
  const organizationSchema = buildOrganizationSchema();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: country.countryName, url: `/${country.slug}` },
  ]);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}/#service`,
    name: country.primaryKeyword,
    description: country.metaDescription,
    url: pageUrl,
    serviceType: 'Custom Software Development & AI Engineering',
    provider: {
      '@id': `${SITE_CONFIG.domain}/#organization`,
    },
    areaServed: {
      '@type': 'Country',
      name: country.countryName,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: country.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return [organizationSchema, breadcrumbSchema, serviceSchema, faqSchema];
}
