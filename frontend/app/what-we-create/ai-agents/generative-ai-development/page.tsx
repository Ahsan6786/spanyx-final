import type { Metadata } from 'next';
import GenerativeAiDevelopmentPageContent from '@/components/GenerativeAiDevelopmentPageContent';

export const metadata: Metadata = {
  title: 'Generative AI Development Services | SPANYX',
  description:
    'Production generative AI systems, enterprise RAG pipelines, custom LLM fine-tuning, and document automation engineered by SPANYX.',
  alternates: {
    canonical: 'https://www.spanyx.com/what-we-create/ai-agents/generative-ai-development',
  },
};

export default function GenerativeAiDevelopmentPage() {
  return <GenerativeAiDevelopmentPageContent />;
}
