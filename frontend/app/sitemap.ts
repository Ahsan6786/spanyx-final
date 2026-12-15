import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { SHOWCASE_CATEGORIES } from '@/data/whatWeCreateData';
import { INDUSTRIES_DATA } from '@/data/industriesData';
import { fetchPublishedBlogs, fetchPublishedCareers } from '@/lib/api/backendClient';
import { getPermittedStories } from '@/lib/data/clientStories';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.domain;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/testimonials`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/industries`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/xsearch`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SHOWCASE_CATEGORIES.map(
    (category) => ({
      url: `${baseUrl}/what-we-create/${category.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    })
  );

  const industryRoutes: MetadataRoute.Sitemap = INDUSTRIES_DATA.map(
    (industry) => ({
      url: `${baseUrl}/industries/${industry.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    })
  );

  const postings = await fetchPublishedCareers();
  const careerRoutes: MetadataRoute.Sitemap = postings.map((posting) => ({
    url: `${baseUrl}/careers/${posting.slug}`,
    lastModified: posting.updated_at
      ? new Date(posting.updated_at)
      : posting.created_at
      ? new Date(posting.created_at)
      : now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const { blogs } = await fetchPublishedBlogs(100);
  const blogRoutes: MetadataRoute.Sitemap = blogs.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: article.updated_at
      ? new Date(article.updated_at)
      : article.published_at
      ? new Date(article.published_at)
      : article.created_at
      ? new Date(article.created_at)
      : now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const storyRoutes: MetadataRoute.Sitemap = getPermittedStories().map((story) => ({
    url: `${baseUrl}/testimonials/${story.slug}`,
    lastModified: story.publishedAt ? new Date(story.publishedAt) : now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...storyRoutes,
    ...careerRoutes,
    ...blogRoutes,
  ];
}
