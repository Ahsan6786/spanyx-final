import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { SHOWCASE_CATEGORIES } from '@/data/whatWeCreateData';
import { INDUSTRIES_DATA } from '@/data/industriesData';
import { COUNTRY_LANDING_PAGES } from '@/data/globalPresenceData';
import { CAREERS_DATA } from '@/data/careersData';
import { fetchPublishedBlogs } from '@/lib/api/backendClient';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { blogs } = await fetchPublishedBlogs(120);

  const lines: string[] = [
    '# SPANYX — Complete Website & Engineering Capabilities Reference',
    '',
    `Official Domain: ${SITE_CONFIG.domain}/`,
    `Headquarters: Pune, Maharashtra, India`,
    `Contact Email: ${SITE_CONFIG.email}`,
    `Sitemap: ${SITE_CONFIG.domain}/sitemap.xml`,
    '',
    '## 1. Company Overview',
    'SPANYX is a global software engineering company headquartered in Pune, India. We design and build custom operational software—including enterprise web applications, multi-tenant SaaS platforms, custom cloud ERP systems, FinTech platforms, and autonomous AI agent workflows—for businesses across the USA, UK, UAE, Saudi Arabia, Canada, Australia, Germany, and India.',
    'All engineering is delivered directly by our senior full-stack and AI engineers with clear written scopes, timezone-aligned sprint collaboration, and 100% client source-code ownership.',
    '',
    '## 2. Core Technology Stack',
    '- Frontend: Next.js, React, TypeScript, Tailwind CSS, GSAP, WebGL2',
    '- Backend & Data: Node.js, Python, FastAPI, REST & GraphQL APIs, PostgreSQL, SQLite',
    '- AI & Agents: OpenAI, Anthropic Claude, Google Gemini, LangGraph, MCP tool calling, RAG pipelines',
    '- Cloud & DevOps: AWS, Microsoft Azure, Google Cloud, Docker, Kubernetes, CI/CD',
    '',
    '## 3. Core Services (/what-we-create/*)',
  ];

  for (const svc of SHOWCASE_CATEGORIES) {
    lines.push(`- ${svc.title} (${SITE_CONFIG.domain}/what-we-create/${svc.slug}): ${svc.heroIntro}`);
  }

  lines.push(
    '',
    '## 4. SPANYX AI & Interactive Discovery',
    `- SPANYX AI Hub (${SITE_CONFIG.domain}/spanyx-ai): Enterprise AI consulting, LLM engineering, RAG pipelines, and private-VPC deployment.`,
    `- AI Services & Solutions (${SITE_CONFIG.domain}/what-we-create/ai-agents/ai-services-solutions): End-to-end AI architecture, consulting, computer vision, and enterprise integration.`,
    `- AI Development (${SITE_CONFIG.domain}/what-we-create/ai-agents/ai-development): Custom AI software development, RAG copilots, and production MLOps.`,
    `- AI Chatbot Development (${SITE_CONFIG.domain}/what-we-create/ai-agents/ai-chatbot-development): Grounded conversational assistants across Web Chat, WhatsApp, and CRM workflows.`,
    `- Generative AI Development (${SITE_CONFIG.domain}/what-we-create/ai-agents/generative-ai-development): Custom LLM fine-tuning, enterprise RAG, and document automation.`,
    `- Agentic AI (${SITE_CONFIG.domain}/what-we-create/ai-agents/agentic-ai): Multi-agent orchestration using LangGraph and MCP with human-in-the-loop approvals.`,
    `- XSearch (${SITE_CONFIG.domain}/xsearch): Conversational AI project discovery assistant for scoping software builds.`,
    '',
    '## 5. Country Landing Pages (8 Target Markets)'
  );

  for (const c of COUNTRY_LANDING_PAGES) {
    lines.push(
      `- ${c.countryName} — ${c.primaryCity} (${SITE_CONFIG.domain}/${c.slug}): ${c.heroDescription}`
    );
  }

  lines.push('', '## 6. Industries Served (16 Sectors)');
  for (const ind of INDUSTRIES_DATA) {
    lines.push(`- ${ind.name} (${SITE_CONFIG.domain}/industries/${ind.slug}): ${ind.heroIntro}`);
  }

  lines.push('', '## 7. Careers & Open Roles');
  for (const job of CAREERS_DATA) {
    lines.push(`- ${job.title} (${SITE_CONFIG.domain}/careers/${job.slug}): ${job.description}`);
  }

  lines.push('', `## 8. Published Engineering Blog Articles (${blogs.length})`);
  for (const b of blogs) {
    lines.push(
      `- ${b.title} [${b.category}] (${SITE_CONFIG.domain}/blog/${b.slug})${b.excerpt ? `: ${b.excerpt}` : ''}`
    );
  }

  lines.push(
    '',
    '## 9. Company & Legal Pages',
    `- About SPANYX: ${SITE_CONFIG.domain}/about`,
    `- Contact SPANYX: ${SITE_CONFIG.domain}/contact`,
    `- Events & Conferences: ${SITE_CONFIG.domain}/events`,
    `- Privacy Policy: ${SITE_CONFIG.domain}/privacy-policy`,
    `- Terms & Conditions: ${SITE_CONFIG.domain}/terms-and-conditions`
  );

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
