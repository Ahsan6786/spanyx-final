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
    absolute: 'SpanyXAi | Enterprise AI Development, LLM & AI Agent Services — SPANYX',
  },
  description:
    'SpanyXAi by SPANYX delivers enterprise AI development, custom LLM engineering, OpenAI & Anthropic integration, RAG pipelines, generative AI, and autonomous AI agents.',
  keywords: [
    'Enterprise AI Development Company',
    'AI Agent Development Services',
    'Generative AI Development',
    'Custom LLM Engineering',
    'AI Chatbot Development',
    'RAG Pipeline Engineering',
    'SpanyXAi',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'SpanyXAi | Enterprise AI Solutions & Agent Engineering — SPANYX',
    description:
      'SpanyXAi delivers custom AI development, OpenAI & Anthropic engineering, RAG pipelines, and enterprise automation.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/spanyx-ai/spanyx-ai-hero.webp',
        width: 1200,
        height: 630,
        alt: 'SpanyXAi — Enterprise AI Solutions by SPANYX',
      },
    ],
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
