import type { Metadata } from 'next';
import MitraAiCaseStudyContent from '@/components/MitraAiCaseStudyContent';
import JsonLd from '@/components/seo/JsonLd';
import { MITRA_FAQS } from '@/data/caseStudiesData';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema, buildFaqSchema } from '@/lib/seo/schema';

const PAGE_TITLE = 'MitraAI: Multimodal AI Mental Wellness System | SPANYX';
const PAGE_DESC =
  'Explore MitraAI, a SPANYX AI innovation: face, voice, text and gesture intelligence with persistent emotional memory, predictive analytics, and a published Indian patent application.';
const PAGE_URL = `${SITE_CONFIG.domain}/case-studies/mitra-ai`;

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESC,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'MitraAI — Multimodal AI Mental Wellness Intelligence',
    description:
      'Facial, voice, text, and gesture intelligence with persistent emotional memory and adaptive AI interaction.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'article',
    images: [{ url: '/images/hero/long1.webp', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: ['/images/hero/long1.webp'],
  },
};

export default function MitraAiCaseStudyPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
    { name: 'Case Studies', url: '/case-studies' },
    { name: 'MitraAI', url: '/case-studies/mitra-ai' },
  ]);

  const techArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}/#webpage`,
    url: PAGE_URL,
    name: 'MitraAI — Multimodal AI Mental Wellness Intelligence System',
    description: PAGE_DESC,
    mainEntity: {
      '@type': 'TechArticle',
      headline:
        'Multimodal AI Mental Wellness Intelligence with Real-Time Emotion Recognition',
      datePublished: '2026-10-30',
      dateModified: '2026-12-27',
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

  const faqSchema = buildFaqSchema(MITRA_FAQS);

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, techArticleSchema, faqSchema]} />
      <MitraAiCaseStudyContent />
    </>
  );
}
