import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  AI_COMING_SOON_ITEMS,
  getAiTopicBySlug,
} from '@/data/aiServicesMenuData';
import AiTopicComingSoonContent from '@/components/AiTopicComingSoonContent';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';

interface PageProps {
  params: Promise<{
    topic: string;
  }>;
}

export function generateStaticParams() {
  return AI_COMING_SOON_ITEMS.map((item) => ({
    topic: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { topic: slug } = await params;
  const item = getAiTopicBySlug(slug);
  if (!item) {
    return {
      title: 'Page Not Found — SPANYX',
    };
  }

  const pageTitle =
    item.title.length + 9 > 60 ? item.title : `${item.title} | SPANYX`;
  const pageUrl = `${SITE_CONFIG.domain}${item.href}`;

  return {
    title: {
      absolute: pageTitle,
    },
    description: item.description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: pageTitle,
      description: item.description,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: 'website',
      images: [
        {
          url: '/images/hero/long1.webp',
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: item.description,
      images: ['/images/hero/long1.webp'],
    },
  };
}

export default async function AiTopicComingSoonPage({ params }: PageProps) {
  const { topic: slug } = await params;
  const item = getAiTopicBySlug(slug);
  if (!item) {
    notFound();
  }

  return <AiTopicComingSoonContent topic={item} />;
}
