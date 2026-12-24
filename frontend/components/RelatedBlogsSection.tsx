'use client';

import React from 'react';
import Link from 'next/link';
import { getRelatedBlogsForSlug } from '@/data/relatedBlogsBySlug';

interface RelatedBlogsSectionProps {
  slug: string;
  contextLabel?: string;
}

export default function RelatedBlogsSection({
  slug,
  contextLabel,
}: RelatedBlogsSectionProps) {
  const blogs = getRelatedBlogsForSlug(slug);
  if (!blogs || blogs.length === 0) return null;

  return (
    <section
      className="sdp-section sdp-reading-section"
      aria-labelledby="spx-related-blogs-title"
    >
      <div className="sdp-container">
        <div className="sdp-reading-header">
          <h2 className="sdp-reading-title" id="spx-related-blogs-title">
            Latest Publications
          </h2>
          <p className="sdp-reading-subtitle">
            {contextLabel
              ? `SPANYX engineering insights and technical guides related to ${contextLabel}.`
              : 'SPANYX research, engineering benchmarks, and practical architecture guides.'}
          </p>
        </div>

        <div className="sdp-reading-grid">
          {blogs.map((blog) => (
            <Link
              key={blog.slug}
              href={`/blog/${blog.slug}`}
              className="sdp-reading-card"
            >
              <div className="sdp-reading-cover-wrap">
                <img
                  src={blog.image}
                  alt={blog.title}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="sdp-reading-cover"
                />
              </div>
              <span className="sdp-reading-source">{blog.category}</span>
              <span className="sdp-reading-date">{blog.readTime} min read</span>
              <h3 className="sdp-reading-card-title">{blog.title}</h3>
              <p className="sdp-reading-card-desc">{blog.excerpt}</p>
              <span className="sdp-reading-cta">Read Now</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
