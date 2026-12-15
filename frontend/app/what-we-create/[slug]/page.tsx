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
  'erp-solutions': {
    title: 'Custom ERP Software Development India | SPANYX',
    description:
      'Custom ERP software development company in India automating operations, GST billing, inventory, and approvals for enterprises. Book a discovery call.',
    serviceType: 'Enterprise Resource Planning Software Development',
    keywords: [
      'Custom ERP Software Development India',
      'Enterprise Resource Planning India',
      'Cloud ERP Solutions',
      'Workflow Automation Systems',
      'Custom CRM and ERP Architecture',
    ],
  },
  'business-websites': {
    title: 'Business Website Development India | SPANYX',
    description:
      'Business website development company in India engineering fast, high-conversion corporate sites built for clarity, SEO, and security. Start your project.',
    serviceType: 'Corporate Web Design & Development',
    keywords: [
      'Business Website Development India',
      'Corporate Website Design',
      'Enterprise Web Development',
      'B2B Website Engineering',
      'High Performance Websites',
    ],
  },
  'ai-agents': {
    title: 'Enterprise AI Agents & LLM Workflows | SPANYX',
    description:
      'AI agent development company in India building autonomous LLM workflows, support copilots, and operational automation for businesses. Request a demo.',
    serviceType: 'Artificial Intelligence & Autonomous Agent Engineering',
    keywords: [
      'AI Agent Development India',
      'Enterprise LLM Development',
      'Generative AI Integration',
      'Custom AI Solutions India',
      'AI Workflow Automation',
    ],
  },
  'saas-platforms': {
    title: 'SaaS Platform Development India | SPANYX',
    description:
      'SaaS platform development company in India engineering multi-tenant cloud apps, Razorpay/Stripe billing, and scalable dashboards. Launch with SPANYX.',
    serviceType: 'SaaS Platform Design & Engineering',
    keywords: [
      'SaaS Platform Development India',
      'Multi-Tenant SaaS Architecture',
      'Subscription Software Engineering',
      'Custom B2B SaaS Development',
      'Cloud SaaS Product Design',
    ],
  },
  'scroll-driven-animations': {
    title: 'Scroll-Driven Web Animations | SPANYX',
    description:
      'Scroll-driven animation development company in India crafting GPU-accelerated GSAP and WebGL2 interactive web experiences. Explore our live demo.',
    serviceType: 'Interactive & Motion Frontend Engineering',
    keywords: [
      'Scroll-Driven Animations India',
      'GSAP Web Development',
      'Interactive Web Design',
      'Creative Frontend Engineering',
      'WebGL and Three.js Experiences',
    ],
  },
  'brand-portfolio-websites': {
    title: 'Brand & Portfolio Website Design | SPANYX',
    description:
      'Brand and portfolio website development company in India creating bespoke digital showcases and editorial storytelling sites. Discuss your brand vision.',
    serviceType: 'Brand & Portfolio Website Development',
    keywords: [
      'Brand Portfolio Website India',
      'Portfolio Website Development',
      'Brand Identity Websites',
      'Creative Showcase Development',
      'High End Brand Portals',
    ],
  },
  'web-applications': {
    title: 'Custom Web Application Development | SPANYX',
    description:
      'Custom web application development company in India building client portals, booking systems, and high-concurrency cloud backends. Get an architecture plan.',
    serviceType: 'Custom Web Application Development',
    keywords: [
      'Custom Web Application Development India',
      'Full-Stack Web Development',
      'Cloud Software Architecture',
      'Enterprise Web Portals',
      'Next.js Web Applications',
    ],
  },
  'trading-fintech-platforms': {
    title: 'FinTech & Trading Platform Engineering | SPANYX',
    description:
      'FinTech and trading platform development company in India building low-latency dashboards, UPI/payment rails, and secure financial tools. Talk to us.',
    serviceType: 'FinTech & Trading Platform Engineering',
    keywords: [
      'FinTech Software Development India',
      'Trading Platform Architecture',
      'Financial Technology Solutions',
      'Secure Banking Web Apps',
      'Low Latency Financial Dashboards',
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
    seoData?.title || `${category.title} India | SPANYX`.slice(0, 60);
  const description = seoData?.description || category.heroIntro;
  const canonicalUrl = `${SITE_CONFIG.domain}/what-we-create/${slug}`;

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    keywords: seoData?.keywords,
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
    { name: 'Services', url: '/#what-we-create' },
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
