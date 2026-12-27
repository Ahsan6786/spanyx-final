import type { Metadata } from 'next';
import EventsPageContent from '@/components/EventsPageContent';
import JsonLd from '@/components/seo/JsonLd';
import { SPANYX_EVENTS } from '@/data/eventsData';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';

const EVENTS_TITLE = 'AI, FinTech & Blockchain Events 2027 | SPANYX';
const EVENTS_DESC =
  'A curated calendar of global AI, FinTech, blockchain and enterprise software conferences and technology events.';
const EVENTS_URL = `${SITE_CONFIG.domain}/events`;

export const metadata: Metadata = {
  title: {
    absolute: EVENTS_TITLE,
  },
  description: EVENTS_DESC,
  alternates: {
    canonical: EVENTS_URL,
  },
  openGraph: {
    title: EVENTS_TITLE,
    description: EVENTS_DESC,
    url: EVENTS_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [{ url: '/images/hero/long1.webp', width: 1200, height: 630, alt: EVENTS_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: EVENTS_TITLE,
    description: EVENTS_DESC,
    images: ['/images/hero/long1.webp'],
  },
};

export default function EventsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Events', url: '/events' },
  ]);

  const eventsListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: EVENTS_TITLE,
    url: EVENTS_URL,
    numberOfItems: SPANYX_EVENTS.length,
    itemListElement: SPANYX_EVENTS.map((ev, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Event',
        name: ev.name,
        url: ev.url,
        location: {
          '@type': 'Place',
          name: ev.location,
        },
      },
    })),
  };

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, eventsListSchema]} />
      <EventsPageContent />
    </>
  );
}
