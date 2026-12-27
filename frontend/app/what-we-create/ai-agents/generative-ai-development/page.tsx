import type { Metadata } from 'next';
import GenerativeAiDevelopmentPageContent from '@/components/GenerativeAiDevelopmentPageContent';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo/schema';

const PAGE_URL = `${SITE_CONFIG.domain}/what-we-create/ai-agents/generative-ai-development`;

export const metadata: Metadata = {
  title: {
    absolute: 'Generative AI Development Services | SPANYX',
  },
  description:
    'Production generative AI systems, enterprise RAG pipelines, custom LLM fine-tuning, and document automation engineered by SPANYX.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Generative AI Development Services | SPANYX',
    description:
      'Production generative AI systems, enterprise RAG pipelines, custom LLM fine-tuning, and document automation engineered by SPANYX.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [{ url: '/images/hero/long1.webp', width: 1200, height: 630, alt: 'Generative AI Development Services — SPANYX' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Generative AI Development Services | SPANYX',
    description:
      'Production generative AI systems, enterprise RAG pipelines, custom LLM fine-tuning, and document automation engineered by SPANYX.',
    images: ['/images/hero/long1.webp'],
  },
};

export default function GenerativeAiDevelopmentPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'AI Agents', url: '/what-we-create/ai-agents' },
    { name: 'Generative AI Development', url: '/what-we-create/ai-agents/generative-ai-development' },
  ]);
  const serviceSchema = buildServiceSchema({
    name: 'Generative AI Development Services',
    description:
      'Production generative AI systems, enterprise RAG pipelines, custom LLM fine-tuning, and document automation.',
    url: PAGE_URL,
    serviceType: 'Generative AI Development',
  });
  return (
    <>
      <JsonLd schema={[breadcrumbSchema, serviceSchema]} />
      <GenerativeAiDevelopmentPageContent />
    </>
  );
}
