import type { Metadata } from 'next';
import BlogPageContent from '@/components/BlogPageContent';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';
import { fetchPublishedBlogs } from '@/lib/api/backendClient';

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: 'Software Engineering Blog: AI, ERP, FinTech | SPANYX',
  },
  description:
    'Practical guides on AI agents, RAG pipelines, ERP, SaaS, FinTech and blockchain architecture, written by the SPANYX engineering team.',
  alternates: {
    canonical: `${SITE_CONFIG.domain}/blog`,
  },
  openGraph: {
    title: 'Software Engineering Blog: AI, ERP, FinTech | SPANYX',
    description:
      'Practical guides on AI agents, RAG pipelines, ERP, SaaS, FinTech and blockchain architecture, written by the SPANYX engineering team.',
    url: `${SITE_CONFIG.domain}/blog`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/hero/long1.webp',
        width: 1200,
        height: 630,
        alt: 'SPANYX Engineering Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SPANYX Engineering Blog & Technical Publications',
    description:
      'Deep architectural explorations and technical case studies from the Spanyx engineering squad.',
    images: ['/images/hero/long1.webp'],
  },
};

export default async function BlogPage() {
  const { blogs } = await fetchPublishedBlogs(200);
  const slimBlogs = blogs.map(({ content: _content, ...rest }) => rest);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Engineering Blog', url: '/blog' },
  ]);

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_CONFIG.domain}/blog/#webpage`,
    url: `${SITE_CONFIG.domain}/blog`,
    name: 'SPANYX Engineering Blog & Technical Publications',
    description:
      'Deep architectural explorations and technical case studies from the Spanyx engineering squad.',
    isPartOf: {
      '@id': `${SITE_CONFIG.domain}/#website`,
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: slimBlogs.map((article, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: article.title,
        url: `${SITE_CONFIG.domain}/blog/${article.slug}`,
      })),
    },
  };

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, collectionSchema]} />
      <BlogPageContent initialBlogs={slimBlogs} />
    </>
  );
}
