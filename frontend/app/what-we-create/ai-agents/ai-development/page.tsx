import type { Metadata } from 'next';
import AiDevelopmentPageContent from '@/components/AiDevelopmentPageContent';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'AI Development Services | SPANYX',
  },
  description:
    'Custom AI software development, enterprise RAG copilots, autonomous agents, and production MLOps engineered by SPANYX for scalable business workflows.',
  alternates: {
    canonical: `${SITE_CONFIG.domain}/what-we-create/ai-agents/ai-development`,
  },
};

export default function AiDevelopmentPage() {
  return <AiDevelopmentPageContent />;
}
