import type { Metadata } from 'next';
import SpanyxAiPageContent from '@/components/SpanyxAiPageContent';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildServiceSchema,
} from '@/lib/seo/schema';

const PAGE_URL = `${SITE_CONFIG.domain}/spanyx-ai`;

export const metadata: Metadata = {
  title: {
    absolute: 'Enterprise AI Development Company | SPANYX AI',
  },
  description:
    'SPANYX AI builds custom AI agents, RAG assistants and LLM integrations that work reliably with your ERP, CRM and internal data.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Enterprise AI Development Company | SPANYX AI',
    description:
      'SPANYX AI builds custom AI agents, RAG assistants and LLM integrations that work reliably with your ERP, CRM and internal data.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/spanyx-ai/spanyx-ai-hero.webp',
        width: 1200,
        height: 630,
        alt: 'SPANYX AI — Enterprise AI Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enterprise AI Development Company | SPANYX AI',
    description:
      'SPANYX AI builds custom AI agents, RAG assistants and LLM integrations that work reliably with your ERP, CRM and internal data.',
    images: ['/images/spanyx-ai/spanyx-ai-hero.webp'],
  },
};

export default function SpanyxAiPage() {
  const organizationSchema = buildOrganizationSchema();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'SpanyXAi', url: '/spanyx-ai' },
  ]);
  const serviceSchema = buildServiceSchema({
    name: 'SpanyXAi Enterprise AI Solutions',
    description:
      'End-to-end enterprise AI strategy, LLM integration, generative AI, and autonomous AI agent engineering.',
    url: '/spanyx-ai',
    serviceType: 'Enterprise AI Solutions',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([organizationSchema, breadcrumbSchema, serviceSchema]),
        }}
      />
      <SpanyxAiPageContent />
    </>
  );
}
