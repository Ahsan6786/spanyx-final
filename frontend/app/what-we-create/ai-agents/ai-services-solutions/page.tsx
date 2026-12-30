import React from 'react';
import type { Metadata } from 'next';
import AiServicesSolutionsPageContent from '@/components/AiServicesSolutionsPageContent';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo/schema';

const PAGE_URL = `${SITE_CONFIG.domain}/what-we-create/ai-agents/ai-services-solutions`;

export const metadata: Metadata = {
  title: {
    absolute: 'AI Services & Solutions | Enterprise AI Engineering | SPANYX',
  },
  description:
    'End-to-end AI services: AI consulting, generative AI, RAG knowledge platforms, autonomous agents, computer vision, and secure enterprise integration.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'AI Services & Solutions | Enterprise AI Engineering | SPANYX',
    description:
      'Custom AI architecture, generative AI pipelines, autonomous agents, and MLOps engineered for production reliability and data security.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/hero/long1.webp',
        width: 1200,
        height: 630,
        alt: 'AI Services & Solutions — SPANYX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Services & Solutions | Enterprise AI Engineering | SPANYX',
    description:
      'Custom AI architecture, generative AI pipelines, autonomous agents, and MLOps engineered for production reliability and data security.',
    images: ['/images/hero/long1.webp'],
  },
};

export default function AiServicesSolutionsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'AI Agents', url: '/what-we-create/ai-agents' },
    {
      name: 'AI Services & Solutions',
      url: '/what-we-create/ai-agents/ai-services-solutions',
    },
  ]);

  const serviceSchema = buildServiceSchema({
    name: 'Enterprise AI Services & Solutions',
    description:
      'Custom AI consulting, generative AI, RAG knowledge systems, autonomous AI agents, computer vision, and legacy system integration.',
    url: '/what-we-create/ai-agents/ai-services-solutions',
    serviceType: 'Artificial Intelligence Software Development',
  });

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, serviceSchema]} />
      <AiServicesSolutionsPageContent />
    </>
  );
}
