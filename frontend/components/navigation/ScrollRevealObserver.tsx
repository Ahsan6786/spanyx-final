'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

type AnimKind = 'up' | 'left' | 'right' | 'scale';

const ANIM_RULES: Array<{ selector: string; kind: AnimKind }> = [
  { selector: '.landing-section-header', kind: 'up' },
  { selector: '.sdp-about-headline, .about-story-heading-wrap, .sdp-mobile-copy, .sdp-about-lead-card', kind: 'left' },
  { selector: '.sdp-about-paragraph, .about-story-paragraph, .sdp-mobile-visual', kind: 'right' },
  { selector: '.sdp-offer-clean-header, .growth-solutions-header, .sdp-reading-header, .ind-faq-header', kind: 'up' },
  { selector: '.about-value-card, .ind-showcase-card, .service-card, .industry-card', kind: 'up' },
  { selector: '.sdp-offer-clean-card, .growth-solution-card, .sdp-reading-card, .career-card', kind: 'up' },
  { selector: '.sdp-edu-chapter, .sdp-process-step, .ind-faq-item, .spx-ev-month, .spx-ev-row, .about-client-logo-card', kind: 'up' },
  { selector: '.sdp-edu-table-wrap, .sdp-edu-takeaways, .sdp-edu-closing, .sdp-offer-inner', kind: 'scale' },
];

const COMBINED_SELECTOR = ANIM_RULES.map((r) => r.selector).join(', ');

function getAnimKind(el: HTMLElement): AnimKind {
  for (const rule of ANIM_RULES) {
    if (el.matches(rule.selector)) return rule.kind;
  }
  return 'up';
}

export default function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (pathname?.startsWith('/admin')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observedSet = new WeakSet<HTMLElement>();
    let io: IntersectionObserver | null = null;

    const setupElements = () => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>(COMBINED_SELECTOR)
      );
      if (nodes.length === 0) return;

      const viewportLimit = window.innerHeight * 0.94;
      const parentCounts = new Map<Element, number>();

      for (const el of nodes) {
        if (observedSet.has(el)) continue;
        observedSet.add(el);

        const rect = el.getBoundingClientRect();
        // Never hide elements already visible in or above the viewport
        if (rect.top <= viewportLimit) {
          el.classList.remove('spx-reveal-ready');
          el.classList.add('is-revealed');
          continue;
        }

        const parent = el.parentElement;
        const idx = parent ? parentCounts.get(parent) ?? 0 : 0;
        if (parent) {
          parentCounts.set(parent, idx + 1);
        }

        el.setAttribute('data-spx-anim', getAnimKind(el));
        el.style.setProperty('--spx-stagger', String(idx % 6));
        el.classList.add('spx-reveal-ready');

        if (io) {
          io.observe(el);
        } else {
          el.classList.add('is-revealed');
        }
      }
    };

    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const target = entry.target as HTMLElement;
              target.classList.add('is-revealed');
              io?.unobserve(target);
            }
          }
        },
        {
          rootMargin: '0px 0px -24px 0px',
          threshold: 0.02,
        }
      );
    }

    setupElements();

    // Re-scan when client filters / pagination (e.g. NEXT on IndustriesPreview) mount new cards
    const mo = new MutationObserver(() => {
      setupElements();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Safety net: ensure any visible element is never stuck invisible after scroll/resize
    const revealVisibleFallback = () => {
      const hidden = document.querySelectorAll<HTMLElement>(
        '.spx-reveal-ready:not(.is-revealed)'
      );
      const vh = window.innerHeight;
      hidden.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= vh + 40 && r.bottom >= -40) {
          el.classList.add('is-revealed');
          io?.unobserve(el);
        }
      });
    };

    window.addEventListener('scroll', revealVisibleFallback, { passive: true });
    window.addEventListener('resize', revealVisibleFallback, { passive: true });

    return () => {
      io?.disconnect();
      mo.disconnect();
      window.removeEventListener('scroll', revealVisibleFallback);
      window.removeEventListener('resize', revealVisibleFallback);
    };
  }, [pathname]);

  return null;
}
