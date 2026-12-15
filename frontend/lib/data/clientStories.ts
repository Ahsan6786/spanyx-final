import { SHOWCASE_CATEGORIES } from '@/data/whatWeCreateData';
import { INDUSTRIES_SUMMARY } from '@/data/industriesSummary';

export type ClientStoryVideo = {
  src: string;
  poster: string;
  captions: string;
  duration: string;
  transcript?: Array<{ time: string; speaker?: string; text: string }>;
};

export type ClientStoryStat = {
  value: string;
  label: string;
};

export type ClientStory = {
  slug: string;
  client: string;
  role?: string;
  company: string;
  logo?: string;
  photo?: string;
  cover: string;
  video?: ClientStoryVideo;
  quote?: string;
  headlineResult: string;
  stats: ClientStoryStat[];
  challenge: string;
  solution: string;
  result: string;
  stack: string[];
  serviceSlug: string;
  industrySlug: string;
  featured?: boolean;
  permission: boolean;
  publishedAt: string;
};

export type MosaicTileType = 'photo' | 'logo' | 'screenshot' | 'video' | 'cta' | 'brand';

export type MosaicTile = {
  id: string;
  column: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  type: MosaicTileType;
  image?: string;
  mobileImage?: string;
  videoSrc?: string;
  poster?: string;
  alt: string;
  storySlug?: string;
  href?: string;
  label?: string;
  resultLabel?: string;
  tint?: string;
  priority?: boolean;
  showOnMobile?: boolean;
};

/**
 * SPANYX Brand & Pastel Tint Palette (all >= 4.5:1 contrast with #14213d dark navy)
 * Primary blues sampled from /logos/logo.png: #0053fc, #0095fc
 */
export const MOSAIC_TINTS = {
  spanyxBlue: '#0053fc', // Use white text (#ffffff, contrast ~5.9:1)
  spanyxDeep: '#0a2259', // Use white text (#ffffff)
  sky: '#dff0fe', // Soft sky blue
  mint: '#dcf5ea', // Soft mint
  butter: '#fdf3d1', // Soft butter
  lavender: '#e8e4fc', // Soft lavender
  ice: '#eaf2ff', // Brand tint ice
} as const;

/**
 * Real Client Stories.
 * Intentionally empty until verified client stories with explicit permission are supplied.
 * Never seed fake clients, quotes, logos, or metrics.
 */
export const CLIENT_STORIES: ClientStory[] = [];

/**
 * Verified aggregate stats.
 * Returns only stats backed by permitted real stories (hidden in UI if < 2).
 */
export function getVerifiedImpactStats(): ClientStoryStat[] {
  const permitted = CLIENT_STORIES.filter((s) => s.permission);
  if (permitted.length < 2) return [];
  const collected: ClientStoryStat[] = [];
  for (const story of permitted) {
    for (const stat of story.stats) {
      if (collected.length < 4) collected.push(stat);
    }
  }
  return collected.length >= 2 ? collected : [];
}

export function getPermittedStories(): ClientStory[] {
  return CLIENT_STORIES.filter((s) => s.permission);
}

export function getStoryBySlug(slug: string): ClientStory | undefined {
  return CLIENT_STORIES.find((s) => s.slug === slug && s.permission);
}

export function getRelatedStories(currentSlug: string, limit = 3): ClientStory[] {
  const permitted = getPermittedStories().filter((s) => s.slug !== currentSlug);
  return permitted.slice(0, limit);
}

export const SERVICE_FILTER_OPTIONS = SHOWCASE_CATEGORIES.map((c) => ({
  slug: c.slug,
  label: c.title,
}));

export const INDUSTRY_FILTER_OPTIONS = INDUSTRIES_SUMMARY.map((i) => ({
  slug: i.slug,
  label: i.name,
}));

export function getServiceLabel(slug: string): string {
  return SERVICE_FILTER_OPTIONS.find((s) => s.slug === slug)?.label || slug;
}

export function getIndustryLabel(slug: string): string {
  return INDUSTRY_FILTER_OPTIONS.find((i) => i.slug === slug)?.label || slug;
}

/**
 * 7-Column Mosaic Tiles (5, 4, 4, 4, 4, 4, 5 = 30 tiles).
 * Populated ONLY with real SPANYX project screenshots, real SPANYX team photos,
 * plain brand-tinted tiles with the SPANYX mark, and 1 "Your story could be here" CTA tile.
 * Arranged so no two adjacent tiles share the same type.
 */
export const MOSAIC_TILES: MosaicTile[] = [
  // Column 0 (5 tiles) — outer left
  {
    id: 'c0-0',
    column: 0,
    type: 'screenshot',
    image: '/images/services/ai-mockk.webp',
    alt: 'SPANYX AI Agent Workflow Interface',
    href: '/what-we-create/ai-agents',
    label: 'AI Agents',
    resultLabel: 'Autonomous LLM Workflows',
    priority: true,
    showOnMobile: true,
  },
  {
    id: 'c0-1',
    column: 0,
    type: 'brand',
    tint: MOSAIC_TINTS.sky,
    alt: '',
  },
  {
    id: 'c0-2',
    column: 0,
    type: 'photo',
    image: '/images/team/ahsan-imam-khan.webp',
    alt: 'Ahsan Imam Khan — SPANYX Engineering',
    href: '/about#team',
    label: 'SPANYX Team',
    resultLabel: 'Engineering Leadership',
    showOnMobile: true,
  },
  {
    id: 'c0-3',
    column: 0,
    type: 'video',
    videoSrc: '/videos/saas.mp4',
    poster: '/images/services/saas-poster.webp',
    mobileImage: '/images/services/saas-poster-mob.webp',
    alt: 'SPANYX Multi-Tenant SaaS Platform Preview',
    href: '/what-we-create/saas-platforms',
    label: 'SaaS Platforms',
    resultLabel: 'Multi-Tenant Architecture',
  },
  {
    id: 'c0-4',
    column: 0,
    type: 'brand',
    tint: MOSAIC_TINTS.mint,
    alt: '',
  },

  // Column 1 (4 tiles)
  {
    id: 'c1-0',
    column: 1,
    type: 'brand',
    tint: MOSAIC_TINTS.lavender,
    alt: '',
    priority: true,
  },
  {
    id: 'c1-1',
    column: 1,
    type: 'video',
    videoSrc: '/videos/ai.mp4',
    poster: '/images/services/ai-poster.webp',
    mobileImage: '/images/services/ai-poster-mob.webp',
    alt: 'SPANYX AI Agent System Preview',
    href: '/what-we-create/ai-agents',
    label: 'XSearch & AI',
    resultLabel: 'Intelligent Retrieval',
    priority: true,
    showOnMobile: true,
  },
  {
    id: 'c1-2',
    column: 1,
    type: 'screenshot',
    image: '/images/services/trading-768.webp',
    alt: 'SPANYX FinTech & Trading Platform Interface',
    href: '/what-we-create/trading-fintech-platforms',
    label: 'FinTech Systems',
    resultLabel: 'Real-Time Market Clarity',
    showOnMobile: true,
  },
  {
    id: 'c1-3',
    column: 1,
    type: 'brand',
    tint: MOSAIC_TINTS.butter,
    alt: '',
  },

  // Column 2 (4 tiles)
  {
    id: 'c2-0',
    column: 2,
    type: 'photo',
    image: '/images/team/poonam-bhosale.webp',
    alt: 'Poonam Bhosale — SPANYX Team',
    href: '/about#team',
    label: 'SPANYX Team',
    resultLabel: 'Product & Design',
    priority: true,
    showOnMobile: true,
  },
  {
    id: 'c2-1',
    column: 2,
    type: 'screenshot',
    image: '/images/services/ltcc-768.webp',
    alt: 'SPANYX Enterprise Web Platform Showcase',
    href: '/what-we-create/web-applications',
    label: 'Web Applications',
    resultLabel: 'Full-Stack Engineering',
    showOnMobile: true,
  },
  {
    id: 'c2-2',
    column: 2,
    type: 'brand',
    tint: MOSAIC_TINTS.spanyxBlue,
    alt: '',
  },
  {
    id: 'c2-3',
    column: 2,
    type: 'video',
    videoSrc: '/videos/scroll.mp4',
    poster: '/images/services/scroll-poster.webp',
    mobileImage: '/images/services/scroll-poster-mob.webp',
    alt: 'SPANYX Scroll-Driven Animation Preview',
    href: '/what-we-create/scroll-driven-animations',
    label: 'Scroll Animations',
    resultLabel: '60fps Storytelling',
  },

  // Column 3 (4 tiles) — center column
  {
    id: 'c3-0',
    column: 3,
    type: 'screenshot',
    image: '/images/services/WEBAPPS-768.webp',
    alt: 'SPANYX Custom Web Application Architecture',
    href: '/what-we-create/web-applications',
    label: 'Web Platforms',
    resultLabel: 'Built for Production',
    priority: true,
  },
  {
    id: 'c3-1',
    column: 3,
    type: 'cta',
    tint: MOSAIC_TINTS.ice,
    alt: 'Your story could be here — Start a project with SPANYX',
    href: '/contact',
    label: 'Your story could be here',
    resultLabel: 'Start a project →',
    showOnMobile: true,
  },
  {
    id: 'c3-2',
    column: 3,
    type: 'video',
    videoSrc: '/videos/business-vid.mp4',
    poster: '/images/services/business-vid-poster.webp',
    mobileImage: '/images/services/business-vid-poster-mob.webp',
    alt: 'SPANYX High-Conversion Business Website Preview',
    href: '/what-we-create/business-websites',
    label: 'Business Websites',
    resultLabel: 'Mobile-First Conversion',
  },
  {
    id: 'c3-3',
    column: 3,
    type: 'brand',
    tint: MOSAIC_TINTS.sky,
    alt: '',
  },

  // Column 4 (4 tiles)
  {
    id: 'c4-0',
    column: 4,
    type: 'brand',
    tint: MOSAIC_TINTS.mint,
    alt: '',
    priority: true,
  },
  {
    id: 'c4-1',
    column: 4,
    type: 'screenshot',
    image: '/images/services/brand-768.webp',
    alt: 'SPANYX Brand & Portfolio Website Design',
    href: '/what-we-create/brand-portfolio-websites',
    label: 'Brand Websites',
    resultLabel: 'Editorial Identity',
    showOnMobile: true,
  },
  {
    id: 'c4-2',
    column: 4,
    type: 'photo',
    image: '/images/team/shiv-sutar.webp',
    alt: 'Shiv Sutar — SPANYX Team',
    href: '/about#team',
    label: 'SPANYX Team',
    resultLabel: 'Software Engineering',
  },
  {
    id: 'c4-3',
    column: 4,
    type: 'screenshot',
    image: '/images/services/erp-mob.webp',
    alt: 'SPANYX Enterprise ERP Solution Interface',
    href: '/what-we-create/erp-solutions',
    label: 'ERP Solutions',
    resultLabel: 'Unified Operations',
  },

  // Column 5 (4 tiles)
  {
    id: 'c5-0',
    column: 5,
    type: 'video',
    videoSrc: '/videos/crypto.mp4',
    poster: '/images/services/crypto-poster.webp',
    mobileImage: '/images/services/crypto-poster-mob.webp',
    alt: 'SPANYX Trading Interface Preview',
    href: '/what-we-create/trading-fintech-platforms',
    label: 'FinTech Platforms',
    resultLabel: 'Low-Latency Execution',
  },
  {
    id: 'c5-1',
    column: 5,
    type: 'brand',
    tint: MOSAIC_TINTS.butter,
    alt: '',
  },
  {
    id: 'c5-2',
    column: 5,
    type: 'screenshot',
    image: '/images/services/scroll-showcase.webp',
    alt: 'SPANYX Interactive Scroll Showcase',
    href: '/what-we-create/scroll-driven-animations',
    label: 'Scroll Showcase',
    resultLabel: 'Interactive Motion',
  },
  {
    id: 'c5-3',
    column: 5,
    type: 'brand',
    tint: MOSAIC_TINTS.lavender,
    alt: '',
  },

  // Column 6 (5 tiles) — outer right
  {
    id: 'c6-0',
    column: 6,
    type: 'screenshot',
    image: '/images/services/we-768.webp',
    alt: 'SPANYX Custom Software Architecture',
    href: '/services',
    label: 'SPANYX Services',
    resultLabel: 'End-to-End Delivery',
  },
  {
    id: 'c6-1',
    column: 6,
    type: 'brand',
    tint: MOSAIC_TINTS.spanyxDeep,
    alt: '',
  },
  {
    id: 'c6-2',
    column: 6,
    type: 'screenshot',
    image: '/images/services/web-app-mob.webp',
    alt: 'SPANYX Mobile-Ready Web Application',
    href: '/what-we-create/web-applications',
    label: 'Web Apps',
    resultLabel: 'Responsive Architecture',
  },
  {
    id: 'c6-3',
    column: 6,
    type: 'brand',
    tint: MOSAIC_TINTS.sky,
    alt: '',
  },
  {
    id: 'c6-4',
    column: 6,
    type: 'screenshot',
    image: '/images/services/cards.webp',
    alt: 'SPANYX UI Component System',
    href: '/services',
    label: 'Design Systems',
    resultLabel: 'Precision Craft',
  },
];
