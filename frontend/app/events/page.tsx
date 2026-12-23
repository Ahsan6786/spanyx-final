import type { Metadata } from 'next';
import EventsPageContent from '@/components/EventsPageContent';

export const metadata: Metadata = {
  title: {
    absolute: 'Events & Conferences | SPANYX',
  },
  description:
    'Explore global AI, SaaS, FinTech, and enterprise software events and conferences curated by SPANYX.',
  alternates: {
    canonical: '/events',
  },
};

export default function EventsPage() {
  return <EventsPageContent />;
}
