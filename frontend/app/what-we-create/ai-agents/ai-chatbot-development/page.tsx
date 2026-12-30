import type { Metadata } from 'next';
import AiChatbotDevelopmentPageContent from '@/components/AiChatbotDevelopmentPageContent';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo/schema';

const PAGE_URL = `${SITE_CONFIG.domain}/what-we-create/ai-agents/ai-chatbot-development`;

export const metadata: Metadata = {
  title: {
    absolute: 'AI Chatbot Development Services | SPANYX',
  },
  description:
    'Custom AI chatbot development, grounded RAG support assistants, and WhatsApp/CRM conversational workflows engineered by SPANYX.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'AI Chatbot Development Services | SPANYX',
    description:
      'Custom AI chatbot development, grounded RAG support assistants, and WhatsApp/CRM conversational workflows engineered by SPANYX.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/images/hero/long1.webp',
        width: 1200,
        height: 630,
        alt: 'AI Chatbot Development Services | SPANYX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Chatbot Development Services | SPANYX',
    description:
      'Custom AI chatbot development, grounded RAG support assistants, and WhatsApp/CRM conversational workflows engineered by SPANYX.',
    images: ['/images/hero/long1.webp'],
  },
};

export default function AiChatbotDevelopmentPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'AI Agents', url: '/what-we-create/ai-agents' },
    { name: 'AI Chatbot Development', url: '/what-we-create/ai-agents/ai-chatbot-development' },
  ]);
  const serviceSchema = buildServiceSchema({
    name: 'AI Chatbot Development Services',
    description:
      'Custom AI chatbot development, grounded RAG support assistants, and WhatsApp/CRM conversational workflows.',
    url: PAGE_URL,
    serviceType: 'AI Chatbot Development',
  });
  return (
    <>
      <JsonLd schema={[breadcrumbSchema, serviceSchema]} />
      <AiChatbotDevelopmentPageContent />
    </>
  );
}
