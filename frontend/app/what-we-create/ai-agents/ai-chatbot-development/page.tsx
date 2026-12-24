import type { Metadata } from 'next';
import AiChatbotDevelopmentPageContent from '@/components/AiChatbotDevelopmentPageContent';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'AI Chatbot Development Services | SPANYX',
  },
  description:
    'Custom AI chatbot development, grounded RAG support assistants, and WhatsApp/CRM conversational workflows engineered by SPANYX.',
  alternates: {
    canonical: `${SITE_CONFIG.domain}/what-we-create/ai-agents/ai-chatbot-development`,
  },
};

export default function AiChatbotDevelopmentPage() {
  return <AiChatbotDevelopmentPageContent />;
}
