'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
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

  // Right-sidebar Contact Us form state
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadMessage, setLeadMessage] = useState('');
  const [leadHp, setLeadHp] = useState('');
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSuccess, setLeadSuccess] = useState(false);
  const [leadError, setLeadError] = useState('');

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

  const blocks = useMemo(
    () =>
      blog.content
        .split(/\n\s*\n/)
        .map((b) => b.trim())
        .filter(Boolean),
    [blog.content]
  );

  const { tocItems, headingIdMap } = useMemo(() => {
    const items: { id: string; text: string; level: 2 | 3 }[] = [];
    const idMap = new Map<number, string>();
    const usedIds = new Set<string>();

    blocks.forEach((block, idx) => {
      let level: 2 | 3 | null = null;
      let text = '';
      if (block.startsWith('## ')) {
        level = 2;
        text = block.slice(3).trim();
      } else if (block.startsWith('### ')) {
        level = 3;
        text = block.slice(4).trim();
      }
      if (!level || !text) return;

      const baseSlug =
        text
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .trim()
          .replace(/\s+/g, '-') || `section-${idx}`;
      let slug = baseSlug;
      let counter = 2;
      while (usedIds.has(slug)) {
        slug = `${baseSlug}-${counter++}`;
      }
      usedIds.add(slug);
      items.push({ id: slug, text, level });
      idMap.set(idx, slug);
    });

    return { tocItems: items, headingIdMap: idMap };
  }, [blocks]);

  const [activeTocId, setActiveTocId] = useState<string | null>(
    () => tocItems[0]?.id ?? null
  );

  useEffect(() => {
    if (tocItems.length === 0 || typeof window === 'undefined') return;
    setActiveTocId(tocItems[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveTocId(entry.target.id);
          }
        }
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 }
    );

    tocItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [tocItems]);

  const handleTocClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    setActiveTocId(targetId);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (leadSubmitting) return;
    setLeadError('');
    setLeadSubmitting(true);

    const visitorId =
      typeof window !== 'undefined' ? localStorage.getItem('spx_vid') : null;
    const sessionId =
      typeof window !== 'undefined' ? localStorage.getItem('spx_sid') : null;
    const sourcePage =
      typeof window !== 'undefined'
        ? window.location.pathname + window.location.search
        : `/blog/${blog.slug}`;

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadName.trim(),
          email: leadEmail.trim(),
          phone: leadPhone.trim(),
          interested_service: blog.category || 'Software Engineering',
          budget: '',
          message: leadMessage.trim(),
          visitor_id: visitorId,
          session_id: sessionId,
          source_page: sourcePage,
          _spx_hp: leadHp,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setLeadSuccess(true);
        setLeadName('');
        setLeadEmail('');
        setLeadPhone('');
        setLeadMessage('');
      } else {
        setLeadError(data.error || 'Could not send enquiry. Please try again.');
      }
    } catch {
      setLeadError('Network error. Please try again in a moment.');
    } finally {
      setLeadSubmitting(false);
    }
  };

  const renderBlock = (block: string, idx: number) => {
    const headingId = headingIdMap.get(idx);
    if (block.startsWith('### ')) {
      return (
        <h3 key={idx} id={headingId} className="spx-blog-h3">
          {block.slice(4).trim()}
        </h3>
      );
    }
    if (block.startsWith('## ')) {
      return (
        <h2 key={idx} id={headingId} className="spx-blog-h2">
          {block.slice(3).trim()}
        </h2>
      );
    }

    const lines = block.split('\n').map((l) => l.trim());
    if (lines.length >= 2 && lines[0].startsWith('|') && lines[1].includes('---')) {
      const parseRow = (line: string) =>
        line
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
      const headers = parseRow(lines[0]);
      const rows = lines.slice(2).filter((l) => l.startsWith('|')).map(parseRow);
      return (
        <div key={idx} className="spx-blog-table-wrap">
          <table className="spx-blog-table">
            <thead>
              <tr>
                {headers.map((h, hIdx) => (
                  <th key={hIdx}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    if (lines.every((l) => l.startsWith('- '))) {
      return (
        <ul key={idx} className="spx-blog-list">
          {lines.map((l, lIdx) => (
            <li key={lIdx}>{l.slice(2).trim()}</li>
          ))}
        </ul>
      );
    }

    return (
      <p key={idx} className="spx-blog-paragraph">
        {block}
      </p>
    );
  };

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
        <div className="spx-blog-3col">
          {/* Left Sticky Table of Contents */}
          <aside className="spx-blog-toc-col" aria-label="Table of contents">
            {tocItems.length > 0 && (
              <nav className="spx-blog-toc-card">
                <p className="spx-blog-toc-title">On This Page</p>
                <ul className="spx-blog-toc-list">
                  {tocItems.map((item) => (
                    <li
                      key={item.id}
                      className={item.level === 3 ? 'is-sub' : undefined}
                    >
                      <a
                        href={`#${item.id}`}
                        className={`spx-blog-toc-link${
                          activeTocId === item.id ? ' is-active' : ''
                        }`}
                        onClick={(e) => handleTocClick(e, item.id)}
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>

          {/* Center Article Content */}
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
            {blocks.length > 0 ? (
              blocks.map((block, idx) => renderBlock(block, idx))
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

          {/* Right Sticky Contact Us Form */}
          <aside className="spx-blog-contact-col" aria-label="Contact SPANYX">
            <div className="spx-blog-contact-card">
              <h2 className="spx-blog-contact-title">Discuss Your Project</h2>
              <p className="spx-blog-contact-subtitle">
                Speak directly with SPANYX engineers about your timeline, architecture, and goals.
              </p>

              {leadSuccess ? (
                <div className="spx-blog-contact-success" role="status">
                  <p className="spx-blog-contact-success-title">
                    Enquiry received
                  </p>
                  <p className="spx-blog-contact-success-desc">
                    Thank you. Our engineering team will reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="spx-blog-contact-reset"
                    onClick={() => setLeadSuccess(false)}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  className="spx-blog-contact-form"
                  onSubmit={handleLeadSubmit}
                >
                  <input
                    type="text"
                    name="_spx_hp"
                    value={leadHp}
                    onChange={(e) => setLeadHp(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
                  />
                  <div className="spx-blog-form-field">
                    <label htmlFor="blog-lead-name">Full Name *</label>
                    <input
                      id="blog-lead-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                    />
                  </div>
                  <div className="spx-blog-form-field">
                    <label htmlFor="blog-lead-email">Work Email *</label>
                    <input
                      id="blog-lead-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                    />
                  </div>
                  <div className="spx-blog-form-field">
                    <label htmlFor="blog-lead-phone">Phone / WhatsApp</label>
                    <input
                      id="blog-lead-phone"
                      type="tel"
                      placeholder="+971 / +44 / +1 ..."
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                    />
                  </div>
                  <div className="spx-blog-form-field">
                    <label htmlFor="blog-lead-message">Project Details *</label>
                    <textarea
                      id="blog-lead-message"
                      rows={3}
                      required
                      placeholder="Tell us what you are building..."
                      value={leadMessage}
                      onChange={(e) => setLeadMessage(e.target.value)}
                    />
                  </div>
                  {leadError && (
                    <p className="spx-blog-contact-error" role="alert">
                      {leadError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="spx-blog-contact-submit"
                    disabled={leadSubmitting}
                  >
                    {leadSubmitting ? 'Sending...' : 'Send Message →'}
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>
      </main>

      <Footer onOpenContact={handleOpenContact} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
