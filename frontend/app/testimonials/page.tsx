import type { Metadata } from 'next';
import './testimonials.css';
import TestimonialsPageContent from '@/components/testimonials/TestimonialsPageContent';
import JsonLd from '@/components/seo/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';

const PAGE_TITLE = 'Client Stories: Software Built With SPANYX';
const PAGE_DESCRIPTION =
  'Explore verified client stories, project showcases, and software launches engineered by SPANYX across India. Start your project today.';

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/testimonials`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_CONFIG.domain}/testimonials`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/hero/long1.webp',
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/images/hero/long1.webp'],
  },
};

export default function TestimonialsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Client Stories', url: '/testimonials' },
  ]);

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <TestimonialsPageContent />
    </>
  );
}
