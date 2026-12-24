import type { Metadata } from 'next';
import AgenticAiPageContent from '@/components/AgenticAiPageContent';

export const metadata: Metadata = {
  title: 'Agentic AI Development Services | SPANYX',
  description:
    'Autonomous multi-agent AI systems engineered with LangGraph, MCP tool calling, human-in-the-loop approvals, and full auditability by SPANYX.',
  alternates: {
    canonical: 'https://www.spanyx.com/what-we-create/ai-agents/agentic-ai',
  },
};

export default function AgenticAiPage() {
  return <AgenticAiPageContent />;
}
