'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AI_MEGA_MENU_ITEMS } from '@/data/aiServicesMenuData';
import {
  clearRegionalHome,
  getEffectiveHomeHref,
} from '@/components/navigation/ScrollRestorationManager';

interface MobileFullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: (buttonEl: HTMLElement) => void;
}

interface SubMenuItem {
  label: string;
  href: string;
}

interface SidebarNavItem {
  key: string;
  label: string;
  href?: string;
  children?: SubMenuItem[];
}

const SIDEBAR_NAV_ITEMS: SidebarNavItem[] = [
  {
    key: 'home',
    label: 'Home',
    href: '/',
  },
  {
    key: 'spanyxai',
    label: 'SpanyXAi',
    children: [
      { label: 'SpanyXAi Hub', href: '/spanyx-ai' },
      ...AI_MEGA_MENU_ITEMS.map((item) => ({
        label: item.title,
        href: item.href,
      })),
      { label: 'AI Knowledge Hub', href: '/blog' },
    ],
  },
  {
    key: 'about',
    label: 'About',
    children: [
      { label: 'About SPANYX', href: '/about' },
      { label: 'Events', href: '/events' },
      { label: 'Blogs', href: '/blog' },
      { label: 'Career', href: '/careers' },
      { label: 'Terms & Conditions', href: '/terms-and-conditions' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  {
    key: 'services',
    label: 'Services',
    children: [
      { label: 'All Services', href: '/services' },
      { label: 'AI Agents', href: '/what-we-create/ai-agents' },
      { label: 'SaaS Platforms', href: '/what-we-create/saas-platforms' },
      { label: 'ERP Solutions', href: '/what-we-create/erp-solutions' },
      { label: 'Business Websites', href: '/what-we-create/business-websites' },
      { label: 'Trading & FinTech', href: '/what-we-create/trading-fintech-platforms' },
      { label: 'Web Applications', href: '/what-we-create/web-applications' },
      { label: 'Scroll Animations', href: '/what-we-create/scroll-driven-animations' },
      { label: 'Brand & Portfolios', href: '/what-we-create/brand-portfolio-websites' },
    ],
  },
  {
    key: 'industries',
    label: 'Industries',
    children: [
      { label: 'All Industries', href: '/industries' },
      { label: 'Real Estate', href: '/industries/real-estate' },
      { label: 'B2C & Retail', href: '/industries/b2c' },
      { label: 'Tours & Travel', href: '/industries/tours-travel' },
      { label: 'Jobs & Recruiters', href: '/industries/jobs-recruiters' },
      { label: 'Matrimonial', href: '/industries/matrimonial' },
      { label: 'Medical & Doctors', href: '/industries/medical-doctors' },
      { label: 'Food & Beverage', href: '/industries/food-beverage' },
      { label: 'School & Education', href: '/industries/school-education' },
      { label: 'B2B Enterprise', href: '/industries/b2b' },
      { label: 'E-Commerce', href: '/industries/e-commerce' },
      { label: 'Banking & Finance', href: '/industries/banking-finance' },
      { label: 'Health & Beauty', href: '/industries/health-beauty' },
      { label: 'Community Platforms', href: '/industries/community-web-design' },
      { label: 'Hotels & Restaurants', href: '/industries/hotels-restaurants' },
      { label: 'Jewelry & Fashion', href: '/industries/jewelry-fashion' },
      { label: 'News & Publications', href: '/industries/news-blogs-publications' },
    ],
  },
  {
    key: 'xsearch',
    label: 'XSearch',
    href: '/xsearch',
  },
  {
    key: 'career',
    label: 'Career',
    href: '/careers',
  },
  {
    key: 'case-studies',
    label: 'Case Studies',
    children: [
      { label: 'Airborne', href: '/case-studies/airborne' },
      { label: 'MitraAI', href: '/case-studies/mitra-ai' },
      { label: 'QuickLens', href: '/case-studies/quicklens' },
    ],
  },
  {
    key: 'global-presence',
    label: 'Global Presence',
    children: [
      { label: 'United States', href: '/newyork' },
      { label: 'United Kingdom', href: '/london' },
      { label: 'UAE', href: '/dubai' },
      { label: 'Saudi Arabia', href: '/riyadh' },
      { label: 'Canada', href: '/toronto' },
      { label: 'Australia', href: '/sydney' },
      { label: 'Germany', href: '/berlin' },
      { label: 'India', href: '/' },
    ],
  },
  {
    key: 'blog',
    label: 'Blog',
    href: '/blog',
  },
];

export default function MobileFullscreenMenu({
  isOpen,
  onClose,
  onOpenContact,
}: MobileFullscreenMenuProps) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle smooth enter & exit transitions
  useEffect(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (isOpen) {
      setShouldRender(true);
      const raf1 = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
      return () => cancelAnimationFrame(raf1);
    } else {
      setIsVisible(false);
      closeTimerRef.current = setTimeout(() => {
        setShouldRender(false);
        setOpenDropdown(null);
      }, 280);
      return () => {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      };
    }
  }, [isOpen]);

  // Lock body scroll and handle Escape / resize
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        document.body.style.overflow = '';
        onClose();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!shouldRender || !mounted) return null;

  const toggleDropdown = (key: string) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const handleCtaClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      onOpenContact(e.currentTarget);
    }, 120);
  };

  return createPortal(
    <div
      className={`spx-mfm-overlay${isVisible ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
    >
      {/* Dimmed backdrop */}
      <div
        className="spx-mfm-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Smooth Slide-in White Sidebar Drawer */}
      <aside className="spx-mfm-drawer">
        {/* Top Header: SPANYX Logo + Close Button */}
        <div className="spx-mfm-header">
          <Link
            href="/"
            onClick={onClose}
            className="spx-mfm-logo-link"
            aria-label="SPANYX Home"
          >
            <img
              src="/logos/spanyx-final-logo-done.png"
              alt="SPANYX"
              className="spx-mfm-logo-img"
              loading="eager"
             width={600} height={200}/>
          </Link>

          <button
            type="button"
            className="spx-mfm-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Scrollable Navigation List with Smooth Dropdowns */}
        <nav className="spx-mfm-nav" aria-label="Mobile Navigation">
          {SIDEBAR_NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isExpanded = openDropdown === item.key;
            const isDirectActive = item.href ? pathname === item.href : false;

            if (!hasChildren && item.href) {
              const resolvedHref =
                item.href === '/' ? getEffectiveHomeHref(pathname) : item.href;
              return (
                <div key={item.key} className="spx-mfm-item-wrap">
                  <Link
                    href={resolvedHref}
                    className={`spx-mfm-row-link${isDirectActive ? ' is-active' : ''}`}
                    onClick={() => {
                      if (item.href === '/' && resolvedHref === '/') {
                        clearRegionalHome();
                      }
                      onClose();
                    }}
                  >
                    <span>{item.label}</span>
                  </Link>
                </div>
              );
            }

            return (
              <div
                key={item.key}
                className={`spx-mfm-item-wrap${isExpanded ? ' is-expanded' : ''}`}
              >
                <button
                  type="button"
                  className={`spx-mfm-row-btn${isExpanded ? ' is-expanded' : ''}`}
                  onClick={() => toggleDropdown(item.key)}
                  aria-expanded={isExpanded}
                >
                  <span>{item.label}</span>
                  <svg
                    className="spx-mfm-chevron"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                <div className="spx-mfm-dropdown-grid" aria-hidden={!isExpanded}>
                  <div className="spx-mfm-dropdown-inner">
                    <div className="spx-mfm-sublist">
                      {item.children?.map((sub) => {
                        const isSubActive = pathname === sub.href;
                        return (
                          <Link
                            key={`${item.key}-${sub.href}-${sub.label}`}
                            href={sub.href}
                            className={`spx-mfm-sublink${isSubActive ? ' is-active' : ''}`}
                            onClick={onClose}
                            tabIndex={isExpanded ? 0 : -1}
                          >
                            {sub.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Bottom Contact CTA & Instagram */}
        <div className="spx-mfm-bottom">
          <div className="spx-mfm-bottom-row">
            <a
              href="https://www.instagram.com/spany_x?bqrl=MXVrZ3o3NThyN3lmdA%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="spx-mfm-ig-btn"
              aria-label="Follow SPANYX on Instagram"
              title="Instagram"
              onClick={onClose}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <button
              type="button"
              className="spx-mfm-cta-btn"
              onClick={handleCtaClick}
            >
              <span>Contact Us</span>
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </button>
          </div>
        </div>
      </aside>
    </div>,
    document.body
  );
}
