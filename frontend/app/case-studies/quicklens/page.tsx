import type { Metadata } from 'next';
import QuickLensCaseStudyContent from '@/components/QuickLensCaseStudyContent';
import JsonLd from '@/components/seo/JsonLd';
import { QUICKLENS_FAQS } from '@/data/quicklensCaseStudyData';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema, buildFaqSchema } from '@/lib/seo/schema';

const PAGE_TITLE = 'QuickLens: AI Form Analysis for 120,000+ Student Forms at MIT-WPU | SPANYX';
const PAGE_DESC =
  'Case study on QuickLens at MIT-WPU: integrating 50,000 to 120,000 annual student forms into the university ERP with one-click AI analysis, class-wise segregation, and DPDP compliance.';
const PAGE_URL = `${SITE_CONFIG.domain}/case-studies/quicklens`;

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESC,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'QuickLens — AI Form Analysis at MIT-WPU | SPANYX',
    description:
      'From tens of thousands of student forms to clear insights in one click: ERP integration and AI analysis for MIT-WPU’s Life Transformation Centre.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'article',
    images: [
      {
        url: '/images/case-studies/quicklens-mockup-1.jpg',
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: ['/images/case-studies/quicklens-mockup-1.jpg'],
  },
};

export default function QuickLensCaseStudyPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Case Studies', url: '/case-studies/quicklens' },
    { name: 'QuickLens', url: '/case-studies/quicklens' },
  ]);

  const techArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}/#webpage`,
    url: PAGE_URL,
    name: 'QuickLens — AI Form Analysis at MIT-WPU',
    description: PAGE_DESC,
    mainEntity: {
      '@type': 'TechArticle',
      headline:
        'QuickLens: ERP-Integrated AI Form Analysis at MIT World Peace University',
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

  const faqSchema = buildFaqSchema(QUICKLENS_FAQS);

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, techArticleSchema, faqSchema]} />
      <QuickLensCaseStudyContent />
    </>
  );
}
