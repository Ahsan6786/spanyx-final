import type { Metadata } from 'next';
import HomePageClient from '@/components/HomePageClient';
import JsonLd from '@/components/seo/JsonLd';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildHomeWebPageSchema,
} from '@/lib/seo/schema';
import { HOME_FAQS } from '@/data/homeAeoData';
import { HREFLANG_ALTERNATES, SITE_CONFIG } from '@/lib/seo/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'Custom Software Development Company | SPANYX',
  },
  description:
    'SPANYX builds custom software, AI agents, ERP and SaaS platforms for businesses worldwide, engineered from Pune, India with direct engineer access.',
  alternates: {
    canonical: SITE_CONFIG.domain,
    languages: HREFLANG_ALTERNATES,
  },
  openGraph: {
    title: 'Custom Software Development Company | SPANYX',
    description:
      'SPANYX builds custom software, AI agents, ERP and SaaS platforms for businesses worldwide, engineered from Pune, India with direct engineer access.',
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/hero/long1.webp',
        width: 1200,
        height: 630,
        alt: 'SPANYX — Custom Software Development Company',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Software Development Company | SPANYX',
    description:
      'SPANYX builds custom software, AI agents, ERP and SaaS platforms for businesses worldwide, engineered from Pune, India with direct engineer access.',
    images: ['/images/hero/long1.webp'],
  },
};

export default function HomePage() {
  const breadcrumbSchema = buildBreadcrumbSchema([{ name: 'Home', url: '/' }]);
  const webPageSchema = buildHomeWebPageSchema();
  const faqSchema = buildFaqSchema(HOME_FAQS);

  return (
    <>
      <JsonLd schema={[webPageSchema, breadcrumbSchema, faqSchema]} />
      <link
        rel="preload"
        as="image"
        href="/images/hero/back-square-mob.webp"
        type="image/webp"
        media="(max-width: 767px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/images/hero/long1.webp"
        type="image/webp"
        media="(min-width: 768px)"
        fetchPriority="high"
      />
      <HomePageClient />
    </>
  );
}
