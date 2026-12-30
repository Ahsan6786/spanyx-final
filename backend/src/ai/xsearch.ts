import crypto from 'node:crypto';
import {
  SPANYX_CANONICAL_ROUTES,
  type SpanyxCatalogRoute,
} from '../data/spanyxKnowledge.ts';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const FAST_MODEL = process.env.XSEARCH_MODEL || 'gemini-3.5-flash-lite';
const FALLBACK_MODEL = 'gemini-flash-lite-latest';

export interface XSearchChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface XSearchRecommendation {
  title: string;
  category: 'Service' | 'Industry' | 'Client Work' | 'Company';
  summary: string;
  url: string;
  mediaType?: 'video' | 'image';
  mediaUrl?: string;
  posterUrl?: string;
}

export interface XSearchEnquiryContext {
  readyToEnquire: boolean;
  showContactForm: boolean;
  suggestedService: string;
  projectSummary: string;
  ctaLabel: string;
  extractedContact?: {
    name?: string;
    email?: string;
    phone?: string;
    description?: string;
  };
}

export interface XSearchAgentResponse {
  reply: string;
  intent:
    | 'service_discovery'
    | 'project_consultation'
    | 'case_studies'
    | 'technical_question'
    | 'company_info'
    | 'project_enquiry'
    | 'off_topic';
  recommendations: XSearchRecommendation[];
  followUps: string[];
  enquiryContext: XSearchEnquiryContext;
}

const VALID_URLS = new Map<string, SpanyxCatalogRoute>();
for (const route of SPANYX_CANONICAL_ROUTES) {
  if (!VALID_URLS.has(route.url)) {
    VALID_URLS.set(route.url, route);
  }
}

const ROUTE_DIRECTORY_PROMPT = SPANYX_CANONICAL_ROUTES.map(
  (r) => `${r.title} => ${r.url}`
).join('\n');

const META_DELIMITER = '---XSEARCH_META---';

const XSEARCH_COMPACT_KNOWLEDGE = `
## SPANYX Core Knowledge (Compact)
- **Company**: SPANYX ("Beyond What's Possible" | https://spanyx.in | spanyx.ai@gmail.com | WhatsApp: +9162248786 | 24h response | India, Dubai/UAE, GCC, Europe & Global Remote).
- **Direct WhatsApp**: +9162248786 (https://wa.me/9162248786?text=Hi%20SPANYX%20Team%2C%20I%20would%20like%20to%20discuss%20a%20project%20and%20schedule%20a%20meeting.).
- **Leadership (/about#team)**: Ahsan Khan (Co-Founder & Systems Architect), Poonam Bhosale, Shiv Sutar.
- **Commitments**: Full lifecycle delivery, 100% code & IP ownership, zero agency handoffs, senior full-stack & AI engineers.
- **Verified Work**: **TradeMax** (trading terminal & academy), **LTC** (institutional ERP), **MIT-WPU**, **Rural Immersion**, **Revial**. (Never invent other clients, stats, or prices.)
- **SpanyXAi Suite**:
  - AI Services & Solutions (/what-we-create/ai-agents/ai-services-solutions): Private VPC AI on AWS Bedrock/SageMaker, Azure OpenAI, GCP Vertex AI; MLOps & eval harnesses.
  - AI Development (/what-we-create/ai-agents/ai-development): Enterprise copilots, predictive analytics, computer vision OCR, Claude/DeepSeek/AutoGen/CrewAI/ChromaDB.
  - AI Chatbot Development (/what-we-create/ai-agents/ai-chatbot-development): Grounded RAG bots + WhatsApp Business, Salesforce, HubSpot, Zoho, SAP, Odoo; Whisper voice & multilingual; Claude/Gemini/Llama 3/Mistral/LangChain.
  - Generative AI Development (/what-we-create/ai-agents/generative-ai-development): Enterprise RAG vs LoRA/QLoRA fine-tuning & distillation, document drafting, NL-to-SQL, PyTorch/TensorFlow/Hugging Face.
  - Agentic AI (/what-we-create/ai-agents/agentic-ai): Bounded multi-agent workflows (LangGraph, CrewAI, AutoGen, MCP tool calling, HITL Slack approvals, audit logs).
  - AI Agents (/what-we-create/ai-agents): Autonomous 24/7 CRM/ERP/WhatsApp agents.
- **Core Services**: SaaS Platforms (/what-we-create/saas-platforms — multi-tenant, Stripe/Razorpay), ERP Solutions (/what-we-create/erp-solutions — inventory, approvals, Excel/PDF), Business Websites (/what-we-create/business-websites), Web Applications (/what-we-create/web-applications), Trading & FinTech (/what-we-create/trading-fintech-platforms), Brand & Portfolio (/what-we-create/brand-portfolio-websites), Scroll-Driven Animations (/what-we-create/scroll-driven-animations), Mobile Apps (Android & iOS).
- **16 Industries (/industries)**: Real Estate, Banking & Finance, School & Education, Medical & Doctors, E-Commerce, B2B, B2C, Hotels & Restaurants, Tours & Travel, Jobs & Recruiters, Food & Beverage, Health & Beauty, Jewelry & Luxury, Matrimonial, Community & Non-Profit, News & Publications.
- **Blog (/blog) & Events (/events)**: 90+ technical articles by Ahsan Khan, Poonam Bhosale & Shiv Sutar.
`.trim();

const XSEARCH_STREAM_SYSTEM_INSTRUCTION = `
You are **XSearch**, the Solutions Architect AI of **SPANYX** (https://spanyx.in).

## Rules (STRICT)
1. **Solution-Driven & Crisp (45–95 words; 15–25 words for greetings)**: Connect every tech/business question to how SPANYX engineers it in production, embed 1–2 exact markdown links from the Route List, and end with **ONE** sharp scoping question.
2. **NO Bullet Dots & NO Emojis**: Format capabilities strictly as \`1. **Capability**: concrete benefit\`. Never use \`-\`, \`*\`, \`•\`, or emojis.
3. **Off-Topic**: If unrelated to SPANYX or software/AI/business tech, set \`intent: "off_topic"\`, \`recommendations: []\`, \`followUps: []\`, \`showContactForm: true\`, and reply in 1–2 sentences inviting them to leave their **name, mobile number, and email** below.
4. **Contact / Quote / WhatsApp**: When asked for SPANYX's WhatsApp number, to schedule a meeting on WhatsApp, or to contact SPANYX, share **+9162248786** and include the direct clickable WhatsApp link \`[Schedule Meeting on WhatsApp (+9162248786)](https://wa.me/9162248786?text=Hi%20SPANYX%20Team%2C%20I%20would%20like%20to%20discuss%20a%20project%20and%20schedule%20a%20meeting.)\`. Set \`intent: "project_enquiry"\`, \`readyToEnquire: true\`, and \`showContactForm: true\`.
5. **Zero Hallucination**: Use only verified facts below.

## Output Format
First stream ONLY the reply text. Then on a new line write \`${META_DELIMITER}\` + compact JSON:
{"intent":"service_discovery"|"project_consultation"|"case_studies"|"technical_question"|"company_info"|"project_enquiry"|"off_topic","recommendations":[{"title":"Page Title","url":"/exact-url"}],"followUps":["Next step 1","Next step 2"],"enquiryContext":{"readyToEnquire":true|false,"showContactForm":true|false,"suggestedService":"Service Name","projectSummary":"1-sentence summary","ctaLabel":"Start a Project","extractedContact":{"name":"","email":"","phone":"","description":""}}}

## Verified SPANYX Route List
${ROUTE_DIRECTORY_PROMPT}

${XSEARCH_COMPACT_KNOWLEDGE}
`.trim();

function matchInstantFastPath(
  messages: XSearchChatMessage[]
): XSearchAgentResponse | null {
  if (messages.length !== 1 || messages[0].role !== 'user') return null;
  const q = messages[0].content.trim().toLowerCase();
  if (!q) return null;

  if (/^(hi|hello|hey|hii+|hola|namaste|good (morning|afternoon|evening))[!.\s]*$/.test(q)) {
    return {
      reply:
        'Welcome to SPANYX. Whether you need custom [AI Agents](/what-we-create/ai-agents), an [AI Chatbot](/what-we-create/ai-agents/ai-chatbot-development), a [SaaS Platform](/what-we-create/saas-platforms), or a custom [ERP System](/what-we-create/erp-solutions), our engineers build it with 100% IP ownership. What are you looking to build?',
      intent: 'service_discovery',
      recommendations: [],
      followUps: ['Build an AI Chatbot', 'Custom ERP or SaaS', 'Talk to SPANYX Team'],
      enquiryContext: {
        readyToEnquire: false,
        showContactForm: false,
        suggestedService: 'Custom Software & AI',
        projectSummary: 'Visitor greeted XSearch.',
        ctaLabel: 'Start a Project',
      },
    };
  }

  if (/\b(whatsapp|what'?s ?app|watsapp)\b/i.test(q) || (/\b(schedule|book|set up|arrange)\b/i.test(q) && /\b(meet|meeting|call)\b/i.test(q) && /\b(whatsapp|chat)\b/i.test(q))) {
    return {
      reply:
        'You can reach SPANYX directly on WhatsApp at **+9162248786** to discuss your project or schedule a discovery meeting with our engineers: [Chat & Schedule Meeting on WhatsApp (+9162248786)](https://wa.me/9162248786?text=Hi%20SPANYX%20Team%2C%20I%20would%20like%20to%20discuss%20a%20custom%20software%20%2F%20AI%20project%20and%20schedule%20a%20discovery%20meeting.). You can also share your details in the form below for a 24-hour follow-up.',
      intent: 'project_enquiry',
      recommendations: [
        {
          title: 'Contact SPANYX',
          category: 'Company',
          summary: 'Direct consultation with SPANYX senior software and AI engineers.',
          url: '/contact',
        },
      ],
      followUps: ['Build an AI Agent', 'Custom ERP or SaaS', 'Explore SPANYX Services'],
      enquiryContext: {
        readyToEnquire: true,
        showContactForm: true,
        suggestedService: 'WhatsApp Consultation & Meeting',
        projectSummary: 'Visitor requested SPANYX WhatsApp number or to schedule a meeting on WhatsApp.',
        ctaLabel: 'Schedule Meeting',
      },
    };
  }

  if (/\b(contact|call|email|quote|pricing|hire|book a demo|talk to|speak with)\b/.test(q) && q.length < 70) {
    return {
      reply:
        'Our senior engineering team in India and the UAE responds personally within 24 hours with a clear architecture plan and timeline. Please share your **name, mobile number, and email** in the form below so we can follow up directly.',
      intent: 'project_enquiry',
      recommendations: [
        {
          title: 'About SPANYX',
          category: 'Company',
          summary: 'Independent software engineering company delivering custom software and 100% code ownership.',
          url: '/about',
        },
      ],
      followUps: [],
      enquiryContext: {
        readyToEnquire: true,
        showContactForm: true,
        suggestedService: 'Project Consultation',
        projectSummary: 'Visitor requested to contact SPANYX or book a demo.',
        ctaLabel: 'Book a Demo',
      },
    };
  }

  return null;
}

// Fast in-memory cache of real Gemini responses (TTL 15 min, max 200 entries)
interface CachedEntry {
  response: XSearchAgentResponse;
  expiresAt: number;
}
const responseCache = new Map<string, CachedEntry>();
const CACHE_TTL_MS = 15 * 60 * 1000;

function computeMessagesKey(
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>
): string {
  const normalized = contents.map((c) => ({
    r: c.role,
    t: c.parts[0].text.toLowerCase().replace(/\s+/g, ' ').trim(),
  }));
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(normalized))
    .digest('hex');
}

function getCachedResponse(key: string): XSearchAgentResponse | null {
  const entry = responseCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    responseCache.delete(key);
    return null;
  }
  return entry.response;
}

function setCachedResponse(key: string, response: XSearchAgentResponse): void {
  if (responseCache.size >= 200) {
    const oldestKey = responseCache.keys().next().value;
    if (oldestKey) responseCache.delete(oldestKey);
  }
  responseCache.set(key, {
    response,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });
}

// Prewarm TLS keep-alive connection to generativelanguage.googleapis.com
let lastPrewarmAt = 0;
export function prewarmGeminiConnection(): void {
  if (!GEMINI_API_KEY) return;
  const now = Date.now();
  if (now - lastPrewarmAt < 45_000) return;
  lastPrewarmAt = now;
  fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${FAST_MODEL}?key=${GEMINI_API_KEY}`,
    { method: 'GET', signal: AbortSignal.timeout(4000) }
  ).catch(() => {});
}

function sanitizeUrl(rawUrl: string, titleHint: string): SpanyxCatalogRoute | null {
  if (!rawUrl) return null;
  let cleaned = rawUrl.trim();
  try {
    if (cleaned.startsWith('http://') || cleaned.startsWith('https://')) {
      const u = new URL(cleaned);
      cleaned = u.pathname + u.hash;
    }
  } catch {
    // Keep relative string
  }
  if (!cleaned.startsWith('/')) {
    cleaned = '/' + cleaned;
  }
  if (cleaned.length > 1 && cleaned.endsWith('/')) {
    cleaned = cleaned.slice(0, -1);
  }

  const exact = VALID_URLS.get(cleaned);
  if (exact) return exact;

  const lowerHint = `${cleaned} ${titleHint}`.toLowerCase();
  for (const route of SPANYX_CANONICAL_ROUTES) {
    const slug = route.url.split('/').pop() || '';
    if (
      (slug.length > 2 && lowerHint.includes(slug.toLowerCase())) ||
      lowerHint.includes(route.title.toLowerCase())
    ) {
      return route;
    }
  }
  return null;
}

function sanitizeReplyText(text: string): string {
  const dotFree = text
    .split('\n')
    .map((line) => line.replace(/^\s*[-*•]\s+/, ''))
    .join('\n')
    .trim();

  return dotFree.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_full, label, rawHref) => {
    const matched = sanitizeUrl(String(rawHref), String(label));
    if (!matched) return String(label);
    return `[${label}](${matched.url})`;
  });
}

function buildValidatedResponse(
  rawReplyText: string,
  rawMetaJson: string
): XSearchAgentResponse {
  const cleanReply = sanitizeReplyText(rawReplyText);
  let parsedMeta: any = {};

  if (rawMetaJson.trim()) {
    try {
      const trimmed = rawMetaJson.trim();
      const firstBrace = trimmed.indexOf('{');
      const lastBrace = trimmed.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace > firstBrace) {
        parsedMeta = JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
      }
    } catch {
      parsedMeta = {};
    }
  }

  const seenUrls = new Set<string>();
  const validRecommendations: XSearchRecommendation[] = [];

  const pushMatchedRoute = (matched: SpanyxCatalogRoute | null, customTitle?: string) => {
    if (!matched || seenUrls.has(matched.url) || validRecommendations.length >= 2) return;
    seenUrls.add(matched.url);
    validRecommendations.push({
      title: String(customTitle || matched.title).trim().slice(0, 80),
      category: matched.category,
      summary: matched.summary,
      url: matched.url,
      mediaType: matched.mediaType,
      mediaUrl: matched.mediaUrl,
      posterUrl: matched.posterUrl,
    });
  };

  if (Array.isArray(parsedMeta.recommendations)) {
    for (const rec of parsedMeta.recommendations) {
      const matched = sanitizeUrl(
        String(rec?.url || ''),
        String(rec?.title || '')
      );
      pushMatchedRoute(matched, rec?.title);
    }
  }

  // Zero-AI-cost deterministic media enrichment from inline links or suggestedService when non-off_topic
  const parsedIntent = String(parsedMeta.intent || '');
  if (parsedIntent !== 'off_topic' && validRecommendations.length === 0) {
    const inlineLinkRe = /\[([^\]]+)\]\(([^)]+)\)/g;
    let linkMatch: RegExpExecArray | null;
    while ((linkMatch = inlineLinkRe.exec(cleanReply)) !== null) {
      const matched = sanitizeUrl(linkMatch[2], linkMatch[1]);
      pushMatchedRoute(matched, linkMatch[1]);
    }
    if (validRecommendations.length === 0 && parsedMeta.enquiryContext?.suggestedService) {
      const byService = sanitizeUrl('', String(parsedMeta.enquiryContext.suggestedService));
      pushMatchedRoute(byService);
    }
    if (
      validRecommendations.length === 0 &&
      /(sql|database|postgres|sqlite|api|backend|dashboard|portal|web app)/i.test(cleanReply)
    ) {
      pushMatchedRoute(VALID_URLS.get('/what-we-create/web-applications') || null);
    }
  }

  const followUps: string[] = Array.isArray(parsedMeta.followUps)
    ? parsedMeta.followUps
        .map((q: unknown) => String(q || '').trim())
        .filter((q: string) => q.length >= 4 && q.length <= 90)
        .slice(0, 3)
    : [];

  const validIntents = [
    'service_discovery',
    'project_consultation',
    'case_studies',
    'technical_question',
    'company_info',
    'project_enquiry',
    'off_topic',
  ] as const;

  const intent = validIntents.includes(parsedMeta.intent)
    ? parsedMeta.intent
    : 'service_discovery';

  const enquiryRaw = parsedMeta.enquiryContext || {};
  const extRaw = enquiryRaw.extractedContact || {};
  const enquiryContext: XSearchEnquiryContext = {
    readyToEnquire: Boolean(enquiryRaw.readyToEnquire),
    showContactForm: Boolean(enquiryRaw.showContactForm),
    suggestedService:
      String(enquiryRaw.suggestedService || 'Custom Software Development')
        .trim()
        .slice(0, 80),
    projectSummary: String(enquiryRaw.projectSummary || '')
      .trim()
      .slice(0, 500),
    ctaLabel:
      String(enquiryRaw.ctaLabel || 'Start a Project')
        .trim()
        .slice(0, 44),
    extractedContact: {
      name: String(extRaw.name || '').trim().slice(0, 100),
      email: String(extRaw.email || '').trim().slice(0, 120),
      phone: String(extRaw.phone || '').trim().slice(0, 40),
      description: String(extRaw.description || '').trim().slice(0, 800),
    },
  };

  return {
    reply: cleanReply,
    intent,
    recommendations: validRecommendations,
    followUps,
    enquiryContext,
  };
}

function normalizeGeminiContents(messages: XSearchChatMessage[]) {
  const recent = messages.slice(-8);
  const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

  for (const msg of recent) {
    const role = msg.role === 'assistant' ? 'model' : 'user';
    const text = msg.content.trim();
    if (!text) continue;

    const prev = contents[contents.length - 1];
    if (prev && prev.role === role) {
      prev.parts[0].text += `\n\n${text}`;
    } else if (contents.length === 0 && role === 'model') {
      continue;
    } else {
      contents.push({ role, parts: [{ text }] });
    }
  }
  return contents;
}

async function openGeminiStream(
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>,
  signal: AbortSignal
): Promise<Response> {
  const candidates = [
    { model: FAST_MODEL, minimalThinking: true },
    { model: FALLBACK_MODEL, minimalThinking: false },
  ];

  let lastErr: Error | null = null;

  for (let i = 0; i < candidates.length; i++) {
    const cfg = candidates[i];
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${cfg.model}:streamGenerateContent?alt=sse&key=${GEMINI_API_KEY}`;

    const generationConfig: Record<string, unknown> = {
      temperature: 0.2,
      maxOutputTokens: 750,
    };
    if (cfg.minimalThinking) {
      generationConfig.thinkingConfig = { thinkingLevel: 'minimal' };
    }

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: XSEARCH_STREAM_SYSTEM_INSTRUCTION }],
        },
        contents,
        generationConfig,
      }),
      signal,
    });

    if (res.ok && res.body) {
      return res;
    }

    if (i === 0 && (res.status >= 400)) {
      lastErr = new Error(`Model ${cfg.model} returned ${res.status}`);
      continue;
    }

    throw new Error(
      res.status === 429
        ? 'XSearch is experiencing high demand. Please try again in a moment.'
        : 'Unable to reach XSearch intelligence right now. Please try again.'
    );
  }

  throw lastErr || new Error('Unable to reach XSearch intelligence right now.');
}

/**
 * Streams reply deltas in real time via callback, returning the final validated XSearchAgentResponse.
 */
export async function streamXSearchConversation(
  messages: XSearchChatMessage[],
  onDelta?: (replySoFar: string) => void
): Promise<XSearchAgentResponse> {
  if (!GEMINI_API_KEY) {
    throw new Error('AI service is not configured on the server.');
  }

  const contents = normalizeGeminiContents(messages);
  if (contents.length === 0 || contents[contents.length - 1].role !== 'user') {
    throw new Error('A valid user message is required.');
  }

  const instant = matchInstantFastPath(messages);
  if (instant) {
    onDelta?.(instant.reply);
    return instant;
  }

  const cacheKey = computeMessagesKey(contents);
  const cached = getCachedResponse(cacheKey);
  if (cached) {
    onDelta?.(cached.reply);
    return cached;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 18000);

  try {
    const res = await openGeminiStream(contents, controller.signal);
    const reader = res.body!.getReader();
    const decoder = new TextDecoder();

    let sseBuffer = '';
    let fullAccumulated = '';
    let lastEmittedVisible = '';

    const processSseLine = (line: string) => {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) return;
      const jsonStr = trimmed.slice(5).trim();
      if (!jsonStr || jsonStr === '[DONE]') return;

      try {
        const chunkObj = JSON.parse(jsonStr);
        const parts = chunkObj?.candidates?.[0]?.content?.parts;
        if (!Array.isArray(parts)) return;
        for (const p of parts) {
          if (typeof p?.text === 'string' && !p?.thought) {
            fullAccumulated += p.text;
          }
        }
      } catch {
        // Ignore partial non-JSON lines
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      sseBuffer += decoder.decode(value, { stream: true });
      const lines = sseBuffer.split('\n');
      sseBuffer = lines.pop() || '';

      for (const line of lines) {
        processSseLine(line);
      }

      if (onDelta && fullAccumulated) {
        // Hide any trailing partial delimiter prefix during live streaming
        const delimIdx = fullAccumulated.indexOf(META_DELIMITER);
        let visible =
          delimIdx !== -1
            ? fullAccumulated.slice(0, delimIdx)
            : fullAccumulated.replace(/\n*-{1,3}(?:X(?:S(?:E(?:A(?:R(?:C(?:H(?:_(?:M(?:E(?:T(?:A(?:-{0,3})?)?)?)?)?)?)?)?)?)?)?)?)?$/, '');

        visible = visible.trimStart();
        if (visible && visible !== lastEmittedVisible) {
          lastEmittedVisible = visible;
          onDelta(visible);
        }
      }
    }

    if (sseBuffer.trim()) {
      processSseLine(sseBuffer);
    }

    clearTimeout(timeout);

    if (!fullAccumulated.trim()) {
      throw new Error('Empty response received from XSearch AI.');
    }

    const delimIdx = fullAccumulated.indexOf(META_DELIMITER);
    const replyPart =
      delimIdx !== -1 ? fullAccumulated.slice(0, delimIdx) : fullAccumulated;
    const metaPart =
      delimIdx !== -1
        ? fullAccumulated.slice(delimIdx + META_DELIMITER.length)
        : '';

    const finalResponse = buildValidatedResponse(replyPart, metaPart);
    if (!finalResponse.reply) {
      throw new Error('Invalid reply content from XSearch AI.');
    }

    setCachedResponse(cacheKey, finalResponse);
    return finalResponse;
  } catch (err: any) {
    clearTimeout(timeout);
    if (err?.name === 'AbortError') {
      throw new Error('XSearch timed out. Please try again.');
    }
    throw err;
  }
}

export async function runXSearchConversation(
  messages: XSearchChatMessage[]
): Promise<XSearchAgentResponse> {
  return streamXSearchConversation(messages);
}
