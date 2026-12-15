'use client';

import { useEffect } from 'react';

interface MosaicParallaxProps {
  containerId: string;
}

/**
 * Gently drifts mosaic columns at different vertical speeds on scroll
 * (center column slowest, outer columns slightly faster).
 * Disabled for prefers-reduced-motion, touch devices, and viewports < 768px.
 */
export default function MosaicParallax({ containerId }: MosaicParallaxProps) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const smallViewport = window.matchMedia('(max-width: 767px)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || smallViewport || coarsePointer) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      const root = document.getElementById(containerId);
      if (!root) return;

      const colOffsets = [-42, -26, -14, -6, -14, -26, -42];
      ctx = gsap.context(() => {
        const cols = root.querySelectorAll<HTMLElement>('.spx-mosaic-col');
        cols.forEach((col, index) => {
          const yShift = colOffsets[index] ?? -20;
          gsap.to(col, {
            y: yShift,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        });
      }, root);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [containerId]);

  return null;
}
