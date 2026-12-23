import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  SHOWCASE_CATEGORIES,
  getCategoryBySlug,
} from '@/data/whatWeCreateData';
import ServiceDetailPage from '@/components/ServiceDetailPage';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo/schema';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const SERVICE_SEO_MAP: Record<
  string,
  {
    title: string;
    description: string;
    serviceType: string;
    keywords: string[];
  }
> = {
  'ai-agents': {
    title: 'AI Agent Development Company | Custom Agents | Spanyx',
    description:
      'Custom AI agents that read documents, update your CRM or ERP and route approvals, with human review and audit logs. Built for Asia, GCC, Middle East, Europe & global teams.',
    serviceType: 'AI Agent Development',
    keywords: [
      'AI agent development company',
      'enterprise AI agent development',
      'custom AI agents',
      'AI workflow automation',
      'agentic AI development',
      'AI agents GCC Middle East Europe',
    ],
  },
  'saas-platforms': {
    title: 'SaaS Development Company | Build Your Platform | Spanyx',
    description:
      'Custom SaaS development with multi-tenant architecture, Stripe and regional billing, admin dashboards and full code ownership for Asia, GCC, Europe & global teams.',
    serviceType: 'SaaS Platform Development',
    keywords: [
      'SaaS development company',
      'multi-tenant SaaS architecture',
      'custom SaaS development',
      'SaaS MVP development',
      'B2B SaaS engineering',
    ],
  },
  'erp-solutions': {
    title: 'Custom ERP Software Development Company | Spanyx',
    description:
      'Custom cloud ERP for inventory, procurement, attendance, invoicing, VAT/tax readiness and approvals. Role-based access and full code ownership globally.',
    serviceType: 'Custom ERP Software Development',
    keywords: [
      'custom ERP software development',
      'ERP development company',
      'cloud ERP software',
      'multi-branch inventory ERP',
      'enterprise ERP solutions GCC Europe Asia',
    ],
  },
  'business-websites': {
    title: 'Business Website Development Company | Spanyx',
    description:
      'Fast, custom Next.js corporate websites with clean SEO structure, mobile-first design and lead forms linked to email, WhatsApp or CRM across Asia, GCC, Europe & globally.',
    serviceType: 'Business Website Development',
    keywords: [
      'business website development company',
      'corporate web design agency',
      'Next.js website development',
      'website redesign services',
      'B2B corporate websites GCC Middle East Europe',
    ],
  },
  'scroll-driven-animations': {
    title: 'Scroll Animation Website Design & Development | Spanyx',
    description:
      'GSAP ScrollTrigger and WebGL2 websites with smooth product storytelling, crawlable HTML, mobile tuning and reduced-motion support for global brand launches.',
    serviceType: 'Scroll-Driven Animation Web Development',
    keywords: [
      'scroll animation website',
      'scrollytelling website design',
      'GSAP ScrollTrigger developer',
      'interactive product launch website',
      'WebGL website agency',
    ],
  },
  'brand-portfolio-websites': {
    title: 'Portfolio & Brand Website Design Company | Spanyx',
    description:
      'Custom portfolio and brand websites for architects, studios, hospitality and founders across Asia, the GCC, the Middle East, Europe and global markets.',
    serviceType: 'Brand & Portfolio Website Design',
    keywords: [
      'portfolio website design company',
      'brand website design',
      'architecture portfolio website',
      'luxury hospitality website design',
      'creative agency website',
    ],
  },
  'web-applications': {
    title: 'Web Application Development Company | Spanyx',
    description:
      'Custom web applications, client portals and booking systems built with Next.js, Node.js and PostgreSQL. Secure logins, payments and full code ownership.',
    serviceType: 'Custom Web Application Development',
    keywords: [
      'web application development company',
      'custom web application development',
      'client portal development',
      'booking system development',
      'Next.js web app agency',
    ],
  },
  'trading-fintech-platforms': {
    title: 'Trading Platform & FinTech Software Development | Spanyx',
    description:
      'Custom FinTech and trading software: dashboards, real-time charts, double-entry ledgers, audit logs and learning portals built for global financial teams.',
    serviceType: 'FinTech & Trading Software Development',
    keywords: [
      'trading platform development company',
      'FinTech software development company',
      'trading dashboard development',
      'broker API integration',
      'FinTech engineering GCC Middle East Europe',
    ],
  },
};

export function generateStaticParams() {
  return SHOWCASE_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return {
      title: 'Service Not Found — SPANYX',
    };
  }

  const seoData = SERVICE_SEO_MAP[slug];
  const fullTitle =
    seoData?.title || `${category.title} | SPANYX`.slice(0, 60);
  const description = seoData?.description || category.heroIntro;
  const canonicalUrl = `${SITE_CONFIG.domain}/what-we-create/${slug}`;

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    ...(seoData?.keywords && seoData.keywords.length > 0
      ? { keywords: seoData.keywords }
      : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: 'website',
      images: [
        {
          url: category.ogImage || category.image || '/images/hero/long1.webp',
          width: 1200,
          height: 630,
          alt: `${category.title} — SPANYX Software Engineering`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [category.ogImage || category.image || '/images/hero/long1.webp'],
    },
  };
}

export default async function WhatWeCreateCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const seoData = SERVICE_SEO_MAP[slug];
  const canonicalUrl = `${SITE_CONFIG.domain}/what-we-create/${slug}`;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: category.title, url: canonicalUrl },
  ]);

  const serviceSchema = buildServiceSchema({
    name: category.title,
    description: seoData?.description || category.heroIntro,
    url: canonicalUrl,
    serviceType: seoData?.serviceType || category.title,
    image: (category.ogImage || category.image)
      ? `${SITE_CONFIG.domain}${category.ogImage || category.image}`
      : undefined,
  });

  const faqSchema =
    category.faqs && category.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: category.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <JsonLd
        schema={
          faqSchema
            ? [breadcrumbSchema, serviceSchema, faqSchema]
            : [breadcrumbSchema, serviceSchema]
        }
      />
      <ServiceDetailPage category={category} />
    </>
  );
}
