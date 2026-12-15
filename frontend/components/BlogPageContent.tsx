'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactOverlay, { ContactOverlayHandle } from '@/components/ContactOverlay';
import BlogMetaRow from '@/components/blog/BlogMetaRow';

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

export default function BlogPageContent({
  initialBlogs = [],
}: {
  initialBlogs?: BlogItem[];
}) {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);

  const [blogs, setBlogs] = useState<BlogItem[]>(initialBlogs);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(initialBlogs.length === 0);

  const handleOpenContact = (buttonEl: HTMLElement) => {
    contactOverlayRef.current?.openFrom(buttonEl);
  };

  useEffect(() => {
    fetch('/api/blogs')
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setBlogs(json.blogs || []);
        }
      })
      .catch((err) => {
        console.error('Failed to load published blogs:', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const categories = ['All', 'Engineering', 'Architecture', 'AI & Cloud', 'Case Studies'];

  const filteredBlogs = blogs.filter((b) => {
    const matchCategory =
      selectedCategory === 'All' ||
      b.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchSearch =
      !searchQuery.trim() ||
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.excerpt && b.excerpt.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (b.tags && b.tags.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCategory && matchSearch;
  });

  const featuredBlog = filteredBlogs.length > 0 ? filteredBlogs[0] : null;
  const standardBlogs = filteredBlogs.length > 1 ? filteredBlogs.slice(1) : [];

  return (
    <div className="spx-blog-page apple-page-root">
      <div className="about-header-wrapper">
        <Header
          onOpenContact={handleOpenContact}
          alwaysOpen={true}
          showBackButton={true}
          showLogo={false}
          backHref="/"
        />
      </div>

      <main id="main-content" className="spx-blog-main">
        {/* Hero Header (Matching /about and /services) */}
        <section className="spx-blog-hero">
          <div className="spx-blog-container">
            <h1 className="spx-blog-hero-title">
              Blogs
            </h1>
            <p className="spx-blog-hero-subtitle">
              Engineering notes and system guides from SPANYX.
            </p>
          </div>
        </section>

        <section className="spx-blog-content-section">
          <div className="spx-blog-container">
            {isLoading && (
              <div className="spx-blog-state-box" style={{ minHeight: '75vh' }}>
                <p className="spx-blog-state-text">Loading articles...</p>
              </div>
            )}

            {!isLoading && blogs.length === 0 && (
              <div className="spx-blog-empty">
                <h2 className="spx-blog-empty-title">Articles releasing soon</h2>
                <p className="spx-blog-empty-desc">
                  Our engineering write-ups and technical guides will be published here.
                </p>
              </div>
            )}

            {!isLoading && blogs.length > 0 && (
              <>
                <div className="spx-blog-toolbar">
                  <div className="spx-blog-tabs" role="tablist" aria-label="Filter blog categories">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={selectedCategory === cat}
                        className={`spx-blog-tab ${selectedCategory === cat ? 'is-active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <input
                    type="search"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="spx-blog-search"
                    aria-label="Search blog articles"
                  />
                </div>

                {filteredBlogs.length === 0 ? (
                  <div className="spx-blog-empty">
                    <h2 className="spx-blog-empty-title">No matching articles</h2>
                    <p className="spx-blog-empty-desc">
                      Try clearing your search or selecting another category.
                    </p>
                  </div>
                ) : (
                  <>
                    {featuredBlog && (
                      <article
                        className={`spx-blog-featured ${featuredBlog.featured_image ? 'has-image' : ''}`}
                      >
                        <div className="spx-blog-featured-body">
                          <BlogMetaRow
                            category={featuredBlog.category}
                            readTimeMinutes={featuredBlog.read_time_minutes}
                            publishedAt={featuredBlog.published_at || featuredBlog.created_at}
                          />

                          <h2 className="spx-blog-featured-title">
                            <Link href={`/blog/${featuredBlog.slug}`}>
                              {featuredBlog.title}
                            </Link>
                          </h2>

                          {featuredBlog.excerpt && (
                            <p className="spx-blog-featured-excerpt">
                              {featuredBlog.excerpt}
                            </p>
                          )}

                          <div className="spx-blog-card-footer">
                            <span className="spx-blog-author">
                              {featuredBlog.author_name}
                              {featuredBlog.author_role ? ` — ${featuredBlog.author_role}` : ''}
                            </span>

                            <Link
                              href={`/blog/${featuredBlog.slug}`}
                              className="spx-blog-read-link"
                            >
                              Read article &rarr;
                            </Link>
                          </div>
                        </div>

                        {featuredBlog.featured_image && (
                          <Link
                            href={`/blog/${featuredBlog.slug}`}
                            className="spx-blog-featured-media"
                          >
                            <img
                              src={featuredBlog.featured_image}
                              alt={featuredBlog.title}
                              width={960}
                              height={540}
                              loading="lazy"
                              decoding="async"
                            />
                          </Link>
                        )}
                      </article>
                    )}

                    {standardBlogs.length > 0 && (
                      <div className="spx-blog-grid">
                        {standardBlogs.map((b) => (
                          <article key={b.id} className="spx-blog-card">
                            {b.featured_image && (
                              <Link
                                href={`/blog/${b.slug}`}
                                className="spx-blog-card-media"
                              >
                                <img
                                  src={b.featured_image}
                                  alt={b.title}
                                  width={640}
                                  height={360}
                                  loading="lazy"
                                  decoding="async"
                                />
                              </Link>
                            )}

                            <div className="spx-blog-card-body">
                              <BlogMetaRow
                                category={b.category}
                                readTimeMinutes={b.read_time_minutes}
                                publishedAt={b.published_at || b.created_at}
                              />

                              <h3 className="spx-blog-card-title">
                                <Link href={`/blog/${b.slug}`}>{b.title}</Link>
                              </h3>

                              {b.excerpt && (
                                <p className="spx-blog-card-excerpt">{b.excerpt}</p>
                              )}

                              <div className="spx-blog-card-footer">
                                <span className="spx-blog-author">{b.author_name}</span>
                                <Link
                                  href={`/blog/${b.slug}`}
                                  className="spx-blog-read-link"
                                >
                                  Read &rarr;
                                </Link>
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </div>
        </section>
      </main>

      <Footer onOpenContact={handleOpenContact} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
