'use client';

import React, { Suspense, useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  ConsentCategories,
  pushToDataLayer,
  trackVirtualPageView,
  updateGoogleConsent,
} from '@/lib/analytics/gtm';

const CTA_SELECTOR = [
  '.spx-banner-demo-btn',
  '.spx-home-clients-btn',
  '.spxai-hero-cta',
  '.spx-mfm-cta-btn',
  '.sdp-nav-contact-btn',
  '.industries-simple-cta-btn',
  '.hero-cta',
  '.nav-contact-btn',
  '.spx-city-btn',
  '[data-gtm-cta]',
].join(', ');

function GtmTrackerInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const hasMountedRef = useRef(false);
  const lastUrlRef = useRef('');

  // Track Next.js App Router client-side navigations without duplicating the initial page load
  useEffect(() => {
    const query = searchParams?.toString();
    const currentPath = query ? `${pathname}?${query}` : pathname;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      lastUrlRef.current = currentPath;
      return;
    }

    if (currentPath === lastUrlRef.current) return;
    lastUrlRef.current = currentPath;

    if (pathname.startsWith('/admin')) return;

    const frameId = requestAnimationFrame(() => {
      trackVirtualPageView(
        currentPath,
        window.location.href,
        document.title || 'SPANYX'
      );
    });

    return () => cancelAnimationFrame(frameId);
  }, [pathname, searchParams]);

  // Sync GTM Consent Mode v2 whenever CookieManager updates preferences
  useEffect(() => {
    const handleConsentUpdated = (event: Event) => {
      const detail = (event as CustomEvent<{ preferences?: ConsentCategories }>).detail;
      if (detail?.preferences) {
        updateGoogleConsent(detail.preferences);
      }
    };

    window.addEventListener('spx-consent-updated', handleConsentUpdated);
    return () => {
      window.removeEventListener('spx-consent-updated', handleConsentUpdated);
    };
  }, []);

  // Delegated click tracking for email, phone, and CTA/demo interactions (zero PII)
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (window.location.pathname.startsWith('/admin')) return;
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest('a') as HTMLAnchorElement | null;
      const href = anchor?.getAttribute('href') || '';

      if (href.startsWith('mailto:')) {
        pushToDataLayer({
          event: 'email_click',
          contact_channel: 'email',
          link_text: (anchor?.textContent || 'Email').trim().slice(0, 60),
          page_path: window.location.pathname,
        });
        return;
      }

      if (href.startsWith('tel:')) {
        pushToDataLayer({
          event: 'phone_click',
          contact_channel: 'phone',
          link_text: (anchor?.textContent || 'Phone').trim().slice(0, 60),
          page_path: window.location.pathname,
        });
        return;
      }

      const ctaEl = target.closest(CTA_SELECTOR) as HTMLElement | null;
      if (!ctaEl) return;

      const label = (
        ctaEl.getAttribute('data-gtm-cta') ||
        ctaEl.textContent ||
        ctaEl.getAttribute('aria-label') ||
        'CTA'
      )
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 80);

      const lower = label.toLowerCase();
      const isDemo =
        lower.includes('demo') ||
        lower.includes('start a project') ||
        lower.includes('start a conversation');

      pushToDataLayer({
        event: 'cta_click',
        cta_text: label,
        cta_category: isDemo ? 'demo_request' : 'cta',
        target_href: href || undefined,
        page_path: window.location.pathname,
      });
    };

    document.addEventListener('click', handleDocumentClick, { passive: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, []);

  return null;
}

export default function GoogleTagManagerTracker() {
  return (
    <Suspense fallback={null}>
      <GtmTrackerInner />
    </Suspense>
  );
}
