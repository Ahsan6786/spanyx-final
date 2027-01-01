'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  clearRegionalHome,
  getEffectiveHomeHref,
  isHistoryPopRestoring,
} from '@/components/navigation/ScrollRestorationManager';
import { AI_MEGA_MENU_ITEMS } from '@/data/aiServicesMenuData';
import { SPANYX_WHATSAPP_NUMBER, SPANYX_WHATSAPP_URL } from '@/lib/whatsapp';

interface DynamicIslandNavProps {
  onOpenContact?: (buttonEl: HTMLElement) => void;
}

type DropdownMenuKey = 'SpanyXAi' | 'About' | 'Services' | 'Industries' | 'Case Studies' | 'Global Presence' | 'AI Agents';

const ABOUT_DROPDOWN_ITEMS = [
  { label: 'Events', href: '/events' },
  { label: 'Blogs', href: '/blog' },
  { label: 'Career', href: '/careers' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Contact Us', href: '/contact' },
];

const PORTFOLIOS_DROPDOWN_ITEMS = [
  { label: 'Airborne', href: '/case-studies/airborne' },
  { label: 'MitraAI', href: '/case-studies/mitra-ai' },
  { label: 'QuickLens', href: '/case-studies/quicklens' },
];

const PORTFOLIO_INSIGHTS: Record<
  string,
  { image: string; title: string; href: string; contain?: boolean }
> = {
  '/case-studies/mitra-ai': {
    image: '/images/case-studies/mitra-ai-human-ai.jpg',
    title: 'MitraAI: Multimodal AI Mental Wellness & Real-Time Emotion Recognition',
    href: '/case-studies/mitra-ai',
  },
  '/case-studies/airborne': {
    image: '/images/case-studies/airborne.webp',
    title: 'Airborne: Affordable OpenAI Skydive Alternative for Mac & Windows',
    href: '/case-studies/airborne',
    contain: true,
  },
  '/case-studies/quicklens': {
    image: '/images/case-studies/quicklens-mockup-1.jpg',
    title: 'QuickLens: AI Form Analysis for 120,000+ Student Forms at MIT-WPU',
    href: '/case-studies/quicklens',
  },
};

const GLOBAL_PRESENCE_DROPDOWN_ITEMS = [
  { label: 'United States', href: '/newyork' },
  { label: 'United Kingdom', href: '/london' },
  { label: 'UAE', href: '/dubai' },
  { label: 'Saudi Arabia', href: '/riyadh' },
  { label: 'Canada', href: '/toronto' },
  { label: 'Australia', href: '/sydney' },
  { label: 'Germany', href: '/berlin' },
  { label: 'India', href: '/' },
];

interface MegaMenuConfig {
  primaryLink: { label: string; href: string };
  secondaryLink: { label: string; href: string };
  ctaText: string;
  ctaButtonLabel: string;
  items: { label: string; href: string }[];
  twoColumns?: boolean;
  insight: {
    image: string;
    title: string;
    href: string;
  };
}

const RECOMMENDED_AI_BLOGS = [
  {
    title: 'Engineering an AI Agent Platform from Scratch: A Step-by-Step Guide',
    href: '/blog/engineering-an-ai-agent-platform-from-scratch-a-step-by-step-guide',
    image: '/images/blogs/banner_2x-13-1.webp',
  },
  {
    title: 'Complete Engineering Guide to Agentic AI Companies and Startups in 2026',
    href: '/blog/complete-engineering-guide-to-agentic-ai-companies-and-startups-in-2026',
    image: '/images/blogs/banner_1x-22.webp',
  },
  {
    title: 'Understanding a RAG Model: A Complete Beginner-to-Advanced Guide',
    href: '/blog/understanding-a-rag-model-a-complete-beginner-to-advanced-guide',
    image: '/images/blogs/banner_1x-50.webp',
  },
  {
    title: 'Key Drivers Behind Modern Enterprises Need Custom Generative AI Solutions',
    href: '/blog/key-drivers-behind-modern-enterprises-need-custom-generative-ai-solutions',
    image: '/images/blogs/banner_1x-51.webp',
  },
  {
    title: 'The Multi-Agent AI Revolution: Applications, Benefits, and Industry Trends',
    href: '/blog/the-multi-agent-ai-revolution-applications-benefits-and-industry-trends-spanyx-engineering',
    image: '/images/blogs/banner_1x-49.webp',
  },
  {
    title: 'Virtual Health Assistants: How AI Chatbots Are Transforming Modern Healthcare',
    href: '/blog/virtual-health-assistants-how-ai-chatbots-are-transforming-modern-healthcare-spanyx-engine',
    image: '/images/blogs/banner_1x-48.webp',
  },
];

const SERVICES_DROPDOWN_ITEMS = [
  { label: 'AI Agents', href: '/what-we-create/ai-agents' },
  { label: 'SaaS Platforms', href: '/what-we-create/saas-platforms' },
  { label: 'ERP Solutions', href: '/what-we-create/erp-solutions' },
  { label: 'Custom Software Development', href: '/what-we-create/business-websites' },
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

const REGIONAL_WELCOME_MESSAGES: Record<string, string> = {
  '/newyork': 'Hello, Welcome to SpanyX USA',
  '/london': 'Hello, Welcome to SpanyX UK',
  '/dubai': 'مرحباً بكم في SpanyX الإمارات',
  '/riyadh': 'مرحباً بكم في SpanyX السعودية',
  '/toronto': 'Bonjour, Welcome to SpanyX Canada',
  '/sydney': "G'day, Welcome to SpanyX Australia",
  '/berlin': 'Hallo, Willkommen bei SpanyX Deutschland',
};

const DEFAULT_NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'SpanyXAi', href: '/spanyx-ai' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'XSearch', href: '/xsearch' },
  { label: 'Career', href: '/careers' },
  { label: 'Case Studies', href: '/case-studies/airborne' },
  { label: 'Global Presence', href: '#global-presence' },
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

  // Check if current page is within what-we-create/ (excluding SpanyXAi pages)
  const isWhatWeCreate = Boolean(
    pathname?.startsWith('/what-we-create') &&
      !pathname?.startsWith('/what-we-create/ai-agents')
  );
  const isLandingPage = pathname === '/';
  const regionalWelcomeText = pathname
    ? REGIONAL_WELCOME_MESSAGES[pathname]
    : undefined;
  const navItems = isWhatWeCreate ? WHAT_WE_CREATE_NAV_ITEMS : DEFAULT_NAV_ITEMS;

  // Initial load welcome animation and smooth menu open/shrink sequence for landing page
  const [isWelcome, setIsWelcome] = useState(false);
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownMenuKey | null>(null);
  const [renderedDropdown, setRenderedDropdown] = useState<DropdownMenuKey | null>(null);
  const [showAiBlogs, setShowAiBlogs] = useState(false);
  const [hoveredPortfolioHref, setHoveredPortfolioHref] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const dropdownCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasUserInteracted = useRef(false);
  const isHoverExpandedRef = useRef(false);
  const navOpenedAtRef = useRef(0);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (activeDropdown) {
      setRenderedDropdown(activeDropdown);
    }
  }, [activeDropdown]);

  const openDropdownMenu = (key: DropdownMenuKey) => {
    if (dropdownCloseTimerRef.current) {
      clearTimeout(dropdownCloseTimerRef.current);
      dropdownCloseTimerRef.current = null;
    }
    setActiveDropdown((prev) => {
      if (prev !== key) setShowAiBlogs(false);
      return key;
    });
  };

  const cancelCloseDropdown = () => {
    if (dropdownCloseTimerRef.current) {
      clearTimeout(dropdownCloseTimerRef.current);
      dropdownCloseTimerRef.current = null;
    }
  };

  const megaMenus: Record<DropdownMenuKey, MegaMenuConfig> = {
    SpanyXAi: {
      primaryLink: { label: 'Explore AI Tech Solutions', href: '/what-we-create/ai-agents' },
      secondaryLink: { label: 'AI Knowledge Hub', href: '/blog' },
      ctaText: "See what's possible when AI empowers your enterprise.",
      ctaButtonLabel: "Let's Discuss AI",
      items: AI_MEGA_MENU_ITEMS.map((i) => ({ label: i.title, href: i.href })),
      insight: {
        image: '/images/blogs/banner_2x-13-1.webp',
        title: 'Engineering an AI Agent Platform from Scratch: A Step-by-Step Guide',
        href: '/blog/engineering-an-ai-agent-platform-from-scratch-a-step-by-step-guide',
      },
    },
    'AI Agents': {
      primaryLink: { label: 'Explore AI Tech Solutions', href: '/what-we-create/ai-agents' },
      secondaryLink: { label: 'AI Knowledge Hub', href: '/blog' },
      ctaText: "See what's possible when AI empowers your enterprise.",
      ctaButtonLabel: "Let's Discuss AI",
      items: AI_MEGA_MENU_ITEMS.map((i) => ({ label: i.title, href: i.href })),
      insight: {
        image: '/images/blogs/banner_2x-13-1.webp',
        title: 'Engineering an AI Agent Platform from Scratch: A Step-by-Step Guide',
        href: '/blog/engineering-an-ai-agent-platform-from-scratch-a-step-by-step-guide',
      },
    },
    About: {
      primaryLink: { label: 'About SPANYX', href: '/about' },
      secondaryLink: { label: 'Leadership & Team', href: '/about#team' },
      ctaText: 'Discover how SPANYX engineers dependable software and AI systems.',
      ctaButtonLabel: 'Talk to Our Team',
      items: ABOUT_DROPDOWN_ITEMS,
      insight: {
        image: '/images/blogs/banner_2x-19-1.webp',
        title: 'LLM SEO: How to Boost Your AI Citation and Visibility (Complete Guide)',
        href: '/blog/llm-seo-how-to-boost-your-ai-citation-and-visibility-spanyx-engineering-architecture-guide',
      },
    },
    Services: {
      primaryLink: { label: 'Explore All Services', href: '/services' },
      secondaryLink: { label: 'AI Knowledge Hub', href: '/blog' },
      ctaText: "See what's possible when custom software powers your business.",
      ctaButtonLabel: "Let's Discuss Your Project",
      items: SERVICES_DROPDOWN_ITEMS,
      insight: {
        image: '/images/blogs/banner_1x-51.webp',
        title: 'ERP Development Services: Intelligent, Scalable & AI-Enabled Systems',
        href: '/blog/erp-development-services-building-intelligent-scalable-and-ai-enabled-enterprise-solutions',
      },
    },
    Industries: {
      primaryLink: { label: 'Explore All 16 Industries', href: '/industries' },
      secondaryLink: { label: 'Our Services', href: '/services' },
      ctaText: 'Looking for software engineered around your industry workflows?',
      ctaButtonLabel: 'Book a Free Demo',
      items: INDUSTRIES_DROPDOWN_ITEMS,
      twoColumns: true,
      insight: {
        image: '/images/blogs/banner_1x-21-1.webp',
        title: 'Healthcare App Development: Secure & Scalable Digital Health Systems',
        href: '/blog/healthcare-app-development-building-secure-connected-and-scalable-digital-health-solutions',
      },
    },
    'Case Studies': {
      primaryLink: { label: 'Airborne Case Study', href: '/case-studies/airborne' },
      secondaryLink: { label: 'SpanyXAi', href: '/spanyx-ai' },
      ctaText: 'Explore proprietary AI platforms and custom digital systems engineered by SPANYX.',
      ctaButtonLabel: 'Talk to Our Team',
      items: PORTFOLIOS_DROPDOWN_ITEMS,
      insight: {
        image: '/images/case-studies/airborne.webp',
        title: 'Airborne: Affordable OpenAI Skydive Alternative for Mac & Windows',
        href: '/case-studies/airborne',
      },
    },
    'Global Presence': {
      primaryLink: { label: 'Explore All Services', href: '/services' },
      secondaryLink: { label: 'About SPANYX', href: '/about' },
      ctaText: 'Headquartered in India, partnering with businesses across global markets.',
      ctaButtonLabel: 'Start a Project',
      items: GLOBAL_PRESENCE_DROPDOWN_ITEMS,
      insight: {
        image: '/images/blogs/banner_2x-13-1.webp',
        title: 'Engineering an AI Agent Platform from Scratch: A Step-by-Step Guide',
        href: '/blog/engineering-an-ai-agent-platform-from-scratch-a-step-by-step-guide',
      },
    },
  };

  const scheduleCloseDropdown = (delayMs = 380) => {
    if (dropdownCloseTimerRef.current) clearTimeout(dropdownCloseTimerRef.current);
    dropdownCloseTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
      setShowAiBlogs(false);
      setHoveredPortfolioHref(null);
    }, delayMs);
  };

  useEffect(() => {
    if ((!isLandingPage && !regionalWelcomeText) || isHistoryPopRestoring()) return;

    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(max-width: 768px)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }

    hasUserInteracted.current = false;

    // Phase 1: Smoothly expand to show localized welcome greeting
    const t1 = setTimeout(() => {
      if (hasUserInteracted.current) return;
      setIsWelcome(true);
    }, 350);

    // On regional country pages, expand smoothly to greet in local language then return to compact Menu
    if (regionalWelcomeText) {
      const tEnd = setTimeout(() => {
        if (hasUserInteracted.current) return;
        setIsWelcome(false);
      }, 2900);
      return () => {
        clearTimeout(t1);
        clearTimeout(tEnd);
      };
    }

    // Phase 2: On main landing page, smoothly expand to the full open menu bar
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
  }, [isLandingPage, regionalWelcomeText, pathname]);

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
    const cityRoutes = ['/newyork', '/london', '/dubai', '/riyadh', '/toronto', '/sydney', '/berlin'];
    const activeFromPath = navItems.findIndex((item) => {
      if (item.href === '/') return pathname === '/';
      if (item.href === '#global-presence') {
        return cityRoutes.some((r) => pathname?.startsWith(r));
      }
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
      const targetItem = items[active] || items[0];
      const measuredW = targetItem.offsetWidth;
      const measuredH = targetItem.offsetHeight;
      if (!measuredW || !measuredH) return;

      W = measuredW;
      H = measuredH;
      Y = targetItem.offsetTop;

      copy.style.width = track.offsetWidth + 'px';
      copy.style.height = track.offsetHeight + 'px';
      lens.style.width = W + 'px';
      lens.style.height = H + 'px';
      lens.style.borderRadius = Math.min(W, H) * 0.48 + 'px';
      refr.style.inset = -M + 'px';

      buildMap();
      st.tx = st.x = targetItem.offsetLeft;
      render();
    }

    function selectItem(i: number, shouldTriggerNav = false) {
      active = i;
      const targetItem = items[i];
      if (targetItem && lens) {
        W = targetItem.offsetWidth || W;
        H = targetItem.offsetHeight || H;
        Y = targetItem.offsetTop;
        lens.style.width = W + 'px';
        lens.style.height = H + 'px';
        lens.style.borderRadius = Math.min(W, H) * 0.48 + 'px';
        buildMap();
      }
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
        const item = navItems[i];
        if (item.href === '#global-presence') {
          openDropdownMenu('Global Presence');
          return;
        }
        island?.classList.remove('open');
        if (item.href === '/') {
          const targetHome = getEffectiveHomeHref(pathname);
          if (targetHome === '/') clearRegionalHome();
          if (pathname === targetHome) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            router.push(targetHome);
          }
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
    isWelcome && regionalWelcomeText && 'is-regional-welcome',
    (isIntroOpen || isUserOpen || activeDropdown !== null) && 'open',
    activeDropdown !== null && 'has-mega',
    activeDropdown && megaMenus[activeDropdown]?.twoColumns && 'is-wide-mega',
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

  const islandContent = (
    <>
      {isMounted && (
        <div
          className={`island-mega-backdrop${activeDropdown ? ' is-visible' : ''}`}
          aria-hidden="true"
        />
      )}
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
            if (!isHoverExpandedRef.current && !isUserOpen && !isIntroOpen && !activeDropdown) {
              navOpenedAtRef.current = performance.now();
            }
            isHoverExpandedRef.current = true;
            if (isWelcome) setIsWelcome(false);
            if (isIntroOpen) setIsIntroOpen(false);
            if (dropdownCloseTimerRef.current) {
              clearTimeout(dropdownCloseTimerRef.current);
              dropdownCloseTimerRef.current = null;
            }
          }}
          onMouseLeave={() => {
            isHoverExpandedRef.current = false;
            scheduleCloseDropdown();
          }}
        >
          <div className="face" aria-hidden="true">
            <span className={labelClass}>{collapsedLabel}</span>
            <span className={welcomeLabelClass}>
              {regionalWelcomeText || 'WELCOME TO SPANYX'}
            </span>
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
                    (item.label === 'SpanyXAi' ||
                      item.label === 'About' ||
                      item.label === 'Services' ||
                      item.label === 'Industries' ||
                      item.label === 'Case Studies' ||
                      item.label === 'Global Presence')
                      ? item.label
                      : isWhatWeCreate && item.label === 'AI Agents'
                        ? 'AI Agents'
                        : null;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onMouseEnter={() => {
                        if (performance.now() - navOpenedAtRef.current < 380) {
                          return;
                        }
                        if (dropdownKey) {
                          openDropdownMenu(dropdownKey);
                        } else {
                          scheduleCloseDropdown(160);
                        }
                      }}
                      onMouseMove={() => {
                        if (performance.now() - navOpenedAtRef.current < 380) {
                          return;
                        }
                        if (dropdownKey && activeDropdown !== dropdownKey) {
                          openDropdownMenu(dropdownKey);
                        }
                      }}
                      onFocus={() => {
                        if (dropdownKey) openDropdownMenu(dropdownKey);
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

            <Link
              href="/blog"
              className="cta"
              title="Read SPANYX Blog"
              onClick={() => {
                setIsUserOpen(false);
                setIsIntroOpen(false);
                setActiveDropdown(null);
              }}
            >
              Blog
            </Link>

            <a
              href={SPANYX_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="island-whatsapp-btn"
              aria-label={`Chat on WhatsApp (${SPANYX_WHATSAPP_NUMBER})`}
              title={`Chat on WhatsApp (${SPANYX_WHATSAPP_NUMBER})`}
              onClick={() => {
                setIsUserOpen(false);
                setIsIntroOpen(false);
                setActiveDropdown(null);
              }}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.86 11.86 0 0 0 5.75 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44Zm-8.46 18.33h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.51-5.28c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 6.99c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
              </svg>
            </a>
          </div>

          {/* Expanded Dynamic Island Drawer (Inside the same black island) */}
          <div
            className="island-mega-drawer"
            role="menu"
            aria-label={renderedDropdown ? `${renderedDropdown} Menu` : undefined}
            aria-hidden={!activeDropdown}
            onMouseEnter={cancelCloseDropdown}
          >
            {renderedDropdown && megaMenus[renderedDropdown] && (
              <div className="island-ai-mega-grid">
                {/* Left Column: Explore Links + Dark CTA Box */}
                <div className="island-ai-col-left">
                  <div className="island-ai-top-links">
                    <Link
                      href={megaMenus[renderedDropdown].primaryLink.href}
                      role="menuitem"
                      className={`island-ai-primary-link${
                        showAiBlogs &&
                        megaMenus[renderedDropdown].secondaryLink.label === 'AI Knowledge Hub'
                          ? ' is-muted'
                          : ''
                      }`}
                      onMouseEnter={() => setShowAiBlogs(false)}
                      onFocus={() => setShowAiBlogs(false)}
                      onClick={() => {
                        setActiveDropdown(null);
                        setShowAiBlogs(false);
                      }}
                    >
                      <span>{megaMenus[renderedDropdown].primaryLink.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                    <Link
                      href={megaMenus[renderedDropdown].secondaryLink.href}
                      role="menuitem"
                      className={`island-ai-secondary-link${
                        showAiBlogs &&
                        megaMenus[renderedDropdown].secondaryLink.label === 'AI Knowledge Hub'
                          ? ' is-active'
                          : ''
                      }`}
                      onMouseEnter={() => {
                        if (megaMenus[renderedDropdown].secondaryLink.label === 'AI Knowledge Hub') {
                          setShowAiBlogs(true);
                        }
                      }}
                      onFocus={() => {
                        if (megaMenus[renderedDropdown].secondaryLink.label === 'AI Knowledge Hub') {
                          setShowAiBlogs(true);
                        }
                      }}
                      onClick={() => {
                        setActiveDropdown(null);
                        setShowAiBlogs(false);
                      }}
                    >
                      <span>{megaMenus[renderedDropdown].secondaryLink.label}</span>
                      {megaMenus[renderedDropdown].secondaryLink.label === 'AI Knowledge Hub' && (
                        <span aria-hidden="true">→</span>
                      )}
                    </Link>
                  </div>

                  <div className="island-ai-cta-box">
                    <p className="island-ai-cta-text">
                      {megaMenus[renderedDropdown].ctaText}
                    </p>
                    <button
                      type="button"
                      className="island-ai-cta-btn"
                      onClick={(e) => {
                        setActiveDropdown(null);
                        setShowAiBlogs(false);
                        setIsUserOpen(false);
                        onOpenContact?.(e.currentTarget);
                      }}
                    >
                      {megaMenus[renderedDropdown].ctaButtonLabel}
                    </button>
                  </div>
                </div>

                {/* Middle Column: Category Links or Recommended AI Blogs */}
                {showAiBlogs &&
                megaMenus[renderedDropdown].secondaryLink.label === 'AI Knowledge Hub' ? (
                  <div className="island-ai-col-mid is-blogs">
                    <div className="island-ai-blogs-header">
                      <span className="island-ai-blogs-heading">RECOMMENDED AI BLOGS</span>
                      <Link
                        href="/blog"
                        className="island-ai-blogs-viewall"
                        onClick={() => {
                          setActiveDropdown(null);
                          setShowAiBlogs(false);
                          setIsUserOpen(false);
                          setIsIntroOpen(false);
                        }}
                      >
                        <span>View All AI Blogs</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                    <div className="island-ai-blogs-list">
                      {RECOMMENDED_AI_BLOGS.map((blog) => (
                        <Link
                          key={blog.href}
                          href={blog.href}
                          role="menuitem"
                          className="island-ai-blog-row"
                          onClick={() => {
                            setActiveDropdown(null);
                            setShowAiBlogs(false);
                            setIsUserOpen(false);
                            setIsIntroOpen(false);
                          }}
                        >
                          <img
                            src={blog.image}
                            alt={blog.title}
                            className="island-ai-blog-thumb"
                            width={88}
                            height={52}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="island-ai-blog-title">{blog.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div
                    className={`island-ai-col-mid${
                      megaMenus[renderedDropdown].twoColumns ? ' is-2col' : ''
                    }`}
                  >
                    {megaMenus[renderedDropdown].items.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        role="menuitem"
                        className={`island-ai-service-link${
                          pathname === sub.href ? ' is-active' : ''
                        }`}
                        onMouseEnter={() => {
                          if (renderedDropdown === 'Case Studies') {
                            setHoveredPortfolioHref(sub.href);
                          }
                        }}
                        onClick={() => {
                          setActiveDropdown(null);
                          setShowAiBlogs(false);
                          setHoveredPortfolioHref(null);
                          setIsUserOpen(false);
                          setIsIntroOpen(false);
                        }}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}

                {/* Right Column: Featured Insight */}
                {(() => {
                  const activeInsight =
                    renderedDropdown === 'Case Studies'
                      ? PORTFOLIO_INSIGHTS[
                          hoveredPortfolioHref && PORTFOLIO_INSIGHTS[hoveredPortfolioHref]
                            ? hoveredPortfolioHref
                            : '/case-studies/airborne'
                        ]
                      : (megaMenus[renderedDropdown].insight as {
                          image: string;
                          title: string;
                          href: string;
                          contain?: boolean;
                        });
                  return (
                    <div className="island-ai-col-right">
                      <p className="island-ai-insight-label">Featured Insight</p>
                      <Link
                        href={activeInsight.href}
                        className="island-ai-insight-card"
                        onClick={() => {
                          setActiveDropdown(null);
                          setHoveredPortfolioHref(null);
                        }}
                      >
                        <div
                          className={`island-ai-insight-img-wrap${
                            activeInsight.contain ? ' is-contain' : ''
                          }`}
                        >
                          <img
                            src={activeInsight.image}
                            alt={activeInsight.title}
                            width={400}
                            height={225}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <p className="island-ai-insight-title">
                          {activeInsight.title}
                        </p>
                        <span className="island-ai-insight-link">
                          Read Full Article →
                        </span>
                      </Link>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );

  if (isMounted && typeof document !== 'undefined') {
    return createPortal(islandContent, document.body);
  }

  return islandContent;
}
