export interface AiServiceSubItem {
  slug: string;
  title: string;
  href: string;
  description: string;
  coverVideo: string;
  isLive?: boolean;
}

export const AI_MEGA_MENU_ITEMS: AiServiceSubItem[] = [
  {
    slug: 'ai-services-solutions',
    title: 'AI Services & Solutions',
    href: '/what-we-create/ai-agents/ai-services-solutions',
    description:
      'End-to-end enterprise AI architecture, workflow automation, and custom model integration tailored to your operations.',
    coverVideo: '/videos/covers/software.mp4',
    isLive: true,
  },
  {
    slug: 'ai-development',
    title: 'AI Development',
    href: '/what-we-create/ai-agents/ai-development',
    description:
      'Custom AI software engineering, RAG pipelines, and production-ready model deployments built with strict security controls.',
    coverVideo: '/videos/covers/it.mp4',
  },
  {
    slug: 'ai-chatbot-development',
    title: 'AI Chatbot Development',
    href: '/what-we-create/ai-agents/ai-chatbot-development',
    description:
      'Grounded support and lead-qualification assistants connected to your verified knowledge base, CRM, and WhatsApp.',
    coverVideo: '/videos/covers/ai-assisant.mp4',
  },
  {
    slug: 'generative-ai-development',
    title: 'Generative AI Development',
    href: '/what-we-create/ai-agents/generative-ai-development',
    description:
      'Custom generative AI systems for document drafting, structured data extraction, and enterprise content workflows.',
    coverVideo: '/videos/covers/ai-video.mp4',
  },
  {
    slug: 'agentic-ai',
    title: 'Agentic AI',
    href: '/what-we-create/ai-agents/agentic-ai',
    description:
      'Multi-step autonomous systems with tool calling, human-in-the-loop approvals, and auditable execution logs.',
    coverVideo: '/videos/covers/ai-rpa.mp4',
  },
  {
    slug: 'ai-agent-development',
    title: 'AI Agent Development',
    href: '/what-we-create/ai-agents',
    description:
      'Custom AI agents engineered to work inside your existing CRM, ERP, email, and internal business tools.',
    coverVideo: '/videos/covers/ai-copilot.mp4',
    isLive: true,
  },
];

export const AI_COMING_SOON_ITEMS = AI_MEGA_MENU_ITEMS.filter((item) => !item.isLive);

export function getAiTopicBySlug(slug: string): AiServiceSubItem | undefined {
  return AI_COMING_SOON_ITEMS.find((item) => item.slug === slug);
}
