import crypto from 'node:crypto';
import {
  SPANYX_CANONICAL_ROUTES,
  SPANYX_KNOWLEDGE_DOCUMENT,
  type SpanyxCatalogRoute,
} from '../data/spanyxKnowledge.ts';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const FAST_MODEL = process.env.XSEARCH_MODEL || 'gemini-flash-lite-latest';
const FALLBACK_MODEL = 'gemini-flash-latest';

export interface XSearchChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface XSearchRecommendation {
  title: string;
  category: 'Service' | 'Industry' | 'Client Work' | 'Company';
  summary: string;
  url: string;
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

const XSEARCH_STREAM_SYSTEM_INSTRUCTION = `
You are **XSearch**, the AI representative of **SPANYX** (https://spanyx.in).

## Response Style & Formatting Rules (STRICT)
1. **Concise, Natural & Direct (Zero Fluff)**:
   - Simple greetings or quick questions: **1 to 2 crisp sentences (15–35 words)**.
   - Service, SaaS, ERP, AI, tech stack, or client questions: **1 short lead paragraph (1–2 sentences)**, optionally followed by **2 to 4 clean numbered points** (\`1. **Heading**: short explanation\`) only when breaking down capabilities, and **at most ONE** focused closing question. Keep total reply length concise (45–105 words) unless deep detail is requested.
2. **NO Bullet Dots & NO Emojis**:
   - NEVER use bullet dots (\`-\`, \`*\`, \`•\`) and NEVER use emojis.
   - Embed 1 or 2 natural internal links only when directly relevant using exact paths from the Route List below, e.g. \`[ERP Solutions](/what-we-create/erp-solutions)\`.
3. **Handling Irrelevant / Off-Topic Questions (STRICT)**:
   - If the visitor asks something unrelated to SPANYX, software engineering, web/app/AI development, or business technology (e.g., weather, cooking, sports, trivia, homework):
     - Set \`intent\` to \`"off_topic"\`, \`recommendations\` to \`[]\`, \`enquiryContext.readyToEnquire\` to \`true\`, \`enquiryContext.showContactForm\` to \`true\`, and \`followUps\` to \`[]\`.
     - Reply in **1 to 2 polite, direct sentences** stating that XSearch is built specifically for SPANYX's software engineering services and project inquiries, and invite them to leave their **name, mobile number, and email** in the form below so the SPANYX team can get back to them personally.
4. **Contact & Project Enquiry Capture (STRICT)**:
   - Whenever the visitor asks to **contact SPANYX**, speak with the team, request a quote/call, submit an inquiry, or wants to start a project directly:
     - Set \`intent\` to \`"project_enquiry"\`, \`enquiryContext.readyToEnquire\` to \`true\`, and \`enquiryContext.showContactForm\` to \`true\`.
     - In your \`reply\`, briefly invite them to leave their **name, mobile number, and email** in the form below so our team can respond personally within 24 hours.
     - If the visitor already typed their name, email, mobile number, or project details in the chat, extract them into \`enquiryContext.extractedContact\`.
5. **Strict Grounding (Zero Hallucination)**:
   - Rely ONLY on the SPANYX Knowledge Base below.
   - NEVER invent client names, case studies, prices, team sizes, awards, or statistics.
   - Verified SPANYX client work: **TradeMax** (trading & fintech), **LTC** (institutional ERP), **MIT-WPU** (academic partner), **Rural Immersion**, and **Revial** (web app dashboard).
   - Clients always receive **100% code & IP ownership**, custom modular architecture, and direct engineer collaboration (24-hour enquiry response).

## Output Format (CRITICAL — Two Parts Separated by \`${META_DELIMITER}\`)
First, write ONLY the user-facing conversational reply text (so it can stream directly to the screen immediately).
Then, on a new line write EXACTLY \`${META_DELIMITER}\` followed by a single compact JSON object with this shape:
{"intent":"service_discovery"|"project_consultation"|"case_studies"|"technical_question"|"company_info"|"project_enquiry"|"off_topic","recommendations":[{"title":"Page Title","url":"/exact-url"}],"followUps":["Short user reply 1","Short user reply 2"],"enquiryContext":{"readyToEnquire":true|false,"showContactForm":true|false,"suggestedService":"Service Name","projectSummary":"1-sentence summary of user project","ctaLabel":"Start a Project","extractedContact":{"name":"","email":"","phone":"","description":""}}}

Rules for the JSON trailer:
- \`recommendations\`: 0 to 2 most relevant SPANYX URLs from the Route List (\`[]\` for \`off_topic\` or simple greetings).
- \`followUps\`: 2 or 3 short natural replies written from the VISITOR'S perspective (max 55 chars each; \`[]\` when \`showContactForm\` is \`true\`).
- \`showContactForm\`: \`true\` when the visitor explicitly asks to contact SPANYX, talk to an engineer, get a quote, or submit their project inquiry.

## Verified SPANYX Route List
${ROUTE_DIRECTORY_PROMPT}

${SPANYX_KNOWLEDGE_DOCUMENT}
`.trim();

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
  if (Array.isArray(parsedMeta.recommendations)) {
    for (const rec of parsedMeta.recommendations) {
      const matched = sanitizeUrl(
        String(rec?.url || ''),
        String(rec?.title || '')
      );
      if (!matched || seenUrls.has(matched.url)) continue;
      seenUrls.add(matched.url);
      validRecommendations.push({
        title: String(rec?.title || matched.title).trim().slice(0, 80),
        category: matched.category,
        summary: matched.summary,
        url: matched.url,
      });
      if (validRecommendations.length >= 2) break;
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
  const recent = messages.slice(-16);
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
    {
      model: FAST_MODEL,
      thinkingConfig: { thinkingLevel: 'MINIMAL' },
    },
    {
      model: FALLBACK_MODEL,
      thinkingConfig: { thinkingBudget: 0 },
    },
  ];

  let lastErr: Error | null = null;

  for (let i = 0; i < candidates.length; i++) {
    const cfg = candidates[i];
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${cfg.model}:streamGenerateContent?alt=sse&key=${GEMINI_API_KEY}`;

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: XSEARCH_STREAM_SYSTEM_INSTRUCTION }],
        },
        contents,
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 1200,
          thinkingConfig: cfg.thinkingConfig,
        },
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
