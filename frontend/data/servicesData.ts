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
    subtitle: 'Smart AI assistants and automated workflows that handle repetitive tasks, answer customer questions, and save your team hours every day.',
    image: '/images/services/ai-poster.png',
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
    subtitle: 'Scalable subscription software built with multi-tenant team workspaces, automated billing, and interactive cloud dashboards.',
    image: '/images/services/saas-poster.png',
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
    subtitle: 'Interactive, engaging visual storytelling that moves as visitors scroll, showcasing your products and features in a memorable way.',
    image: '/images/services/scroll-poster.png',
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
    subtitle: 'Tailored management platforms that connect your daily operations, inventory, client billing, and team workflows in one unified system.',
    image: '/images/services/ltcc.png',
    webpImage: '/images/services/ltcc.webp',
    href: '/what-we-create/erp-solutions',
  },
  {
    id: 'business-websites',
    slug: 'business-websites',
    title: 'Business Websites',
    subtitle: 'Professional corporate websites designed to build trust, present your business clearly, and turn visitors into qualified inquiries.',
    image: '/images/services/we.png',
    webpImage: '/images/services/we.webp',
    href: '/what-we-create/business-websites',
  },
  {
    id: 'brand-portfolio-websites',
    slug: 'brand-portfolio-websites',
    title: 'Brand & Portfolio Websites',
    subtitle: 'Distinctive digital portfolios crafted with clean media galleries and custom layouts to put your best work and creative story front and center.',
    image: '/images/services/brand.jpeg',
    webpImage: '/images/services/brand.webp',
    href: '/what-we-create/brand-portfolio-websites',
  },
  {
    id: 'web-applications',
    slug: 'web-applications',
    title: 'Web Applications',
    subtitle: 'Custom web apps and secure client portals built with intuitive dashboards, real-time data, and protected user accounts.',
    image: '/images/services/WEBAPPS.jpeg',
    webpImage: '/images/services/WEBAPPS.webp',
    href: '/what-we-create/web-applications',
  },
  {
    id: 'trading-fintech-platforms',
    slug: 'trading-fintech-platforms',
    title: 'Trading & FinTech Platforms',
    subtitle: 'Modern financial dashboards and trading platforms built with live market data, clear interactive charts, and secure transaction workflows.',
    image: '/images/services/trading.png',
    webpImage: '/images/services/trading.webp',
    href: '/what-we-create/trading-fintech-platforms',
  },
];
