'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactOverlay, { ContactOverlayHandle } from '@/components/ContactOverlay';
import BlogMetaRow from '@/components/blog/BlogMetaRow';
import { handleSmartBackNavigation } from '@/components/navigation/ScrollRestorationManager';

interface BlogItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  author_name: string;
  author_role: string | null;
  author_avatar: string | null;
  category: string;
  tags: string | null;
  read_time_minutes: number;
  status: 'draft' | 'published';
  views: number;
  published_at: string | null;
  created_at: string;
}

interface BlogDetailContentProps {
  blog: BlogItem;
}

export default function BlogDetailContent({ blog }: BlogDetailContentProps) {
  const router = useRouter();
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const [copied, setCopied] = useState(false);

  const handleOpenContact = (buttonEl: HTMLElement) => {
    contactOverlayRef.current?.openFrom(buttonEl);
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const tagsList = blog.tags
    ? blog.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const paragraphs = blog.content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="spx-blog-page apple-page-root">
      <div className="about-header-wrapper">
        <Header
          onOpenContact={handleOpenContact}
          alwaysOpen={true}
          showBackButton={true}
          showLogo={false}
          backHref="/blog"
        />
      </div>

      <main id="main-content" className="spx-blog-detail-main">
        <div className="spx-blog-detail-container">
          {/* Editorial Header */}
          <header className="spx-blog-detail-header">
            <BlogMetaRow
              category={blog.category}
              readTimeMinutes={blog.read_time_minutes}
              publishedAt={blog.published_at || blog.created_at}
            />

            <h1 className="spx-blog-detail-title">{blog.title}</h1>

            {blog.excerpt && (
              <p className="spx-blog-detail-excerpt">{blog.excerpt}</p>
            )}

            <div className="spx-blog-detail-byline">
              <div className="spx-blog-byline-author">
                <span className="spx-blog-author-name">{blog.author_name}</span>
                <span className="spx-blog-author-role">
                  {blog.author_role || 'SPANYX Engineering'}
                </span>
              </div>

              <div className="spx-blog-share-row">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className={`spx-blog-share-btn ${copied ? 'is-copied' : ''}`}
                >
                  {copied ? 'Copied' : 'Copy link'}
                </button>

                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(blog.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spx-blog-share-btn"
                >
                  Share on X
                </a>

                <a
                  href="https://www.linkedin.com/sharing/share-offsite/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spx-blog-share-btn"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </header>

          {blog.featured_image && (
            <div className="spx-blog-detail-cover">
              <img
                src={blog.featured_image}
                alt={blog.title}
                width={1200}
                height={675}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          )}

          <article className="spx-blog-article-body">
            {paragraphs.length > 0 ? (
              paragraphs.map((paragraph, idx) => (
                <p key={idx} className="spx-blog-paragraph">
                  {paragraph}
                </p>
              ))
            ) : (
              <p className="spx-blog-paragraph">{blog.content}</p>
            )}
          </article>

          {tagsList.length > 0 && (
            <div className="spx-blog-tags-row">
              <span className="spx-blog-tags-label">Topics</span>
              {tagsList.map((tag, idx) => (
                <span key={idx} className="spx-blog-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Clean Editorial Bottom Action */}
          <div className="spx-blog-detail-cta">
            <div>
              <h2 className="spx-blog-cta-title">Have a project in mind?</h2>
              <p className="spx-blog-cta-desc">
                Talk directly with our engineering team about custom software, SaaS, ERP, or AI systems.
              </p>
            </div>
            <button
              type="button"
              className="spx-blog-cta-btn"
              onClick={(e) => handleOpenContact(e.currentTarget)}
            >
              Start a Conversation &rarr;
            </button>
          </div>

          <div className="spx-blog-back-row">
            <Link
              href="/blog"
              className="spx-blog-back-link"
              onClick={(e) => handleSmartBackNavigation(e, router, '/blog')}
            >
              &larr; Back to all articles
            </Link>
          </div>
        </div>
      </main>

      <Footer onOpenContact={handleOpenContact} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
