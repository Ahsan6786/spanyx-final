import type { Metadata } from 'next';
import AboutPageContent from '@/components/AboutPageContent';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: {
    absolute: 'About SPANYX | Global Software Engineering Team',
  },
  description:
    'Meet the engineering team behind SPANYX—headquartered in Pune, India and building custom ERP, SaaS, AI and web platforms for businesses worldwide.',
  alternates: {
    canonical: `${SITE_CONFIG.domain}/about`,
  },
  openGraph: {
    title: 'About SPANYX | Global Software Engineering Team',
    description:
      'Meet the engineering team behind SPANYX—headquartered in Pune, India and building custom ERP, SaaS, AI and web platforms for businesses worldwide.',
    url: `${SITE_CONFIG.domain}/about`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/hero/long1.webp',
        width: 1200,
        height: 630,
        alt: 'About SPANYX — Global Software Engineering Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About SPANYX | Global Software Engineering Team',
    description:
      'Meet the engineering team behind SPANYX—headquartered in Pune, India and building custom ERP, SaaS, AI and web platforms for businesses worldwide.',
    images: ['/images/hero/long1.webp'],
  },
};

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'About Us', url: '/about' },
  ]);

  const aboutPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${SITE_CONFIG.domain}/about/#webpage`,
    url: `${SITE_CONFIG.domain}/about`,
    name: 'About Spanyx — Engineering Team & Digital Vision',
    description:
      'Learn how Spanyx builds scalable, resilient software platforms, enterprise applications, and AI integrations designed for measurable business impact.',
    mainEntity: {
      '@id': `${SITE_CONFIG.domain}/#organization`,
    },
  };

  const personSchemas = [
    { name: 'Shiv Sutar', url: `${SITE_CONFIG.domain}/about#team` },
    { name: 'Poonam Bhosale', url: `${SITE_CONFIG.domain}/about#team` },
    { name: 'Ahsan Imam Khan', url: `${SITE_CONFIG.domain}/about#team` },
  ].map((member) => ({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: member.name,
    url: member.url,
    worksFor: {
      '@id': `${SITE_CONFIG.domain}/#organization`,
    },
  }));

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, aboutPageSchema, ...personSchemas]} />
      <AboutPageContent />
    </>
  );
}
