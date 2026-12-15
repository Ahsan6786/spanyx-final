import type { Metadata } from 'next';
import HomePageClient from '@/components/HomePageClient';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'SPANYX | Custom Software Development Company India',
  },
  description:
    'Custom software development company in India engineering web platforms, enterprise ERP, SaaS products, and AI agents. Start your project with SPANYX.',
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  openGraph: {
    title: 'SPANYX | Custom Software Development Company India',
    description:
      'Custom software development company in India engineering web platforms, enterprise ERP, SaaS products, and AI agents. Start your project with SPANYX.',
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/hero/long1.webp',
        width: 1200,
        height: 630,
        alt: 'SPANYX — Custom Software Development Company India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SPANYX | Custom Software Development Company India',
    description:
      'Custom software development company in India engineering web platforms, enterprise ERP, SaaS products, and AI agents. Start your project with SPANYX.',
    images: ['/images/hero/long1.webp'],
  },
};

export default function HomePage() {
  return (
    <>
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
