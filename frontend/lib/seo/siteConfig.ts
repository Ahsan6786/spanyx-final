export const SITE_CONFIG = {
  name: 'SPANYX',
  alternateName: 'Spanyx',
  legalName: 'SPANYX',
  domain: 'https://spanyx.in',
  tagline: 'Custom Software Development Company',
  description:
    'SPANYX builds custom software, enterprise ERP systems, SaaS platforms, and AI agents for businesses worldwide, engineered from Pune, India.',
  email: 'spanyx.ai@gmail.com',
  logoUrl: 'https://spanyx.in/logos/spanyx-final-logo-done.png',
  defaultOgImage: 'https://spanyx.in/images/hero/long1.webp',
  themeColor: '#ffffff',
  locale: 'en_US',
  address: {
    city: 'Pune',
    country: 'India',
  },
} as const;

/**
 * Complete 9-page international hreflang group (Global x-default + 8 target markets).
 */
export const HREFLANG_ALTERNATES: Record<string, string> = {
  'x-default': `${SITE_CONFIG.domain}/`,
  en: `${SITE_CONFIG.domain}/`,
  'en-US': `${SITE_CONFIG.domain}/newyork`,
  'en-GB': `${SITE_CONFIG.domain}/london`,
  'en-AE': `${SITE_CONFIG.domain}/dubai`,
  'en-SA': `${SITE_CONFIG.domain}/riyadh`,
  'en-CA': `${SITE_CONFIG.domain}/toronto`,
  'en-AU': `${SITE_CONFIG.domain}/sydney`,
  'en-DE': `${SITE_CONFIG.domain}/berlin`,
  'en-IN': SITE_CONFIG.domain,
};
