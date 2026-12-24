'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

type AnimKind = 'up' | 'left' | 'right' | 'scale' | 'soft';

const ANIM_RULES: Array<{ selector: string; kind: AnimKind }> = [
  {
    selector:
      '.landing-section-header, .spx-ais-section-header, .sdp-offer-clean-header, .growth-solutions-header, .sdp-reading-header, .ind-faq-header',
    kind: 'up',
  },
  {
    selector:
      '.sdp-about-headline, .about-story-heading-wrap, .sdp-mobile-copy, .sdp-about-lead-card, .spx-ais-cloud-left, .spx-home-clients-copy',
    kind: 'left',
  },
  {
    selector:
      '.sdp-about-paragraph, .about-story-paragraph, .sdp-mobile-visual, .spx-ais-cloud-cards, .spx-home-clients-grid',
    kind: 'right',
  },
  {
    selector:
      '.services-bento-card, .spx-models-dark-tile, .spx-aidev-stack-card, .spx-ais-tech-card',
    kind: 'soft',
  },
  {
    selector:
      '.about-value-card, .about-vision-card, .ind-showcase-card, .service-card, .industry-card, .spx-chatbot-why-card, .spx-ais-why-card, .spx-ais-five-card, .spx-ais-cloud-card',
    kind: 'up',
  },
  {
    selector:
      '.sdp-offer-clean-card, .growth-solution-card, .sdp-reading-card, .career-card, .spx-blog-card',
    kind: 'up',
  },
  {
    selector:
      '.sdp-edu-chapter, .sdp-process-step, .ind-faq-item, .spx-ev-month, .spx-ev-row, .about-client-logo-card, .spx-home-client-tile',
    kind: 'up',
  },
  {
    selector:
      '.sdp-edu-table-wrap, .sdp-edu-takeaways, .sdp-edu-closing, .sdp-offer-inner, .spx-aidev-cta-card, .spx-ais-maturity-banner, .spx-lifecycle-accordion-box, .spx-aidev-explorer',
    kind: 'scale',
  },
];

const COMBINED_SELECTOR = ANIM_RULES.map((r) => r.selector).join(', ');

function getAnimKind(el: HTMLElement, idxInParent: number): AnimKind {
  // Alternate left/right subtly for 2-column FAQ/vision/reading pairs, or use rule
  if (el.matches('.about-vision-card')) {
    return idxInParent % 2 === 0 ? 'left' : 'right';
  }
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
    let rafScanId: number | null = null;
    let rafScrollId: number | null = null;

    const setupElements = () => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>(COMBINED_SELECTOR)
      );
      if (nodes.length === 0) return;

      const viewportLimit = window.innerHeight * 0.96;
      const parentCounts = new Map<Element, number>();

      for (const el of nodes) {
        if (observedSet.has(el)) continue;
        observedSet.add(el);

        // Skip any element inside a sticky stacking card so sticky positioning stays 100% glitch-free
        if (el.closest('.spx-chatbot-stack-card, .spx-ais-solution-row')) {
          el.classList.add('is-revealed');
          continue;
        }

        const rect = el.getBoundingClientRect();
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

        el.setAttribute('data-spx-anim', getAnimKind(el, idx));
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
          rootMargin: '0px 0px -20px 0px',
          threshold: 0.02,
        }
      );
    }

    setupElements();

    const mo = new MutationObserver(() => {
      if (rafScanId !== null) return;
      rafScanId = requestAnimationFrame(() => {
        rafScanId = null;
        setupElements();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const revealVisibleFallback = () => {
      if (rafScrollId !== null) return;
      rafScrollId = requestAnimationFrame(() => {
        rafScrollId = null;
        const hidden = document.querySelectorAll<HTMLElement>(
          '.spx-reveal-ready:not(.is-revealed)'
        );
        if (hidden.length === 0) return;
        const vh = window.innerHeight;
        hidden.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top <= vh + 48 && r.bottom >= -48) {
            el.classList.add('is-revealed');
            io?.unobserve(el);
          }
        });
      });
    };

    window.addEventListener('scroll', revealVisibleFallback, { passive: true });
    window.addEventListener('resize', revealVisibleFallback, { passive: true });

    return () => {
      io?.disconnect();
      mo.disconnect();
      if (rafScanId !== null) cancelAnimationFrame(rafScanId);
      if (rafScrollId !== null) cancelAnimationFrame(rafScrollId);
      window.removeEventListener('scroll', revealVisibleFallback);
      window.removeEventListener('resize', revealVisibleFallback);
    };
  }, [pathname]);

  return null;
}
