import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  INDUSTRIES_DATA,
  getIndustryBySlug,
} from '@/data/industriesData';
import IndustryDetailPage from '@/components/IndustryDetailPage';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo/schema';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const INDUSTRY_SEO_MAP: Record<
  string,
  {
    title: string;
    description: string;
    keywords: string[];
    serviceType: string;
  }
> = {
  'real-estate': {
    title: 'Real Estate Software Development | SPANYX',
    description:
      'Real estate software development for property portals, broker CRMs, MLS/IDX workflows, digital leases, and automated portfolio management.',
    serviceType: 'Real Estate Software Development',
    keywords: [
      'Real Estate Software Development',
      'Property Portal Engineering',
      'Broker CRM Systems',
      'PropTech Solutions',
    ],
  },
  'jobs-recruiters': {
    title: 'Recruitment & ATS Portal Development | SPANYX',
    description:
      'Recruitment software development for applicant tracking systems, AI resume parsing, employer portals, and high-volume job boards.',
    serviceType: 'Recruitment Software Development',
    keywords: [
      'Recruitment Software Development',
      'ATS Software Engineering',
      'Job Board Portal Developers',
      'AI Resume Screening Software',
    ],
  },
  'matrimonial': {
    title: 'Matrimonial Website & App Development | SPANYX',
    description:
      'Matrimonial websites and apps featuring verified profiles, granular photo privacy, compatibility matching, and encrypted messaging.',
    serviceType: 'Matrimonial Platform Engineering',
    keywords: [
      'Matrimonial Website Development',
      'Matchmaking Software Engineering',
      'Verified Profile Systems',
    ],
  },
  'medical-doctors': {
    title: 'Healthcare & Clinic Software Development | SPANYX',
    description:
      'Healthcare software development for clinic scheduling, telemedicine portals, EHR integrations, e-prescriptions, and compliant billing.',
    serviceType: 'Healthcare Software Engineering',
    keywords: [
      'Healthcare Software Development',
      'Clinic Management Software',
      'Telemedicine Portal Developers',
      'Patient Scheduling Software',
    ],
  },
  'food-beverage': {
    title: 'Restaurant & Food Delivery Software | SPANYX',
    description:
      'Food and beverage software development for direct ordering, POS syncing, cloud kitchens, and real-time kitchen display systems.',
    serviceType: 'Food & Beverage Software Solutions',
    keywords: [
      'Restaurant Ordering Software',
      'Cloud Kitchen Software',
      'Food Delivery App Engineering',
      'Restaurant POS Integration',
    ],
  },
  'school-education': {
    title: 'EdTech & School ERP Software | SPANYX',
    description:
      'Education software development for LMS classrooms, student information systems, fee automation, and university ERP portals.',
    serviceType: 'EdTech & Education Software Engineering',
    keywords: [
      'EdTech Software Development',
      'School Management Systems',
      'Learning Management System LMS',
      'Student Information System SIS',
    ],
  },
  'tours-travel': {
    title: 'Travel Booking Software Development | SPANYX',
    description:
      'Travel software development for booking engines, dynamic tour itineraries, GDS/hotel APIs, and multi-currency automated payments.',
    serviceType: 'Travel Software & Booking Engine Development',
    keywords: [
      'Travel Booking Software',
      'Tour Operator Software',
      'Flight Hotel API Integration',
      'Online Travel Agency OTA Software',
    ],
  },
  'b2c': {
    title: 'B2C & D2C Digital Platform Engineering | SPANYX',
    description:
      'B2C and D2C software development for high-conversion consumer portals, omnichannel checkout, and customer loyalty ecosystems.',
    serviceType: 'B2C Digital Platform Development',
    keywords: [
      'B2C Portal Development',
      'Consumer Web Applications',
      'Direct to Consumer D2C Platforms',
      'Customer Loyalty Software',
    ],
  },
  'b2b': {
    title: 'B2B Portal & Wholesale Software | SPANYX',
    description:
      'B2B software development for wholesale portals, automated invoicing, tiered pricing, vendor catalogs, and ERP integrations.',
    serviceType: 'B2B Wholesale Portal Development',
    keywords: [
      'B2B Portal Development',
      'Wholesale Ecommerce Platforms',
      'Vendor Management Systems',
      'Bulk Ordering Systems',
    ],
  },
  'e-commerce': {
    title: 'Custom E-Commerce Development | SPANYX',
    description:
      'Custom e-commerce development for headless storefronts, sub-second search, global payment gateways, and multi-warehouse inventory.',
    serviceType: 'Custom E-Commerce Development',
    keywords: [
      'Custom Ecommerce Development',
      'Headless Commerce Developers',
      'Next.js Ecommerce Architecture',
      'Multi Vendor Marketplace Development',
    ],
  },
  'banking-finance': {
    title: 'Banking & FinTech Software Development | SPANYX',
    description:
      'FinTech software development for lending workflows, payment rails, double-entry ledgers, audit-ready security, and real-time dashboards.',
    serviceType: 'Banking & FinTech Software Engineering',
    keywords: [
      'FinTech Software Development',
      'Banking Web Applications',
      'Lending Platform Engineering',
      'Financial Dashboard Development',
    ],
  },
  'health-beauty': {
    title: 'Salon & Wellness Booking Software | SPANYX',
    description:
      'Wellness and beauty software development for appointment calendars, memberships, automated reminders, and retail commerce.',
    serviceType: 'Beauty & Wellness Software Development',
    keywords: [
      'Salon Booking Software',
      'Spa Wellness Management System',
      'Appointment Scheduling Software',
      'Beauty Commerce Platform',
    ],
  },
  'community-web-design': {
    title: 'Nonprofit & Membership Portal Development | SPANYX',
    description:
      'Websites and portals for non-profits, associations, and alumni groups featuring donations, tax receipts, and member directories.',
    serviceType: 'Community & Membership Platform Engineering',
    keywords: [
      'Nonprofit Website Development',
      'Membership Portal Software',
      'Subscription Community Websites',
      'Member Portal Architecture',
    ],
  },
  'hotels-restaurants': {
    title: 'Hotel Booking & PMS Software | SPANYX',
    description:
      'Hospitality software development for direct hotel reservation engines, channel managers, and property management systems.',
    serviceType: 'Hospitality Software Development',
    keywords: [
      'Hotel Booking Software',
      'Property Management System PMS',
      'Hospitality Web Development',
      'Direct Hotel Reservation Systems',
    ],
  },
  'jewelry-fashion': {
    title: 'Jewelry Ecommerce Website Development | SPANYX',
    description:
      'Jewelry and fashion e-commerce with live precious-metal pricing, custom ring configurators, certificate vaults, and fast mobile checkout.',
    serviceType: 'Luxury Fashion & Jewelry E-Commerce Engineering',
    keywords: [
      'Jewelry Ecommerce Website Development',
      'Luxury Fashion Ecommerce',
      'Product Configurator Development',
      '360 Product Viewers',
    ],
  },
  'news-blogs-publications': {
    title: 'News Website & Publishing Platforms | SPANYX',
    description:
      'Digital publishing software development for high-traffic news portals, editorial workflows, NewsArticle schema, and paywall subscriptions.',
    serviceType: 'Digital Publishing & Media Platform Development',
    keywords: [
      'News Website Development',
      'High Traffic CMS Engineering',
      'Media Publishing Software',
      'Paywall Subscription Systems',
    ],
  },
};

export function generateStaticParams() {
  return INDUSTRIES_DATA.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await Promise.resolve(params);
  const slug = resolvedParams?.slug;
  const industry = slug ? getIndustryBySlug(slug) : undefined;
  if (!industry) {
    return {
      title: 'Industry Not Found — SPANYX',
    };
  }

  const seoData = slug ? INDUSTRY_SEO_MAP[slug] : undefined;
  const fullTitle =
    seoData?.title || `${industry.name} Software India | SPANYX`.slice(0, 60);
  const description = seoData?.description || industry.heroIntro;
  const canonicalUrl = `${SITE_CONFIG.domain}/industries/${industry.slug}`;

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    keywords: seoData?.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: 'website',
      images: [
        {
          url: industry.image || '/images/hero/long1.webp',
          width: 1200,
          height: 630,
          alt: `${industry.name} — SPANYX Software Engineering`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [industry.image || '/images/hero/long1.webp'],
    },
  };
}

export default async function IndustrySlugPage({ params }: PageProps) {
  const resolvedParams = await Promise.resolve(params);
  const slug = resolvedParams?.slug;
  const industry = slug ? getIndustryBySlug(slug) : undefined;

  if (!industry) {
    notFound();
  }

  const seoData = slug ? INDUSTRY_SEO_MAP[slug] : undefined;
  const canonicalUrl = `${SITE_CONFIG.domain}/industries/${industry.slug}`;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Industries', url: '/industries' },
    { name: industry.name, url: canonicalUrl },
  ]);

  const serviceSchema = buildServiceSchema({
    name: `${industry.name} Software & Web Engineering`,
    description: seoData?.description || industry.heroIntro,
    url: canonicalUrl,
    serviceType: seoData?.serviceType || `${industry.name} Digital Solutions`,
    image: industry.image ? `${SITE_CONFIG.domain}${industry.image}` : undefined,
  });

  const heroMobAvif = industry.image
    ? industry.image.replace(/\.(png|jpe?g)$/i, '-mob.avif')
    : null;
  const heroDeskAvif = industry.image
    ? industry.image.replace(/\.(png|jpe?g)$/i, '.avif')
    : null;

  const faqSchema =
    industry.faqs && industry.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: industry.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      {heroMobAvif && (
        <link
          rel="preload"
          as="image"
          href={heroMobAvif}
          type="image/avif"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
      )}
      {heroDeskAvif && (
        <link
          rel="preload"
          as="image"
          href={heroDeskAvif}
          type="image/avif"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
      )}
      <IndustryDetailPage industry={industry} />
      <JsonLd
        schema={
          faqSchema
            ? [breadcrumbSchema, serviceSchema, faqSchema]
            : [breadcrumbSchema, serviceSchema]
        }
      />
    </>
  );
}
