export interface ServiceListingItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  webpImage: string;
  mobileImage?: string;
  video?: string;
  mobileVideo?: string;
  href: string;
}

export const SERVICES_LIST: ServiceListingItem[] = [
  {
    id: 'ai-agents',
    slug: 'ai-agents',
    title: 'AI Agents',
    subtitle: 'Autonomous AI agents and LLM workflows that connect directly to your CRM, ERP, and documents.',
    image: '/images/services/ai-poster.webp',
    webpImage: '/images/services/ai-poster.webp',
    mobileImage: '/images/services/ai-poster-mob.webp',
    video: '/videos/ai.mp4',
    mobileVideo: '/videos/ai-mob.mp4',
    href: '/what-we-create/ai-agents',
  },
  {
    id: 'saas-platforms',
    slug: 'saas-platforms',
    title: 'SaaS Platforms',
    subtitle: 'Multi-tenant SaaS platforms built to launch fast, manage subscriptions, and scale globally.',
    image: '/images/services/saas-poster.webp',
    webpImage: '/images/services/saas-poster.webp',
    mobileImage: '/images/services/saas-poster-mob.webp',
    video: '/videos/saas.mp4',
    mobileVideo: '/videos/saas-mob.mp4',
    href: '/what-we-create/saas-platforms',
  },
  {
    id: 'scroll-driven-animations',
    slug: 'scroll-driven-animations',
    title: 'Scroll-Driven Animations',
    subtitle: 'High-frame-rate GSAP and WebGL2 scroll storytelling engineered for product launches.',
    image: '/images/services/scroll-poster.webp',
    webpImage: '/images/services/scroll-poster.webp',
    mobileImage: '/images/services/scroll-poster-mob.webp',
    video: '/videos/scroll.mp4',
    mobileVideo: '/videos/scroll-mob.mp4',
    href: '/what-we-create/scroll-driven-animations',
  },
  {
    id: 'erp-solutions',
    slug: 'erp-solutions',
    title: 'ERP Solutions',
    subtitle: 'Custom cloud ERP uniting inventory, procurement, finance, HR, and approvals in one system.',
    image: '/images/services/ltcc.webp',
    webpImage: '/images/services/ltcc.webp',
    href: '/what-we-create/erp-solutions',
  },
  {
    id: 'business-websites',
    slug: 'business-websites',
    title: 'Custom Software Development',
    subtitle: 'Fast, SEO-engineered corporate websites built to earn trust and convert B2B enquiries.',
    image: '/images/services/we.webp',
    webpImage: '/images/services/we.webp',
    href: '/what-we-create/business-websites',
  },
  {
    id: 'brand-portfolio-websites',
    slug: 'brand-portfolio-websites',
    title: 'Brand & Portfolio Websites',
    subtitle: 'Editorial brand and portfolio websites with sharp galleries and zero layout shift.',
    image: '/images/services/brand.jpeg',
    webpImage: '/images/services/brand.webp',
    href: '/what-we-create/brand-portfolio-websites',
  },
  {
    id: 'web-applications',
    slug: 'web-applications',
    title: 'Web Applications',
    subtitle: 'Full-stack web applications, client portals, and booking engines with full IP ownership.',
    image: '/images/services/WEBAPPS.jpeg',
    webpImage: '/images/services/WEBAPPS.webp',
    href: '/what-we-create/web-applications',
  },
  {
    id: 'trading-fintech-platforms',
    slug: 'trading-fintech-platforms',
    title: 'Trading & FinTech Platforms',
    subtitle: 'Low-latency trading terminals, WebSocket market feeds, and double-entry FinTech platforms.',
    image: '/images/services/trading.webp',
    webpImage: '/images/services/trading.webp',
    href: '/what-we-create/trading-fintech-platforms',
  },
];
