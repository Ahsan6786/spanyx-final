import type { Metadata } from 'next';
import ServicesPageContent from '@/components/ServicesPageContent';
import { SERVICES_LIST } from '@/data/servicesData';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: {
    absolute: 'Software & AI Development Services | Spanyx',
  },
  description:
    'AI agents, SaaS, ERP, websites, web apps and FinTech platforms designed and built by Spanyx for businesses across Asia, the GCC, the Middle East, Europe and North America.',
  alternates: {
    canonical: `${SITE_CONFIG.domain}/services`,
  },
  openGraph: {
    title: 'Software & AI Development Services | Spanyx',
    description:
      'AI agents, SaaS, ERP, websites, web apps and FinTech platforms designed and built by Spanyx for businesses across Asia, the GCC, the Middle East, Europe and North America.',
    url: `${SITE_CONFIG.domain}/services`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/hero/long1.webp',
        width: 1200,
        height: 630,
        alt: 'Software & AI Development Services — SPANYX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software & AI Development Services | Spanyx',
    description:
      'AI agents, SaaS, ERP, websites, web apps and FinTech platforms designed and built by Spanyx for businesses across Asia, the GCC, the Middle East, Europe and North America.',
    images: ['/images/hero/long1.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ServicesPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
  ]);

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_CONFIG.domain}/services/#webpage`,
    url: `${SITE_CONFIG.domain}/services`,
    name: 'Services & Engineering Capabilities — SPANYX',
    description:
      'Explore SPANYX software engineering capabilities: Autonomous AI Agents, SaaS Platforms, ERP Solutions, Business Websites, Scroll-Driven Animations, Brand Portfolios, Web Apps, and FinTech Platforms.',
    isPartOf: {
      '@id': `${SITE_CONFIG.domain}/#website`,
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: SERVICES_LIST.map((srv, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: srv.title,
        url: `${SITE_CONFIG.domain}${srv.href}`,
      })),
    },
  };

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, collectionSchema]} />
      <ServicesPageContent />
    </>
  );
}
