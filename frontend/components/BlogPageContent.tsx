'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactOverlay, { ContactOverlayHandle } from '@/components/ContactOverlay';

export interface BlogItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content?: string;
  featured_image: string | null;
  author_name: string;
  author_role: string | null;
  author_avatar?: string | null;
  category: string;
  tags: string | null;
  read_time_minutes: number;
  status?: 'draft' | 'published';
  views?: number;
  published_at: string | null;
  created_at: string;
}

const BLOG_TOPICS = [
  'All Topics',
  'AI Agents',
  'Enterprise AI',
  'Web3 & Blockchain',
  'AI & Automation',
  'ERP Development',
  'FinTech',
  'Healthcare',
  'Supply Chain',
  'Real Estate',
  'Education',
  'Travel',
  'Gaming',
  'Energy & Utilities',
  'Telecom & Media',
  'Engineering',
  'Data Studies',
  'Content Marketing',
];

function formatDateLong(dateStr: string | null): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function BlogPageContent({
  initialBlogs = [],
}: {
  initialBlogs?: BlogItem[];
}) {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);

  const [blogs, setBlogs] = useState<BlogItem[]>(initialBlogs);
  const [selectedTopic, setSelectedTopic] = useState('All Topics');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(initialBlogs.length === 0);

  const handleOpenContact = (buttonEl: HTMLElement) => {
    contactOverlayRef.current?.openFrom(buttonEl);
  };

  useEffect(() => {
    fetch('/api/blogs?limit=200')
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.blogs)) {
          setBlogs(json.blogs);
        }
      })
      .catch((err) => {
        console.error('Failed to load published blogs:', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const availableTopics = useMemo(() => {
    const present = new Set(blogs.map((b) => b.category.toLowerCase()));
    return BLOG_TOPICS.filter(
      (topic) =>
        topic === 'All Topics' ||
        present.has(topic.toLowerCase()) ||
        blogs.some(
          (b) =>
            b.category.toLowerCase().includes(topic.toLowerCase()) ||
            (b.tags && b.tags.toLowerCase().includes(topic.toLowerCase()))
        )
    );
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) => {
      const matchTopic =
        selectedTopic === 'All Topics' ||
        b.category.toLowerCase() === selectedTopic.toLowerCase() ||
        b.category.toLowerCase().includes(selectedTopic.toLowerCase()) ||
        (b.tags && b.tags.toLowerCase().includes(selectedTopic.toLowerCase()));

      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        (b.excerpt && b.excerpt.toLowerCase().includes(q)) ||
        (b.tags && b.tags.toLowerCase().includes(q));

      return matchTopic && matchSearch;
    });
  }, [blogs, selectedTopic, searchQuery]);

  return (
    <div className="spx-blog-page apple-page-root ind-has-top-banner">
      <div className="about-header-wrapper">
        <Header
          onOpenContact={handleOpenContact}
          alwaysOpen={false}
          showBackButton={true}
          showLogo={false}
          backHref="/"
        />
      </div>

      <main id="main-content" className="spx-blog-main">
        {/* 1. COVER BANNER (Matches Reference Screenshot) */}
        <section className="ind-cinematic-hero spx-blog-cover-hero" aria-labelledby="blog-hero-title">
          <div className="ind-cinematic-media" aria-hidden="true">
            <video
              className="ind-cinematic-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source
                media="(max-width: 767px)"
                src="/videos/covers/business-mob.mp4"
                type="video/mp4"
              />
              <source src="/videos/covers/business.mp4" type="video/mp4" />
            </video>
            <div className="ind-cinematic-scrim" />
          </div>

          <div className="ind-cinematic-content sdp-cinematic-content">
            <h1 className="ind-cinematic-title spx-blog-cover-title" id="blog-hero-title">
              INSIGHTS &amp; BLOG
            </h1>
          </div>
        </section>

        {/* 2. LEFT SIDEBAR (BLOG TOPICS) + RIGHT 3-COLUMN GRID */}
        <section className="spx-blog-editorial-section">
          <div className="spx-blog-editorial-container">
            <aside className="spx-blog-sidebar" aria-label="Blog Topics">
              <h2 className="spx-blog-sidebar-title">BLOG TOPICS</h2>
              <input
                type="search"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="spx-blog-sidebar-search"
                aria-label="Search blog articles"
              />
              <nav className="spx-blog-topic-list" aria-label="Filter by topic">
                {availableTopics.map((topic) => {
                  const isActive = selectedTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      className={`spx-blog-topic-btn${isActive ? ' is-active' : ''}`}
                      onClick={() => setSelectedTopic(topic)}
                    >
                      {topic}
                    </button>
                  );
                })}
              </nav>
            </aside>

            <div className="spx-blog-feed">
              <div className="spx-blog-feed-header">
                <h2 className="spx-blog-feed-heading">
                  STAY UPDATED WITH SPANYX&rsquo;S LATEST POST
                </h2>
              </div>

              {isLoading && (
                <div className="spx-blog-state-box">
                  <p className="spx-blog-state-text">Loading articles...</p>
                </div>
              )}

              {!isLoading && filteredBlogs.length === 0 && (
                <div className="spx-blog-empty">
                  <h3 className="spx-blog-empty-title">No matching articles</h3>
                  <p className="spx-blog-empty-desc">
                    Try clearing your search or selecting another topic.
                  </p>
                </div>
              )}

              {!isLoading && filteredBlogs.length > 0 && (
                <div className="spx-blog-intel-grid">
                  {filteredBlogs.map((b) => (
                    <article key={b.id} className="spx-blog-intel-card">
                      <Link
                        href={`/blog/${b.slug}`}
                        className="spx-blog-intel-media"
                      >
                        <span className="sr-only">{b.title}</span>
                        <img
                          src={b.featured_image || '/images/blogs/banner_2x-3-1.webp'}
                          alt={b.title}
                          width={640}
                          height={400}
                          loading="lazy"
                          decoding="async"
                        />
                      </Link>

                      <div className="spx-blog-intel-body">
                        <span className="spx-blog-intel-cat">{b.category}</span>
                        <h3 className="spx-blog-intel-title">
                          <Link href={`/blog/${b.slug}`}>{b.title}</Link>
                        </h3>
                        <div className="spx-blog-intel-meta">
                          <span>{formatDateLong(b.published_at || b.created_at)}</span>
                          <span>{b.read_time_minutes || 5} min read</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenContact={handleOpenContact} />
      <ContactOverlay ref={contactOverlayRef} />

      {/* Sticky Top / Bottom Quick-Jump Dock */}
      <div className="spx-blog-scroll-dock" aria-label="Quick page scroll controls">
        <button
          type="button"
          className="spx-blog-scroll-btn"
          aria-label="Scroll to top"
          title="Top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M8 12.5V3.5M8 3.5L4 7.5M8 3.5L12 7.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <span className="spx-blog-scroll-sep" aria-hidden="true" />
        <button
          type="button"
          className="spx-blog-scroll-btn"
          aria-label="Scroll to bottom"
          title="Bottom"
          onClick={() =>
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: 'smooth',
            })
          }
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M8 3.5V12.5M8 12.5L4 8.5M8 12.5L12 8.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
