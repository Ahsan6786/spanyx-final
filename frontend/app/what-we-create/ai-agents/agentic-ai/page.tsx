import type { Metadata } from 'next';
import AgenticAiPageContent from '@/components/AgenticAiPageContent';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo/schema';

const PAGE_URL = `${SITE_CONFIG.domain}/what-we-create/ai-agents/agentic-ai`;

export const metadata: Metadata = {
  title: {
    absolute: 'Agentic AI Development Services | Multi-Agent Systems',
  },
  description:
    'Design and build multi-agent AI systems with defined limits: LangGraph orchestration, MCP tool calling, human approvals and audit logs.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Agentic AI Development Services | Multi-Agent Systems | SPANYX',
    description:
      'Design and build multi-agent AI systems with defined limits: LangGraph orchestration, MCP tool calling, human approvals and audit logs.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [{ url: '/images/hero/long1.webp', width: 1200, height: 630, alt: 'Agentic AI Development Services — SPANYX' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agentic AI Development Services | Multi-Agent Systems | SPANYX',
    description:
      'Design and build multi-agent AI systems with defined limits: LangGraph orchestration, MCP tool calling, human approvals and audit logs.',
    images: ['/images/hero/long1.webp'],
  },
};

export default function AgenticAiPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'AI Agents', url: '/what-we-create/ai-agents' },
    { name: 'Agentic AI', url: '/what-we-create/ai-agents/agentic-ai' },
  ]);
  const serviceSchema = buildServiceSchema({
    name: 'Agentic AI Development Services',
    description:
      'Multi-agent AI systems with LangGraph orchestration, MCP tool calling, human-in-the-loop approvals, and audit logs.',
    url: PAGE_URL,
    serviceType: 'Agentic AI Development',
  });
  return (
    <>
      <JsonLd schema={[breadcrumbSchema, serviceSchema]} />
      <AgenticAiPageContent />
    </>
  );
}
