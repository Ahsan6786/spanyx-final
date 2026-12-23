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
    subtitle: 'Enterprise AI agent development and autonomous LLM workflows for RAG knowledge search, document extraction, support copilots, and CRM/ERP synchronization.',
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
    subtitle: 'Multi-tenant B2B SaaS product engineering with isolated team workspaces, Razorpay/Stripe subscription billing, RBAC security, and scalable cloud APIs.',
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
    subtitle: 'GPU-accelerated GSAP ScrollTrigger and WebGL2 product storytelling websites engineered for 60fps interactive launches and high visitor engagement.',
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
    subtitle: 'Custom ERP software development in India uniting GST/e-invoicing, inventory, procurement, payroll, and Tally/SAP sync inside one cloud platform.',
    image: '/images/services/ltcc.png',
    webpImage: '/images/services/ltcc.webp',
    href: '/what-we-create/erp-solutions',
  },
  {
    id: 'business-websites',
    slug: 'business-websites',
    title: 'Business Websites',
    subtitle: 'SEO-engineered Next.js corporate websites built for Core Web Vitals speed, structured schema, B2B credibility, and qualified lead conversion.',
    image: '/images/services/we.png',
    webpImage: '/images/services/we.webp',
    href: '/what-we-create/business-websites',
  },
  {
    id: 'brand-portfolio-websites',
    slug: 'brand-portfolio-websites',
    title: 'Brand & Portfolio Websites',
    subtitle: 'Bespoke brand and architectural portfolio websites with editorial typography, fast AVIF/WebP media galleries, and custom motion craft.',
    image: '/images/services/brand.jpeg',
    webpImage: '/images/services/brand.webp',
    href: '/what-we-create/brand-portfolio-websites',
  },
  {
    id: 'web-applications',
    slug: 'web-applications',
    title: 'Web Applications',
    subtitle: 'Full-stack custom web applications, client portals, and booking platforms built with Next.js, Node.js, PostgreSQL, and real-time APIs.',
    image: '/images/services/WEBAPPS.jpeg',
    webpImage: '/images/services/WEBAPPS.webp',
    href: '/what-we-create/web-applications',
  },
  {
    id: 'trading-fintech-platforms',
    slug: 'trading-fintech-platforms',
    title: 'Trading & FinTech Platforms',
    subtitle: 'Low-latency FinTech dashboards, OMS/RMS trading interfaces, WebSocket market feeds, and UPI/Razorpay payment rails with audit-ready ledgers.',
    image: '/images/services/trading.png',
    webpImage: '/images/services/trading.webp',
    href: '/what-we-create/trading-fintech-platforms',
  },
];
