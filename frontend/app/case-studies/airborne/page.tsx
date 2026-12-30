import type { Metadata } from 'next';
import AirborneCaseStudyContent from '@/components/AirborneCaseStudyContent';
import JsonLd from '@/components/seo/JsonLd';
import { AIRBORNE_FAQS } from '@/data/airborneCaseStudyData';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema, buildFaqSchema } from '@/lib/seo/schema';

const PAGE_TITLE = 'Airborne: Affordable OpenAI Skydive Alternative for Mac & Windows | SPANYX';
const PAGE_DESC =
  'Case study on Airborne: a lower-cost voice and prompt driven AI desktop agent for Mac and Windows, engineered for everyday tasks and code generation.';
const PAGE_URL = `${SITE_CONFIG.domain}/case-studies/airborne`;

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESC,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Airborne — Affordable OpenAI Skydive Alternative for Mac & Windows',
    description:
      'Voice and plain-language AI desktop agent for everyday workflows and code generation on Mac and Windows.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'article',
    images: [{ url: '/images/case-studies/airborne-mockup-1.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: ['/images/case-studies/airborne-mockup-1.jpg'],
  },
};

export default function AirborneCaseStudyPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Case Studies', url: '/case-studies/airborne' },
    { name: 'Airborne', url: '/case-studies/airborne' },
  ]);

  const techArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}/#webpage`,
    url: PAGE_URL,
    name: 'Airborne — Affordable OpenAI Skydive Alternative for Mac & Windows',
    description: PAGE_DESC,
    mainEntity: {
      '@type': 'TechArticle',
      headline:
        'Airborne: An Affordable OpenAI Skydive Alternative for Mac and Windows',
      datePublished: '2026-12-30',
      dateModified: '2026-12-30',
      author: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.domain,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.domain,
      },
    },
  };

  const faqSchema = buildFaqSchema(AIRBORNE_FAQS);

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, techArticleSchema, faqSchema]} />
      <AirborneCaseStudyContent />
    </>
  );
}
