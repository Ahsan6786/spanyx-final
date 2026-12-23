'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { isHistoryPopRestoring } from '@/components/navigation/ScrollRestorationManager';

interface DynamicIslandNavProps {
  onOpenContact?: (buttonEl: HTMLElement) => void;
}

type DropdownMenuKey = 'About' | 'Services' | 'Industries';

const ABOUT_DROPDOWN_ITEMS = [
  { label: 'Events', href: '/events' },
  { label: 'Blogs', href: '/blog' },
  { label: 'Career', href: '/careers' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
];

const SERVICES_DROPDOWN_ITEMS = [
  { label: 'AI Agents', href: '/what-we-create/ai-agents' },
  { label: 'SaaS Platforms', href: '/what-we-create/saas-platforms' },
  { label: 'ERP Solutions', href: '/what-we-create/erp-solutions' },
  { label: 'Business Websites', href: '/what-we-create/business-websites' },
  { label: 'Trading & FinTech', href: '/what-we-create/trading-fintech-platforms' },
  { label: 'Web Applications', href: '/what-we-create/web-applications' },
  { label: 'Scroll Animations', href: '/what-we-create/scroll-driven-animations' },
  { label: 'Brand & Portfolios', href: '/what-we-create/brand-portfolio-websites' },
];

const INDUSTRIES_DROPDOWN_ITEMS = [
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
];

const DEFAULT_NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/about#team' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'XSearch', href: '/xsearch' },
  { label: 'Career', href: '/careers' },
  { label: 'Blog', href: '/blog' },
];

const WHAT_WE_CREATE_NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'AI Agents', href: '/what-we-create/ai-agents' },
  { label: 'SaaS', href: '/what-we-create/saas-platforms' },
  { label: 'ERP', href: '/what-we-create/erp-solutions' },
  { label: 'Websites', href: '/what-we-create/business-websites' },
  { label: 'Fintech', href: '/what-we-create/trading-fintech-platforms' },
  { label: 'Web Apps', href: '/what-we-create/web-applications' },
  { label: 'Animations', href: '/what-we-create/scroll-driven-animations' },
  { label: 'Portfolios', href: '/what-we-create/brand-portfolio-websites' },
];

export default function DynamicIslandNav({ onOpenContact }: DynamicIslandNavProps) {
  const router = useRouter();
  const pathname = usePathname();
  const islandRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const refrRef = useRef<HTMLDivElement>(null);
  const cloneRef = useRef<HTMLDivElement>(null);
  const feMapRef = useRef<SVGFEImageElement>(null);
  const feDispRef = useRef<SVGFEDisplacementMapElement>(null);

  // Check if current page is within what-we-create/
  const isWhatWeCreate = Boolean(pathname?.startsWith('/what-we-create'));
  const isLandingPage = pathname === '/';
  const navItems = isWhatWeCreate ? WHAT_WE_CREATE_NAV_ITEMS : DEFAULT_NAV_ITEMS;

  // Initial load welcome animation and smooth menu open/shrink sequence for landing page
  const [isWelcome, setIsWelcome] = useState(false);
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownMenuKey | null>(null);
  const [dropdownLeft, setDropdownLeft] = useState<number | null>(null);
  const dropdownCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasUserInteracted = useRef(false);

  const openDropdownMenu = (key: DropdownMenuKey, anchorEl?: HTMLElement | null) => {
    if (dropdownCloseTimerRef.current) {
      clearTimeout(dropdownCloseTimerRef.current);
      dropdownCloseTimerRef.current = null;
    }
    if (anchorEl && islandRef.current) {
      const anchorRect = anchorEl.getBoundingClientRect();
      const wrapRect = islandRef.current.parentElement?.getBoundingClientRect();
      if (wrapRect) {
        const rawCenter = anchorRect.left - wrapRect.left + anchorRect.width / 2;
        setDropdownLeft(rawCenter);
      }
    }
    setActiveDropdown(key);
  };

  const scheduleCloseDropdown = () => {
    if (dropdownCloseTimerRef.current) clearTimeout(dropdownCloseTimerRef.current);
    dropdownCloseTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 140);
  };

  useEffect(() => {
    if (!isLandingPage || isHistoryPopRestoring()) return;

    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(max-width: 768px)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }

    // Phase 1: Smoothly expand to show "WELCOME TO SPANYX"
    const t1 = setTimeout(() => {
      if (hasUserInteracted.current) return;
      setIsWelcome(true);
    }, 400);

    // Phase 2: Smoothly expand to the full open menu bar
    const t2 = setTimeout(() => {
      if (hasUserInteracted.current) return;
      setIsWelcome(false);
      setIsIntroOpen(true);
    }, 2000);

    // Phase 3: Smoothly shrink back down to the compact "Menu" pill
    const t3 = setTimeout(() => {
      if (hasUserInteracted.current) return;
      setIsIntroOpen(false);
    }, 4400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isLandingPage]);

  // Re-measure liquid glass track lens only on desktop when trackRef is active
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(max-width: 768px)').matches ||
      !trackRef.current
    ) {
      return;
    }
    if (isIntroOpen || isUserOpen) {
      const t1 = setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      }, 80);
      const t2 = setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      }, 450);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [isIntroOpen, isUserOpen]);

  // Determine contextual wording for collapsed menu button face
  let collapsedLabel = 'Menu';
  if (isWhatWeCreate) {
    const matched = WHAT_WE_CREATE_NAV_ITEMS.find(
      (item) => item.href !== '/' && pathname?.startsWith(item.href)
    );
    if (matched) {
      collapsedLabel = matched.label;
    } else {
      collapsedLabel = 'Services';
    }
  }

  const handleContactClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (onOpenContact) {
      onOpenContact(e.currentTarget);
    } else {
      const footerContact = document.getElementById('contact');
      if (footerContact) {
        footerContact.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push('/#contact');
      }
    }
  };

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 768px)').matches
    ) {
      return;
    }
    const island = islandRef.current;
    const track = trackRef.current;
    const lens = lensRef.current;
    const refr = refrRef.current;
    const clone = cloneRef.current;
    const fe = feMapRef.current;
    const fd = feDispRef.current;

    if (!island || !track || !lens || !refr || !clone || !fe || !fd) return;

    const items = Array.from(track.querySelectorAll<HTMLAnchorElement>('a'));
    if (!items.length) return;

    const M = 30; // refraction margin around lens (px)
    let W = 0;
    let H = 0;
    let Y = 0;

    // Determine initial active index matching current pathname
    const activeFromPath = navItems.findIndex((item) => {
      if (item.href === '/') return pathname === '/';
      return pathname?.startsWith(item.href);
    });
    let active = activeFromPath >= 0 ? activeFromPath : (isWhatWeCreate ? 1 : 0);
    let lastBuiltW = 0;
    let lastBuiltH = 0;
    let rafId = 0;

    /* magnified copy of the bar that lives inside the lens */
    clone.innerHTML = '';
    const copy = track.cloneNode(true) as HTMLElement;
    copy.removeAttribute('id');
    const cItems = Array.from(copy.querySelectorAll<HTMLAnchorElement>('a'));
    cItems.forEach((a) => {
      a.removeAttribute('href');
      a.tabIndex = -1;
    });
    clone.appendChild(copy);

    const setSel = (on: boolean) => {
      cItems.forEach((a, i) => a.classList.toggle('sel', on && i === active));
    };

    /* displacement map: glass bends the image only near the rim, like a convex lens */
    function buildMap() {
      if (!W || !H || !fe || !fd) return;
      if (W === lastBuiltW && H === lastBuiltH) return;
      lastBuiltW = W;
      lastBuiltH = H;

      const w = Math.round(W + 2 * M);
      const h = Math.round(H + 2 * M);
      const r = Math.min(W, H) * 0.48;
      const bezel = Math.min(W, H) * 0.27;

      const cv = document.createElement('canvas');
      cv.width = w;
      cv.height = h;
      const cx = cv.getContext('2d');
      if (!cx) return;

      const img = cx.createImageData(w, h);
      const d = img.data;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const px = x + 0.5 - w / 2;
          const py = y + 0.5 - h / 2;
          const qx = Math.abs(px) - (W / 2 - r);
          const qy = Math.abs(py) - (H / 2 - r);
          const ox = Math.max(qx, 0);
          const oy = Math.max(qy, 0);
          const depth = -(Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - r);
          let dx = 0;
          let dy = 0;
          if (depth > 0) {
            const e = Math.min(depth / bezel, 1);
            const rim = Math.pow(1 - e, 2);
            let nx: number;
            let ny: number;
            if (ox > 0 || oy > 0) {
              const l = Math.hypot(ox, oy) || 1;
              nx = (ox / l) * Math.sign(px);
              ny = (oy / l) * Math.sign(py);
            } else if (qx > qy) {
              nx = Math.sign(px);
              ny = 0;
            } else {
              nx = 0;
              ny = Math.sign(py);
            }
            dx = Math.max(-1, Math.min(1, nx * rim));
            dy = Math.max(-1, Math.min(1, ny * rim));
          }
          const i = (y * w + x) * 4;
          d[i] = Math.round(128 + dx * 127);
          d[i + 1] = Math.round(128 + dy * 127);
          d[i + 2] = 128;
          d[i + 3] = 255;
        }
      }
      cx.putImageData(img, 0, 0);
      const url = cv.toDataURL();
      fe.setAttribute('href', url);
      fe.setAttributeNS('http://www.w3.org/1999/xlink', 'href', url);
      fe.setAttribute('width', String(w));
      fe.setAttribute('height', String(h));
    }

    /* Spring physics state: STABLE, smooth, no drag jitter */
    const st = { x: 0, v: 0, tx: 0, s: 0 };
    const STRETCH = 0.28;
    const KX = 220;
    const CX = 24;
    let running = false;
    let last = 0;

    function render() {
      if (!track || !lens || !clone || !fd) return;
      const speed = st.s;
      const sx = 1 + STRETCH * speed;
      const sy = 1 - 0.08 * speed;
      const pad = items[0].offsetLeft;
      const hw = (W * sx) / 2;
      const cx = Math.max(pad + hw, Math.min(track.offsetWidth - pad - hw, st.x + W / 2));
      const x = cx - W / 2;

      lens.style.transform = `translate3d(${x}px,${Y}px,0) scale(${sx},${sy})`;
      const kx = 1 / sx;
      const ky = 1 / sy;
      const ccx = x + W / 2;
      const ccy = Y + H / 2;
      clone.style.transform = `translate3d(${M + W / 2 - kx * ccx}px,${M + H / 2 - ky * ccy}px,0) scale(${kx},${ky})`;
      fd.setAttribute(
        'scale',
        (8 + 36 * Math.max(0, Math.min(1, st.s))).toFixed(1)
      );
    }

    function frame(now: number) {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      const n = Math.max(1, Math.ceil(dt * 240));
      const h = dt / n;
      for (let i = 0; i < n; i++) {
        st.v += (-KX * (st.x - st.tx) - CX * st.v) * h;
        st.x += st.v * h;
      }
      st.s += (Math.min(Math.abs(st.v) / 1200, 1) - st.s) * Math.min(1, dt * 14);
      render();

      if (
        st.s < 0.01 &&
        Math.abs(st.x - st.tx) < 0.05 &&
        Math.abs(st.v) < 0.5
      ) {
        st.x = st.tx;
        st.v = st.s = 0;
        render();
        running = false;
        setSel(true);
      } else {
        rafId = requestAnimationFrame(frame);
      }
    }

    function kick() {
      setSel(false);
      if (!running) {
        running = true;
        last = performance.now();
        rafId = requestAnimationFrame(frame);
      }
    }

    function measure() {
      if (!items[0] || !track || !copy || !lens || !refr) return;
      const measuredW = items[0].offsetWidth;
      const measuredH = items[0].offsetHeight;
      if (!measuredW || !measuredH) return;

      W = measuredW;
      H = measuredH;
      Y = items[0].offsetTop;

      copy.style.width = track.offsetWidth + 'px';
      copy.style.height = track.offsetHeight + 'px';
      lens.style.width = W + 'px';
      lens.style.height = H + 'px';
      lens.style.borderRadius = Math.min(W, H) * 0.48 + 'px';
      refr.style.inset = -M + 'px';

      buildMap();
      st.tx = st.x = items[active].offsetLeft;
      render();
    }

    function selectItem(i: number, shouldTriggerNav = false) {
      active = i;
      st.tx = items[i].offsetLeft;
      items.forEach((a, n) => {
        if (n === i) {
          a.setAttribute('aria-current', 'page');
        } else {
          a.removeAttribute('aria-current');
        }
      });
      kick();

      if (shouldTriggerNav) {
        island?.classList.remove('open');
        const item = navItems[i];
        if (item.href === '/' && pathname === '/') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          router.push(item.href);
        }
      }
    }

    // Pure click handler: stable, exact, no drag interference
    const clickHandlers = items.map((a, i) => (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      selectItem(i, true);
    });

    items.forEach((a, i) => {
      a.draggable = false;
      a.addEventListener('click', clickHandlers[i]);
    });

    // Tap/Click to toggle open on island face, close on click outside
    const handleIslandClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest('.track, .cta')) {
        hasUserInteracted.current = true;
        setIsWelcome(false);
        setIsIntroOpen(false);
        setIsUserOpen((prev) => !prev);
      }
    };

    const handleDocClick = (e: MouseEvent) => {
      if (islandRef.current && !islandRef.current.contains(e.target as Node)) {
        setIsUserOpen(false);
      }
    };

    island.addEventListener('click', handleIslandClick);
    document.addEventListener('click', handleDocClick);

    /* ResizeObserver to re-measure on dimension changes */
    const ro = new ResizeObserver(() => {
      measure();
    });
    ro.observe(track);
    if (document.fonts?.ready) {
      document.fonts.ready.then(measure);
    }

    measure();
    selectItem(active, false);

    return () => {
      cancelAnimationFrame(rafId);
      items.forEach((a, i) => {
        a.removeEventListener('click', clickHandlers[i]);
      });
      island.removeEventListener('click', handleIslandClick);
      document.removeEventListener('click', handleDocClick);
      ro.disconnect();
    };
  }, [router, pathname, navItems, isWhatWeCreate]);

  const islandWrapClass = [
    'island-nav-wrap',
    isWhatWeCreate && 'is-services',
  ].filter(Boolean).join(' ');

  const islandClass = [
    'island',
    isWelcome && 'is-welcome',
    (isIntroOpen || isUserOpen || activeDropdown !== null) && 'open',
    isIntroOpen && 'is-intro-open',
  ].filter(Boolean).join(' ');

  const labelClass = [
    'label',
    isWelcome && 'is-welcome-hidden',
  ].filter(Boolean).join(' ');

  const welcomeLabelClass = [
    'welcome-label',
    isWelcome && 'is-welcome-visible',
  ].filter(Boolean).join(' ');

  return (
    <div className={islandWrapClass}>
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute', pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <filter
          id="islandLgRefr"
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            ref={feMapRef}
            id="islandLgMap"
            x="0"
            y="0"
            width="100"
            height="100"
            result="m"
          />
          <feDisplacementMap
            ref={feDispRef}
            id="islandLgDisp"
            in="SourceGraphic"
            in2="m"
            scale="58"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <div
        className={islandClass}
        id="island"
        ref={islandRef}
        onMouseEnter={() => {
          hasUserInteracted.current = true;
          if (isWelcome) setIsWelcome(false);
          if (isIntroOpen) setIsIntroOpen(false);
        }}
        onMouseLeave={() => {
          scheduleCloseDropdown();
        }}
      >
        <div className="face" aria-hidden="true">
          <span className={labelClass}>{collapsedLabel}</span>
          <span className={welcomeLabelClass}>WELCOME TO SPANYX</span>
        </div>

        <div className="content">
          <div className="stage">
            <nav
              className="track"
              id="track"
              aria-label={
                isWhatWeCreate
                  ? 'Services Navigation'
                  : 'Main Navigation'
              }
            >
              {navItems.map((item) => {
                const dropdownKey: DropdownMenuKey | null =
                  !isWhatWeCreate &&
                  (item.label === 'About' ||
                    item.label === 'Services' ||
                    item.label === 'Industries')
                    ? item.label
                    : null;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onMouseEnter={(e) => {
                      if (dropdownKey) {
                        openDropdownMenu(dropdownKey, e.currentTarget);
                      } else {
                        setActiveDropdown(null);
                      }
                    }}
                    onFocus={(e) => {
                      if (dropdownKey) openDropdownMenu(dropdownKey, e.currentTarget);
                    }}
                    onClick={(e) => {
                      setIsUserOpen(false);
                      setIsIntroOpen(false);
                      setActiveDropdown(null);
                      if (item.href === '/' && pathname === '/') {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div
              className="lens"
              id="lens"
              ref={lensRef}
              aria-hidden="true"
            >
              <div className="refr" id="refr" ref={refrRef}>
                <div
                  className="clone"
                  id="clone"
                  ref={cloneRef}
                />
              </div>
              <i className="gloss" />
            </div>
          </div>

          <button
            className="cta"
            type="button"
            onClick={handleContactClick}
            title="Open Contact Dialog"
          >
            Contact
          </button>
        </div>
      </div>

      {/* Whitish Hover Dropdown Card for About, Services & Industries */}
      {!isWhatWeCreate && activeDropdown && (
        <div
          className={`island-about-dropdown${
            activeDropdown === 'Services'
              ? ' is-services-grid'
              : activeDropdown === 'Industries'
                ? ' is-industries-grid'
                : ''
          }`}
          style={
            dropdownLeft !== null && activeDropdown === 'About'
              ? { left: `${dropdownLeft}px` }
              : undefined
          }
          onMouseEnter={() => openDropdownMenu(activeDropdown)}
          onMouseLeave={scheduleCloseDropdown}
          role="menu"
          aria-label={`${activeDropdown} Links`}
        >
          <div className="island-dropdown-items">
            {(activeDropdown === 'About'
              ? ABOUT_DROPDOWN_ITEMS
              : activeDropdown === 'Services'
                ? SERVICES_DROPDOWN_ITEMS
                : INDUSTRIES_DROPDOWN_ITEMS
            ).map((sub) => (
              <Link
                key={sub.href}
                href={sub.href}
                role="menuitem"
                className={`island-about-dropdown-link${
                  pathname === sub.href ? ' is-active' : ''
                }`}
                onClick={() => {
                  setActiveDropdown(null);
                  setIsUserOpen(false);
                  setIsIntroOpen(false);
                }}
              >
                <span>{sub.label}</span>
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M4 12L12 4M12 4H5.5M12 4V10.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            ))}
          </div>

          {activeDropdown !== 'About' && (
            <div className="island-dropdown-footer">
              <Link
                href={activeDropdown === 'Services' ? '/services' : '/industries'}
                role="menuitem"
                className="island-dropdown-footer-link"
                onClick={() => {
                  setActiveDropdown(null);
                  setIsUserOpen(false);
                  setIsIntroOpen(false);
                }}
              >
                <span>
                  {activeDropdown === 'Services'
                    ? 'Explore All Services'
                    : 'Explore All 16 Industries'}
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
