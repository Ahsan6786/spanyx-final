import type { Metadata } from 'next';
import AiDevelopmentPageContent from '@/components/AiDevelopmentPageContent';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo/schema';

const PAGE_URL = `${SITE_CONFIG.domain}/what-we-create/ai-agents/ai-development`;

export const metadata: Metadata = {
  title: {
    absolute: 'AI Development Services | SPANYX',
  },
  description:
    'Custom AI software development, enterprise RAG copilots, autonomous agents, and production MLOps engineered by SPANYX for scalable business workflows.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'AI Development Services | SPANYX',
    description:
      'Custom AI software development, enterprise RAG copilots, autonomous agents, and production MLOps engineered by SPANYX for scalable business workflows.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/hero/long1.webp',
        width: 1200,
        height: 630,
        alt: 'AI Development Services | SPANYX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Development Services | SPANYX',
    description:
      'Custom AI software development, enterprise RAG copilots, autonomous agents, and production MLOps engineered by SPANYX for scalable business workflows.',
    images: ['/images/hero/long1.webp'],
  },
};

export default function AiDevelopmentPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'AI Agents', url: '/what-we-create/ai-agents' },
    { name: 'AI Development', url: '/what-we-create/ai-agents/ai-development' },
  ]);
  const serviceSchema = buildServiceSchema({
    name: 'AI Development Services',
    description:
      'Custom AI software development, enterprise RAG copilots, autonomous agents, and production MLOps engineered by SPANYX.',
    url: PAGE_URL,
    serviceType: 'AI Development Services',
  });
  return (
    <>
      <JsonLd schema={[breadcrumbSchema, serviceSchema]} />
      <AiDevelopmentPageContent />
    </>
  );
}
