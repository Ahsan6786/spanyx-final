'use client';

import React from 'react';
import Link from 'next/link';
import { RELATED_BLOGS_BY_SLUG, type RelatedBlogCard } from '@/data/relatedBlogsBySlug';

const TOP_HOME_BLOGS: RelatedBlogCard[] = [
  RELATED_BLOGS_BY_SLUG['ai-agents'][0],
  RELATED_BLOGS_BY_SLUG['ai-agents'][1],
  RELATED_BLOGS_BY_SLUG['ai-services-solutions'][0],
].filter(Boolean);

export default function HomeTopBlogsSection() {
  if (!TOP_HOME_BLOGS.length) return null;

  return (
    <section
      className="spx-home-blogs-section"
      id="insights"
      aria-labelledby="home-blogs-heading"
    >
      <div className="sdp-container">
        <div className="spx-home-blogs-head">
          <div>
            <h2 id="home-blogs-heading" className="ind-section-title">
              Latest Articles on AI, ERP &amp; Custom Software
            </h2>
          </div>
          <Link href="/blog" className="spx-home-blogs-all">
            <span>View All Articles</span>
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 12L12 4H5.5M12 4V10.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className="spx-home-blogs-grid">
          {TOP_HOME_BLOGS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="spx-home-blog-card"
            >
              <div className="spx-home-blog-media">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  className="spx-home-blog-img"
                 width={1200} height={800}/>
              </div>
              <div className="spx-home-blog-body">
                <div className="spx-home-blog-meta">
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime} min read</span>
                </div>
                <h3 className="spx-home-blog-title">{post.title}</h3>
                <p className="spx-home-blog-excerpt">{post.excerpt}</p>
                <span className="spx-home-blog-cta">Read Article →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
