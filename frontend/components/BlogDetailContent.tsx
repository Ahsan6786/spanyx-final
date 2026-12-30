'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactOverlay, { ContactOverlayHandle } from '@/components/ContactOverlay';
import { handleSmartBackNavigation } from '@/components/navigation/ScrollRestorationManager';
import { trackLeadConversion } from '@/lib/analytics/gtm';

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

function getBlogLeadCardTitle(post: Pick<BlogItem, 'title' | 'slug' | 'category'>): string {
  const haystack = `${post.title} ${post.slug}`.toLowerCase();

  if (haystack.includes('token') && (haystack.includes('launch') || haystack.includes('marketing'))) {
    return 'Plan Your Token Launch Marketing Strategy Today';
  }
  if (haystack.includes('mobile app') && haystack.includes('cost')) {
    return 'Plan Your Mobile App Development Cost Today';
  }
  if (haystack.includes('erp') && haystack.includes('cost')) {
    return 'Plan Your Custom ERP Development Cost Today';
  }
  if (haystack.includes('ai development') && haystack.includes('cost')) {
    return 'Plan Your AI Development Cost & Roadmap Today';
  }
  if (haystack.includes('chatbot') || haystack.includes('virtual health assistant')) {
    return 'Plan Your Custom AI Chatbot Architecture Today';
  }
  if (haystack.includes('rag')) {
    return 'Plan Your Enterprise RAG Pipeline Today';
  }
  if (haystack.includes('crm')) {
    return 'Plan Your Agentic AI CRM System Today';
  }
  if (haystack.includes('dex') || haystack.includes('trading bot') || haystack.includes('crypto')) {
    return 'Plan Your Crypto & Trading Platform Today';
  }
  if (haystack.includes('seo') || haystack.includes('llm seo') || haystack.includes('ai search')) {
    return 'Plan Your Technical & AI Search SEO Today';
  }
  if (haystack.includes('web design') || haystack.includes('website')) {
    return 'Plan Your Custom Web Platform Today';
  }
  if (haystack.includes('saas')) {
    return 'Plan Your Multi-Tenant SaaS Platform Today';
  }
  if (haystack.includes('agentic') || haystack.includes('ai agent')) {
    return 'Plan Your Custom AI Agent Architecture Today';
  }

  const byCategory: Record<string, string> = {
    'AI Agents': 'Plan Your Custom AI Agent Architecture Today',
    'Enterprise AI': 'Plan Your Enterprise AI Roadmap Today',
    'AI & Automation': 'Plan Your AI Automation Workflow Today',
    'ERP Development': 'Plan Your Custom ERP System Today',
    'FinTech': 'Plan Your FinTech Platform Architecture Today',
    'Web3 & Blockchain': 'Plan Your Web3 & Blockchain Platform Today',
    'Healthcare': 'Plan Your Healthcare Software Solution Today',
    'Supply Chain': 'Plan Your Supply Chain Software Today',
    'Real Estate': 'Plan Your Real Estate Tech Platform Today',
    'Education': 'Plan Your EdTech Platform Today',
    'Gaming': 'Plan Your Gaming Platform Architecture Today',
    'Energy & Utilities': 'Plan Your Energy & Utilities AI System Today',
    'Telecom & Media': 'Plan Your Telecom & Media Platform Today',
    'Content Marketing': 'Plan Your Digital Growth Strategy Today',
    'Data Studies': 'Plan Your Data & Analytics Platform Today',
    'Engineering': 'Plan Your Custom Software Architecture Today',
  };

  return byCategory[post.category] || 'Plan Your Custom Software Project Today';
}

interface BlogDetailContentProps {
  blog: BlogItem;
}

interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

const AUTHOR_AVATARS: Record<string, string> = {
  'ahsan khan': '/images/team/ahsan-imam-khan.webp',
  'ahsan imam khan': '/images/team/ahsan-imam-khan.webp',
  'poonam bhosale': '/images/team/poonam-bhosale.webp',
  'shiv sutar': '/images/team/shiv-sutar.webp',
};

function getAuthorAvatar(name: string, fallback?: string | null): string {
  const mapped = AUTHOR_AVATARS[name.trim().toLowerCase()];
  if (mapped) return mapped;
  if (fallback && fallback.startsWith('/images/team/')) return fallback;
  return '/images/team/ahsan-imam-khan.webp';
}

function formatDateShort(dateStr: string | null): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function slugifyHeading(text: string, used: Set<string>, fallbackIdx: number): string {
  const base =
    text
      .toLowerCase()
      .replace(/<[^>]+>/g, '')
      .replace(/&[a-z0-9#]+;/gi, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-') || `section-${fallbackIdx}`;
  let slug = base;
  let counter = 2;
  while (used.has(slug)) {
    slug = `${base}-${counter++}`;
  }
  used.add(slug);
  return slug;
}

export default function BlogDetailContent({ blog }: BlogDetailContentProps) {
  const router = useRouter();
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const [copied, setCopied] = useState(false);

  // Right-sidebar Discuss Your Project form state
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

  const isHtmlContent = useMemo(
    () => /<(h2|h3|p|table|ul|ol)\b/i.test(blog.content),
    [blog.content]
  );

  // Parse HTML headings & inject IDs, or parse Markdown blocks
  const { processedHtml, tocItems, mdBlocks, headingIdMap } = useMemo(() => {
    const usedIds = new Set<string>();
    const items: TocItem[] = [];

    if (isHtmlContent) {
      let idx = 0;
      const htmlWithIds = blog.content.replace(
        /<(h2|h3)([^>]*)>([\s\S]*?)<\/\1>/gi,
        (_match, tag: string, attrs: string, inner: string) => {
          idx += 1;
          const plain = inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
          const level = tag.toLowerCase() === 'h2' ? 2 : 3;
          const existingIdMatch = attrs.match(/\bid=["']([^"']+)["']/i);
          const id = existingIdMatch
            ? existingIdMatch[1]
            : slugifyHeading(plain, usedIds, idx);
          if (level === 2 && plain) {
            items.push({ id, text: plain, level: 2 });
          }
          const cleanAttrs = attrs.replace(/\s*id=["'][^"']*["']/gi, '');
          return `<${tag}${cleanAttrs} id="${id}">${inner}</${tag}>`;
        }
      );
      return {
        processedHtml: htmlWithIds,
        tocItems: items,
        mdBlocks: [] as string[],
        headingIdMap: new Map<number, string>(),
      };
    }

    const blocks = blog.content
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);
    const idMap = new Map<number, string>();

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
      const slug = slugifyHeading(text, usedIds, idx);
      if (level === 2) {
        items.push({ id: slug, text, level: 2 });
      }
      idMap.set(idx, slug);
    });

    return {
      processedHtml: '',
      tocItems: items,
      mdBlocks: blocks,
      headingIdMap: idMap,
    };
  }, [blog.content, isHtmlContent]);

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

    const leadCardTitle = getBlogLeadCardTitle(blog);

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
        trackLeadConversion({
          formName: 'blog_consultation_form',
          leadType: 'blog_consultation',
          interestedService: blog.category || 'Software Engineering',
        });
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

  const renderMarkdownBlock = (block: string, idx: number) => {
    const headingId = headingIdMap.get(idx);
    if (block.startsWith('### ')) {
      const leadCardTitle = getBlogLeadCardTitle(blog);

  return (
        <h3 key={idx} id={headingId} className="spx-blog-h3">
          {block.slice(4).trim()}
        </h3>
      );
    }
    if (block.startsWith('## ')) {
      const leadCardTitle = getBlogLeadCardTitle(blog);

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
      const leadCardTitle = getBlogLeadCardTitle(blog);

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
      const leadCardTitle = getBlogLeadCardTitle(blog);

  return (
        <ul key={idx} className="spx-blog-list">
          {lines.map((l, lIdx) => (
            <li key={lIdx}>{l.slice(2).trim()}</li>
          ))}
        </ul>
      );
    }

    const leadCardTitle = getBlogLeadCardTitle(blog);

  return (
      <p key={idx} className="spx-blog-paragraph">
        {block}
      </p>
    );
  };

  const leadCardTitle = getBlogLeadCardTitle(blog);

  return (
    <div className="spx-blog-page apple-page-root ind-has-top-banner">
      <div className="about-header-wrapper">
        <Header
          onOpenContact={handleOpenContact}
          alwaysOpen={false}
          showBackButton={true}
          showLogo={false}
          backHref="/blog"
        />
      </div>

      <main id="main-content" className="spx-blog-detail-main">
        {/* 70% Height Full-Width Cover Image Hero (Domain/Category Label Only) */}
        <section className="ind-cinematic-hero spx-blog-detail-cover-hero" aria-label={blog.category}>
          <div className="ind-cinematic-media" aria-hidden="true">
            <img
              src={blog.featured_image || '/images/blogs/banner_2x-3-1.webp'}
              alt={blog.title}
              className="ind-cinematic-video"
              fetchPriority="high"
              decoding="async"
             width={1200} height={800}/>
            <div className="ind-cinematic-scrim" />
          </div>

          <div className="ind-cinematic-content sdp-cinematic-content">
            <span className="ind-cinematic-eyebrow spx-blog-hero-domain">{blog.category}</span>
          </div>
        </section>

        {/* Full-Width Article Heading & Author Bar Below Cover */}
        <header className="spx-blog-clean-header">
          <div className="spx-blog-clean-header-inner">
            <h1 id="blog-detail-title" className="spx-blog-clean-title">
              {blog.title}
            </h1>

            <div className="spx-blog-clean-meta-bar">
              <div className="spx-blog-clean-author">
                <img
                  src={getAuthorAvatar(blog.author_name, blog.author_avatar)}
                  alt={blog.author_name}
                  width={40}
                  height={40}
                  className="spx-blog-author-avatar"
                />
                <div>
                  <span className="spx-blog-author-name">{blog.author_name}</span>
                </div>
              </div>

              <div className="spx-blog-clean-meta-right">
                <span>
                  Updated: {formatDateShort(blog.published_at || blog.created_at)}
                </span>
                <span aria-hidden="true">•</span>
                <span>{blog.read_time_minutes || 5} min read</span>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className={`spx-blog-share-btn ${copied ? 'is-copied' : ''}`}
                >
                  {copied ? 'Copied' : 'Share'}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* 3-Column Spacious Reading Layout: Left TOC + Center Article + Right Discuss Your Project */}
        <div className="spx-blog-3col-clean">
          {/* Left Sticky Table of Contents */}
          <aside className="spx-blog-toc-col" aria-label="Table of contents">
            {tocItems.length > 0 && (
              <nav className="spx-blog-toc-card">
                <p className="spx-blog-toc-title">CONTENT</p>
                <ul className="spx-blog-toc-list">
                  {tocItems.map((item) => {
                    const isActive = activeTocId === item.id;
                    const leadCardTitle = getBlogLeadCardTitle(blog);

  return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={`spx-blog-toc-link${isActive ? ' is-active' : ''}`}
                          onClick={(e) => handleTocClick(e, item.id)}
                        >
                          <span>{item.text}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}
          </aside>

          {/* Center Spacious Article Column */}
          <div className="spx-blog-center-col">
            {isHtmlContent ? (
              <article
                className="spx-blog-article-body spx-blog-article-spacious"
                dangerouslySetInnerHTML={{ __html: processedHtml }}
              />
            ) : (
              <article className="spx-blog-article-body spx-blog-article-spacious">
                {mdBlocks.length > 0 ? (
                  mdBlocks.map((block, idx) => renderMarkdownBlock(block, idx))
                ) : (
                  <p className="spx-blog-paragraph">{blog.content}</p>
                )}
              </article>
            )}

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

          {/* Right Sticky Topic-Matched Lead Card */}
          <aside className="spx-blog-lead-col" aria-label={leadCardTitle}>
            <div className="spx-blog-dark-lead-card">
              <h2 className="spx-blog-dark-lead-title">{leadCardTitle}</h2>

              {leadSuccess ? (
                <div className="spx-blog-lead-success" role="status">
                  <p className="spx-blog-lead-success-title">Enquiry received</p>
                  <p className="spx-blog-lead-success-desc">
                    Our engineering team will respond within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="spx-blog-lead-reset"
                    onClick={() => setLeadSuccess(false)}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="spx-blog-dark-form" onSubmit={handleLeadSubmit} noValidate>
                  <input
                    type="text"
                    name="_spx_hp"
                    value={leadHp}
                    onChange={(e) => setLeadHp(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
                  />

                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    className="spx-blog-dark-input"
                  />

                  <div className="spx-blog-dark-row-2">
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      className="spx-blog-dark-input"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      className="spx-blog-dark-input"
                    />
                  </div>

                  <textarea
                    rows={3}
                    placeholder="Your Message"
                    value={leadMessage}
                    onChange={(e) => setLeadMessage(e.target.value)}
                    className="spx-blog-dark-input spx-blog-dark-textarea"
                  />

                  {leadError && (
                    <p className="spx-blog-lead-error" role="alert">
                      {leadError}
                    </p>
                  )}

                  <p className="spx-blog-dark-trust">
                    Fast response, fully <strong>NDA-protected</strong>.
                  </p>

                  <button
                    type="submit"
                    disabled={leadSubmitting}
                    className="spx-blog-dark-submit"
                  >
                    {leadSubmitting ? 'Sending...' : 'Consult Our Experts'}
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
