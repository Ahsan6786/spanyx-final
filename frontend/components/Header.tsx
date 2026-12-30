'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import DynamicIslandNav from './DynamicIslandNav';
import MobileFullscreenMenu from './MobileFullscreenMenu';
import {
  clearRegionalHome,
  getEffectiveHomeHref,
  handleSmartBackNavigation,
} from '@/components/navigation/ScrollRestorationManager';

interface HeaderProps {
  onOpenContact: (buttonEl: HTMLElement) => void;
  alwaysOpen?: boolean;
  showBackButton?: boolean;
  showLogo?: boolean;
  backHref?: string;
}

export default function Header({
  onOpenContact,
  alwaysOpen = false,
  showBackButton = false,
  showLogo = true,
  backHref = '/',
}: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [effectiveHomeHref, setEffectiveHomeHref] = useState('/');
  const logoRef = useRef<HTMLAnchorElement | null>(null);
  const isAdminPage = pathname?.startsWith('/admin');
  const isBlogPage = pathname?.startsWith('/blog');
  const isSpanyxAiPage = pathname === '/spanyx-ai';
  const shouldShowLogo = showLogo && !isBlogPage;

  const COUNTRY_NAV_LOGOS: Record<
    string,
    { darkBgSrc: string; lightBgSrc: string; alt: string }
  > = {
    '/newyork': {
      darkBgSrc: '/logos/countries/usa-white.png',
      lightBgSrc: '/logos/countries/usa.png',
      alt: 'SpanyX USA',
    },
    '/london': {
      darkBgSrc: '/logos/countries/uk-white.png',
      lightBgSrc: '/logos/countries/uk.png',
      alt: 'SpanyX UK',
    },
    '/toronto': {
      darkBgSrc: '/logos/countries/canada-white.png',
      lightBgSrc: '/logos/countries/canada.png',
      alt: 'SpanyX Canada',
    },
    '/sydney': {
      darkBgSrc: '/logos/countries/australia-white.png',
      lightBgSrc: '/logos/countries/australia.png',
      alt: 'SpanyX Australia',
    },
    '/dubai': {
      darkBgSrc: '/logos/countries/uae-white.png',
      lightBgSrc: '/logos/countries/uae.png',
      alt: 'SpanyX UAE',
    },
    '/riyadh': {
      darkBgSrc: '/logos/countries/ksa-white.png',
      lightBgSrc: '/logos/countries/ksa.png',
      alt: 'SpanyX Saudi Arabia',
    },
    '/berlin': {
      darkBgSrc: '/logos/countries/germany-white.png',
      lightBgSrc: '/logos/countries/germany.png',
      alt: 'SpanyX Germany',
    },
  };
  const matchedCountryLogo = pathname ? COUNTRY_NAV_LOGOS[pathname] : undefined;
  const dynamicLogoPair = matchedCountryLogo
    ? matchedCountryLogo
    : isSpanyxAiPage
      ? {
          darkBgSrc: '/logos/spanyx-ai-logo-white.webp',
          lightBgSrc: '/logos/spanyx-ai-logo.png',
          alt: 'SpanyXAi',
        }
      : null;

  const [isOverDarkBg, setIsOverDarkBg] = useState<boolean>(Boolean(dynamicLogoPair));

  const brandLogoSrc = dynamicLogoPair
    ? dynamicLogoPair.lightBgSrc
    : '/logos/spanyx-final-logo-done.png';
  const brandLogoAlt = dynamicLogoPair
    ? dynamicLogoPair.alt
    : 'Spanyx - Building Smarter Solutions';
  const brandLogoClass = 'brand-logo';

  // Auto-close mobile menu on route change & resolve contextual regional home
  useEffect(() => {
    setIsMobileNavOpen(false);
    setEffectiveHomeHref(getEffectiveHomeHref(pathname));
    setIsOverDarkBg(Boolean(dynamicLogoPair));
  }, [pathname, Boolean(dynamicLogoPair)]);

  // Dynamically switch logo contrast (white vs dark) based on the background behind it
  useEffect(() => {
    if (!dynamicLogoPair) return;

    let rafId = 0;

    const isElementDark = (el: Element): boolean | null => {
      if (el.tagName === 'VIDEO') return true;
      if (el.closest('.spx-city-video-hero, .spxai-hero, [data-nav-theme="dark"]')) {
        return true;
      }
      const bg = window.getComputedStyle(el).backgroundColor;
      const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!match) return null;
      const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
      if (alpha < 0.15) return null;
      const r = parseInt(match[1], 10);
      const g = parseInt(match[2], 10);
      const b = parseInt(match[3], 10);
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return luminance < 0.52;
    };

    const detectLogoBackground = () => {
      rafId = 0;
      const anchor = logoRef.current;
      if (!anchor) return;
      const rect = anchor.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      // Sample over the "Spany" text area on the left side of the logo
      const sampleX = rect.left + Math.min(36, rect.width * 0.28);
      const sampleY = rect.top + rect.height * 0.5;
      const stack = document.elementsFromPoint(sampleX, sampleY);

      let detectedDark: boolean | null = null;
      for (const node of stack) {
        if (node.closest('.site-header')) continue;
        const result = isElementDark(node);
        if (result !== null) {
          detectedDark = result;
          break;
        }
      }

      if (detectedDark === null) {
        detectedDark = isSpanyxAiPage;
      }

      setIsOverDarkBg((prev) => (prev === detectedDark ? prev : Boolean(detectedDark)));
    };

    const scheduleDetect = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(detectLogoBackground);
    };

    detectLogoBackground();
    const settleTimer = window.setTimeout(detectLogoBackground, 80);
    window.addEventListener('scroll', scheduleDetect, { passive: true });
    window.addEventListener('resize', scheduleDetect, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', scheduleDetect);
      window.removeEventListener('resize', scheduleDetect);
    };
  }, [pathname, Boolean(dynamicLogoPair), isSpanyxAiPage]);

  const resolvedBackHref = backHref === '/' ? effectiveHomeHref : backHref;

  const handleContactClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onOpenContact(e.currentTarget);
  };

  const brandGroupClass = ['header-brand-group', !shouldShowLogo && 'has-no-logo'].filter(Boolean).join(' ');
  const mobileMenuBtnClass = ['header-menu-btn', isMobileNavOpen && 'is-active'].filter(Boolean).join(' ');

  return (
    <header className="site-header" id="header">
      {/* Dynamic Island Navigation on all public pages */}
      <DynamicIslandNav onOpenContact={onOpenContact} />

      <div className="header-inner">
        <div className={brandGroupClass}>
          {shouldShowLogo && (
            <Link
              ref={logoRef}
              href={effectiveHomeHref}
              className="brand-link"
              aria-label="Spanyx Homepage"
              onClick={() => {
                if (effectiveHomeHref === '/') clearRegionalHome();
              }}
            >
              <img
                src={brandLogoSrc}
                alt={brandLogoAlt}
                width={150}
                height={38}
                className={`${brandLogoClass} brand-logo-layer${dynamicLogoPair && isOverDarkBg ? ' is-hidden' : ''}`}
                loading="eager"
              />
              {dynamicLogoPair && (
                <img
                  src={dynamicLogoPair.darkBgSrc}
                  alt={brandLogoAlt}
                  width={150}
                  height={38}
                  aria-hidden="true"
                  className={`${brandLogoClass} brand-logo-layer brand-logo-overlay${isOverDarkBg ? '' : ' is-hidden'}`}
                  loading="eager"
                />
              )}
            </Link>
          )}
          {showBackButton && (
            <Link
              href={resolvedBackHref}
              className="header-back-link"
              aria-label="Back to home"
              title="Back to home"
              onClick={(e) =>
                handleSmartBackNavigation(e, router, resolvedBackHref, {
                  requireParentMatch: true,
                })
              }
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          )}
        </div>

        {/* Right Action Group: Mobile Sidebar Button + Contact Us */}
        <div className="header-actions">
          {/* Mobile Sidebar / Hamburger Button */}
          <button
            type="button"
            className={mobileMenuBtnClass}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsMobileNavOpen((prev) => !prev);
            }}
            aria-expanded={isMobileNavOpen}
            aria-label="Toggle Navigation Menu"
            title="Menu"
          >
            <span className="header-menu-dots" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          <button
            type="button"
            className="btn-contact-nav"
            id="navContactBtn"
            onClick={handleContactClick}
          >
            <span>Contact Us</span>
            <svg
              className="arrow-icon"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Navigation Menu / Sidebar */}
      <MobileFullscreenMenu
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        onOpenContact={onOpenContact}
      />
    </header>
  );
}
