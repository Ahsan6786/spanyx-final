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
    title: 'Real Estate Software Development India | SPANYX',
    description:
      'Real estate software development in India for property portals, RERA workflows, broker CRMs, and automated leasing systems. Start your project.',
    serviceType: 'Real Estate Software Development',
    keywords: [
      'Real Estate Software Development India',
      'Property Portal Engineering',
      'MLS Integration India',
      'Broker Management Systems',
      'PropTech Solutions',
    ],
  },
  'jobs-recruiters': {
    title: 'Recruitment & ATS Portal Development | SPANYX',
    description:
      'Recruitment software development in India for applicant tracking systems, AI resume parsing, and high-volume job boards. Request a consultation.',
    serviceType: 'Recruitment Software Development',
    keywords: [
      'Recruitment Software Development India',
      'ATS Software Engineering',
      'Job Board Portal Developers',
      'AI Resume Screening Software',
      'Staffing Agency Platforms',
    ],
  },
  'matrimonial': {
    title: 'Matrimonial Platform Development India | SPANYX',
    description:
      'Matrimonial software development in India featuring verified profiles, privacy-first matchmaking, and real-time chat. Discuss your platform.',
    serviceType: 'Matrimonial Platform Engineering',
    keywords: [
      'Matrimonial Platform Development India',
      'Matchmaking Software Engineering',
      'Community Portals',
      'Private Matchmaking Engine',
      'Verified Profile Systems',
    ],
  },
  'medical-doctors': {
    title: 'Healthcare & Clinic Software India | SPANYX',
    description:
      'Healthcare software development in India for clinic scheduling, telemedicine portals, ABDM-ready EHRs, and UPI billing. Talk to our engineers.',
    serviceType: 'Healthcare Software Engineering',
    keywords: [
      'Healthcare Software Development India',
      'Clinic Management Software',
      'Telemedicine Portal Developers',
      'Patient Scheduling Software',
      'EHR EMR Integration Systems',
    ],
  },
  'food-beverage': {
    title: 'Restaurant & Food Delivery Software | SPANYX',
    description:
      'Food and beverage software development in India for direct ordering, POS syncing, UPI checkout, and kitchen display systems. Get a quote.',
    serviceType: 'Food & Beverage Software Solutions',
    keywords: [
      'Restaurant Ordering Software India',
      'Cloud Kitchen Software',
      'Food Delivery App Engineering',
      'Restaurant POS Integration',
      'Kitchen Management Systems',
    ],
  },
  'school-education': {
    title: 'EdTech & School ERP Software India | SPANYX',
    description:
      'Education software development in India for LMS classrooms, student information systems, fee automation, and institutional ERPs. Book a demo.',
    serviceType: 'EdTech & Education Software Engineering',
    keywords: [
      'EdTech Software Development India',
      'School Management Systems',
      'Learning Management System LMS',
      'Student Information System SIS',
      'Online Examination Platform',
    ],
  },
  'tours-travel': {
    title: 'Travel Booking Software India | SPANYX',
    description:
      'Travel software development in India for booking engines, dynamic tour itineraries, GDS/hotel APIs, and automated payments. Start building.',
    serviceType: 'Travel Software & Booking Engine Development',
    keywords: [
      'Travel Booking Software India',
      'Tour Operator Software',
      'Flight Hotel API Integration',
      'Travel Agency Portals',
      'Online Travel Agency OTA Software',
    ],
  },
  'b2c': {
    title: 'B2C & D2C Digital Platform Engineering | SPANYX',
    description:
      'B2C software development in India for high-conversion consumer portals, UPI/Razorpay checkout, and loyalty ecosystems. Launch with SPANYX.',
    serviceType: 'B2C Digital Platform Development',
    keywords: [
      'B2C Portal Development India',
      'Consumer Web Applications',
      'Direct to Consumer D2C Platforms',
      'High Conversion Web Systems',
      'Customer Loyalty Software',
    ],
  },
  'b2b': {
    title: 'B2B Portal & Wholesale Software India | SPANYX',
    description:
      'B2B software development in India for wholesale portals, GST invoicing, tiered pricing, vendor catalogs, and ERP integrations. Plan your build.',
    serviceType: 'B2B Wholesale Portal Development',
    keywords: [
      'B2B Portal Development India',
      'Wholesale Ecommerce Platforms',
      'Vendor Management Systems',
      'Bulk Ordering Systems',
      'Enterprise B2B Web Software',
    ],
  },
  'e-commerce': {
    title: 'Custom E-Commerce Development India | SPANYX',
    description:
      'Custom e-commerce development in India for headless storefronts, sub-second search, UPI payments, and multi-warehouse inventory. Scale with us.',
    serviceType: 'Custom E-Commerce Development',
    keywords: [
      'Custom Ecommerce Development India',
      'Headless Commerce Developers',
      'High Volume Online Storefronts',
      'Nextjs Ecommerce Architecture',
      'Multi Vendor Marketplace Development',
    ],
  },
  'banking-finance': {
    title: 'Banking & FinTech Software India | SPANYX',
    description:
      'FinTech software development in India for lending workflows, payment rails, DPDP-aligned security, and real-time dashboards. Contact SPANYX.',
    serviceType: 'Banking & FinTech Software Engineering',
    keywords: [
      'Fintech Software Development India',
      'Banking Web Applications',
      'Lending Platform Engineering',
      'Payment Gateway Integration',
      'Financial Dashboard Development',
    ],
  },
  'health-beauty': {
    title: 'Salon & Wellness Booking Software | SPANYX',
    description:
      'Wellness and beauty software development in India for appointment calendars, memberships, WhatsApp reminders, and commerce. Discuss your app.',
    serviceType: 'Beauty & Wellness Software Development',
    keywords: [
      'Salon Booking Software India',
      'Spa Wellness Management System',
      'Appointment Scheduling Software',
      'Beauty Commerce Platform',
      'Client Retention Systems',
    ],
  },
  'community-web-design': {
    title: 'Community & Membership Portals India | SPANYX',
    description:
      'Community software development in India for private member portals, paid subscriptions, discussion hubs, and event workflows. Start today.',
    serviceType: 'Community & Membership Platform Engineering',
    keywords: [
      'Community Platform Development India',
      'Membership Portal Software',
      'Private Forum Web Development',
      'Subscription Community Websites',
      'Member Portal Architecture',
    ],
  },
  'hotels-restaurants': {
    title: 'Hotel Booking & PMS Software India | SPANYX',
    description:
      'Hospitality software development in India for direct hotel reservation engines, channel managers, and property management systems. Request a quote.',
    serviceType: 'Hospitality Software Development',
    keywords: [
      'Hotel Booking Software India',
      'Property Management System PMS',
      'Hospitality Web Development',
      'Direct Hotel Reservation Systems',
      'Guest Management Software',
    ],
  },
  'jewelry-fashion': {
    title: 'Jewelry & Fashion E-Commerce India | SPANYX',
    description:
      'Jewelry and fashion e-commerce development in India featuring HD lookbooks, product configurators, and fast mobile checkout. Build with SPANYX.',
    serviceType: 'Luxury Fashion & Jewelry E-Commerce Engineering',
    keywords: [
      'Jewelry Website Design India',
      'Luxury Fashion Ecommerce',
      'Product Configurator Development',
      'High End Brand Web Development',
      '360 Product Viewers',
    ],
  },
  'news-blogs-publications': {
    title: 'Media CMS & Publishing Platforms | SPANYX',
    description:
      'Digital publishing software development in India for high-traffic news portals, editorial workflows, and paywall subscriptions. Talk to us.',
    serviceType: 'Digital Publishing & Media Platform Development',
    keywords: [
      'News Portal Development India',
      'High Traffic CMS Engineering',
      'Media Publishing Software',
      'Paywall Subscription Systems',
      'Journalism Editorial Platforms',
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
