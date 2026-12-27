import type { Metadata } from 'next';
import { CountryLandingData } from '@/data/globalPresenceData';
import { HREFLANG_ALTERNATES, SITE_CONFIG } from '@/lib/seo/siteConfig';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from '@/lib/seo/schema';

const COUNTRY_OG_LOCALES: Record<string, string> = {
  newyork: 'en_US',
  london: 'en_GB',
  dubai: 'en_AE',
  riyadh: 'en_SA',
  toronto: 'en_CA',
  sydney: 'en_AU',
  berlin: 'en_DE',
  india: 'en_IN',
};

export function buildCountryMetadata(country: CountryLandingData): Metadata {
  const canonicalUrl = `${SITE_CONFIG.domain}/${country.slug}`;
  const ogLocale = COUNTRY_OG_LOCALES[country.slug] || SITE_CONFIG.locale;
  return {
    title: {
      absolute: country.metaTitle,
    },
    description: country.metaDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: HREFLANG_ALTERNATES,
    },
    openGraph: {
      title: country.metaTitle,
      description: country.metaDescription,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: ogLocale,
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
