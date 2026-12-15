import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '../testimonials.css';
import StoryDetailContent from '@/components/testimonials/StoryDetailContent';
import JsonLd from '@/components/seo/JsonLd';
import {
  getPermittedStories,
  getRelatedStories,
  getStoryBySlug,
} from '@/lib/data/clientStories';
import {
  buildBreadcrumbSchema,
  buildClientStoryArticleSchema,
  buildVideoObjectSchema,
} from '@/lib/seo/schema';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPermittedStories().map((story) => ({
    slug: story.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryBySlug(slug);

  if (!story) {
    return {
      title: 'Client Story Not Found',
      robots: { index: false, follow: false },
    };
  }

  const title = `${story.company}: ${story.headlineResult}`.slice(0, 60);
  const description = story.challenge.slice(0, 155);
  const url = `${SITE_CONFIG.domain}/testimonials/${story.slug}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: 'article',
      images: [
        {
          url: story.cover,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [story.cover],
    },
  };
}

export default async function ClientStoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);

  if (!story) {
    notFound();
  }

  const relatedStories = getRelatedStories(story.slug, 3);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Client Stories', url: '/testimonials' },
    { name: story.company, url: `/testimonials/${story.slug}` },
  ]);

  const articleSchema = buildClientStoryArticleSchema({
    headline: story.headlineResult,
    description: story.challenge,
    slug: story.slug,
    publishedAt: story.publishedAt,
    authorName: story.permission ? story.company : SITE_CONFIG.name,
    image: story.cover,
  });

  const videoSchema = story.video
    ? buildVideoObjectSchema({
        name: `${story.company} — ${story.headlineResult}`,
        description: story.challenge,
        thumbnailUrl: story.video.poster,
        contentUrl: story.video.src,
        uploadDate: story.publishedAt,
        duration: story.video.duration,
      })
    : null;

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={articleSchema} />
      {videoSchema && <JsonLd schema={videoSchema} />}
      <StoryDetailContent story={story} relatedStories={relatedStories} />
    </>
  );
}
