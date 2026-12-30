'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import DynamicIslandNav from '@/components/DynamicIslandNav';
import MobileFullscreenMenu from '@/components/MobileFullscreenMenu';
import ContactOverlay, {
  type ContactOverlayHandle,
  type ContactPrefill,
} from '@/components/ContactOverlay';
import { handleSmartBackNavigation } from '@/components/navigation/ScrollRestorationManager';
import { trackLeadConversion } from '@/lib/analytics/gtm';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

interface XSearchRecommendation {
  title: string;
  category: 'Service' | 'Industry' | 'Client Work' | 'Company';
  summary: string;
  url: string;
  mediaType?: 'video' | 'image';
  mediaUrl?: string;
  posterUrl?: string;
}

interface XSearchEnquiryContext {
  readyToEnquire: boolean;
  showContactForm?: boolean;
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

interface XSearchTurn {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
  intent?: string;
  recommendations?: XSearchRecommendation[];
  followUps?: string[];
  enquiryContext?: XSearchEnquiryContext;
}

const QUICK_STARTERS: Array<{ label: string; prompt: string }> = [
  {
    label: 'Services',
    prompt: 'Tell me about SPANYX services and what you build.',
  },
  {
    label: 'Client Work',
    prompt: 'Which client platforms and projects has SPANYX built?',
  },
  {
    label: 'SaaS & ERP',
    prompt: 'How does SPANYX build custom SaaS platforms and ERP systems?',
  },
  {
    label: 'AI Agents',
    prompt: 'Tell me about your AI agents and workflow automation capabilities.',
  },
  {
    label: 'About Us',
    prompt: 'Tell me about SPANYX, your tech stack, and code ownership.',
  },
];

function renderInlineSegments(
  text: string,
  isStreaming = false
): React.ReactNode[] {
  const safeText = isStreaming
    ? text.replace(/\[([^\]]+)\]\([^)]*$/, '$1')
    : text;

  const tokenRegex =
    /(\*\*\[[^\]]+\]\([^)]+\)\*\*|\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = safeText.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    const boldLinkMatch = part.match(/^\*\*\[([^\]]+)\]\(([^)]+)\)\*\*$/);
    if (boldLinkMatch) {
      const [, label, href] = boldLinkMatch;
      if (href.startsWith('/')) {
        return (
          <Link key={idx} href={href} className="xs-inline-link">
            <strong>{label}</strong>
          </Link>
        );
      }
      if (href.startsWith('https://wa.me/')) {
        return (
          <a
            key={idx}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="xs-inline-link"
          >
            <strong>{label}</strong>
          </a>
        );
      }
      return <strong key={idx}>{label}</strong>;
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="xs-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (href.startsWith('/')) {
        return (
          <Link key={idx} href={href} className="xs-inline-link">
            {label}
          </Link>
        );
      }
      if (href.startsWith('https://wa.me/')) {
        return (
          <a
            key={idx}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="xs-inline-link"
          >
            {label}
          </a>
        );
      }
      return <span key={idx}>{label}</span>;
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

type ParsedBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'points'; items: Array<{ num: string; body: string }> };

function parseStructuredBlocks(content: string): ParsedBlock[] {
  const rawLines = content
    .split('\n')
    .map((line) => line.replace(/^\s*[-*•]\s+/, '').trim())
    .filter(Boolean);

  const blocks: ParsedBlock[] = [];

  for (const line of rawLines) {
    const numMatch = line.match(/^(\d+)[.)]\s+(.+)$/);
    if (numMatch) {
      const formattedNum = numMatch[1].padStart(2, '0');
      const body = numMatch[2].trim();
      const prev = blocks[blocks.length - 1];
      if (prev && prev.kind === 'points') {
        prev.items.push({ num: formattedNum, body });
      } else {
        blocks.push({ kind: 'points', items: [{ num: formattedNum, body }] });
      }
    } else {
      blocks.push({ kind: 'paragraph', text: line });
    }
  }

  return blocks;
}

function FormattedReply({
  content,
  isStreaming = false,
}: {
  content: string;
  isStreaming?: boolean;
}) {
  const blocks = parseStructuredBlocks(content);

  return (
    <div className="xs-prose">
      {blocks.map((block, idx) => {
        if (block.kind === 'points') {
          return (
            <div key={idx} className="xs-points-stack">
              {block.items.map((item, pIdx) => (
                <div key={pIdx} className="xs-point-row">
                  <span className="xs-point-num">{item.num}</span>
                  <div className="xs-point-body">
                    {renderInlineSegments(item.body, isStreaming)}
                  </div>
                </div>
              ))}
            </div>
          );
        }

        return (
          <p key={idx} className="xs-prose-para">
            {renderInlineSegments(block.text, isStreaming)}
          </p>
        );
      })}
    </div>
  );
}

const SPANYX_INSTAGRAM_URL =
  'https://www.instagram.com/spany_x?bqrl=MXVrZ3o3NThyN3lmdA%3D%3D';

interface ContactSubmissionResult {
  name: string;
  phone: string;
  email: string;
}

function DockContactCard({
  suggestedService,
  conversationContext,
  extractedContact,
  onSubmitted,
}: {
  suggestedService?: string;
  conversationContext: string;
  extractedContact?: {
    name?: string;
    email?: string;
    phone?: string;
    description?: string;
  };
  onSubmitted: (result: ContactSubmissionResult) => void;
}) {
  const [name, setName] = useState(extractedContact?.name || '');
  const [phone, setPhone] = useState(extractedContact?.phone || '');
  const [email, setEmail] = useState(extractedContact?.email || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    if (extractedContact?.name && !name) setName(extractedContact.name);
    if (extractedContact?.phone && !phone) setPhone(extractedContact.phone);
    if (extractedContact?.email && !email) setEmail(extractedContact.email);
  }, [extractedContact, name, phone, email]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorText('');

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();

    if (!cleanName) {
      setErrorText('Please enter your name.');
      return;
    }
    if (!cleanPhone || cleanPhone.replace(/\D/g, '').length < 7) {
      setErrorText('Please enter a valid mobile number.');
      return;
    }
    if (!cleanEmail || !/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      setErrorText('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    let visitorId: string | null = null;
    let sessionId: string | null = null;
    try {
      visitorId = localStorage.getItem('spx_vid');
      sessionId = localStorage.getItem('spx_sid');
    } catch {
      // Ignore storage errors
    }

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          interested_service: suggestedService || 'Custom Software Development',
          message:
            extractedContact?.description ||
            conversationContext ||
            'Requested contact via XSearch.',
          preferred_contact_method: 'Phone / Email',
          visitor_id: visitorId,
          session_id: sessionId,
          source_page: '/xsearch',
          _spx_hp: '',
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Could not submit inquiry. Please try again.');
      }
      trackLeadConversion({
        formName: 'xsearch_lead_form',
        leadType: 'xsearch_inquiry',
        interestedService: suggestedService || 'Custom Software Development',
        pagePath: '/xsearch',
      });
      onSubmitted({
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
      });
    } catch (err: any) {
      setErrorText(
        err instanceof Error && err.message
          ? err.message
          : 'Network error while submitting. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="xs-dock-contact-card" onSubmit={handleSubmit} noValidate>
      <div className="xs-dock-contact-title">Leave your contact details</div>

      <div className="xs-dock-contact-fields">
        <label className="xs-dock-contact-row">
          <svg
            className="xs-dock-field-icon"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="8" cy="5.5" r="2.75" stroke="currentColor" strokeWidth="1.4" />
            <path
              d="M3 13.5C3.5 11.1 5.4 9.75 8 9.75C10.6 9.75 12.5 11.1 13 13.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="text"
            className="xs-dock-contact-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            required
            autoComplete="name"
          />
        </label>

        <label className="xs-dock-contact-row">
          <svg
            className="xs-dock-field-icon"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.2 2.8C3.2 2.36 3.56 2 4 2H5.8C6.18 2 6.5 2.27 6.57 2.64L7.02 4.86C7.08 5.18 6.94 5.5 6.67 5.68L5.54 6.44C6.24 7.98 7.52 9.26 9.06 9.96L9.82 8.83C10 8.56 10.32 8.42 10.64 8.48L12.86 8.93C13.23 9 13.5 9.32 13.5 9.7V11.5C13.5 11.94 13.14 12.3 12.7 12.3C7.45 12.3 3.2 8.05 3.2 2.8Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
          </svg>
          <input
            type="tel"
            className="xs-dock-contact-input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Mobile number"
            aria-label="Mobile number"
            required
            autoComplete="tel"
          />
        </label>

        <label className="xs-dock-contact-row">
          <svg
            className="xs-dock-field-icon"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="3.25"
              width="12"
              height="9.5"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M2.5 4.25L8 8.35L13.5 4.25"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <input
            type="email"
            className="xs-dock-contact-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            aria-label="Email"
            required
            autoComplete="email"
          />
        </label>
      </div>

      {errorText && (
        <div className="xs-dock-contact-error" role="alert">
          {errorText}
        </div>
      )}

      <button
        type="submit"
        className="xs-dock-contact-submit"
        disabled={isSubmitting}
      >
        <span>{isSubmitting ? 'Submitting...' : 'LEAVE CONTACT'}</span>
        <span aria-hidden="true">&rarr;</span>
      </button>
    </form>
  );
}

export default function XSearchExperience() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const streamRef = useRef<HTMLDivElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const inFlightRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const hasConsumedInitialQueryRef = useRef(false);
  const lastAnchoredTurnIdRef = useRef<string | null>(null);
  const userScrolledManuallyRef = useRef(false);

  const [turns, setTurns] = useState<XSearchTurn[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasFirstChunk, setHasFirstChunk] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedTurns, setLastFailedTurns] = useState<XSearchTurn[] | null>(
    null
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [manualContactOpen, setManualContactOpen] = useState(false);
  const [contactSubmittedData, setContactSubmittedData] =
    useState<ContactSubmissionResult | null>(null);

  const isConversationActive = turns.length > 0;
  const userQuestionCount = turns.filter((t) => t.role === 'user').length;
  const lastAssistantTurn = [...turns]
    .reverse()
    .find((t) => t.role === 'assistant');
  const isReplyDone = Boolean(
    lastAssistantTurn && !lastAssistantTurn.isStreaming && !isLoading
  );
  const showDockContactCard =
    !contactSubmittedData &&
    isReplyDone &&
    (manualContactOpen ||
      lastAssistantTurn?.intent === 'off_topic' ||
      lastAssistantTurn?.intent === 'project_enquiry' ||
      Boolean(lastAssistantTurn?.enquiryContext?.showContactForm) ||
      userQuestionCount >= 3);

  const conversationSummaryForLead = [
    lastAssistantTurn?.enquiryContext?.projectSummary,
    turns
      .filter((t) => t.role === 'user')
      .map((t, i) => `Q${i + 1}: ${t.content}`)
      .join('\n'),
  ]
    .filter(Boolean)
    .join('\n\nConversation:\n');

  useEffect(() => {
    if (!contactSubmittedData || typeof window === 'undefined') return;
    const rafId = requestAnimationFrame(() => {
      confirmationRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'end',
      });
    });
    return () => cancelAnimationFrame(rafId);
  }, [contactSubmittedData]);

  // Prewarm backend -> Gemini TLS connection immediately on mount for instant first reply
  useEffect(() => {
    fetch('/api/xsearch', { method: 'GET', cache: 'no-store' }).catch(() => {});
  }, []);

  const syncTextareaHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(160, el.scrollHeight)}px`;
  }, []);

  useEffect(() => {
    syncTextareaHeight();
  }, [input, syncTextareaHeight]);

  const lastTurn = turns[turns.length - 1];
  const lastTurnId = lastTurn?.id ?? null;
  const lastTurnRole = lastTurn?.role ?? null;
  const lastTurnLength = lastTurn?.content.length ?? 0;

  // Pause auto-anchoring if the user manually scrolls while reading a reply
  useEffect(() => {
    if (!isConversationActive || typeof window === 'undefined') return;
    const markManualScroll = () => {
      userScrolledManuallyRef.current = true;
    };
    window.addEventListener('wheel', markManualScroll, { passive: true });
    window.addEventListener('touchmove', markManualScroll, { passive: true });
    return () => {
      window.removeEventListener('wheel', markManualScroll);
      window.removeEventListener('touchmove', markManualScroll);
    };
  }, [isConversationActive]);

  // Anchor scroll to the TOP of the latest question/answer so long replies never auto-scroll down past their opening lines
  useEffect(() => {
    if (!isConversationActive || !lastTurnId || typeof window === 'undefined') return;

    const rafId = requestAnimationFrame(() => {
      if (userScrolledManuallyRef.current) return;

      const streamEl = streamRef.current;
      if (!streamEl) return;

      const headerEl = document.querySelector('.xs-header') as HTMLElement | null;
      const headerHeight = headerEl?.getBoundingClientRect().height ?? 70;
      const topBreathing = window.innerWidth <= 768 ? 20 : 32;
      const scrollOffset = headerHeight + topBreathing;

      // Determine anchor element:
      // - When an assistant turn is active, prefer anchoring its preceding compact user prompt
      //   so both question & answer top show together; if the prompt is tall, anchor the answer top directly.
      let anchorEl: HTMLElement | null = null;
      if (lastTurnRole === 'assistant') {
        const assistantEl = streamEl.querySelector<HTMLElement>(
          `[data-turn-id="${lastTurnId}"]`
        );
        const prevUserTurn = turns[turns.length - 2];
        const prevUserEl =
          prevUserTurn?.role === 'user'
            ? streamEl.querySelector<HTMLElement>(
                `[data-turn-id="${prevUserTurn.id}"]`
              )
            : null;

        if (prevUserEl && prevUserEl.offsetHeight <= 110) {
          anchorEl = prevUserEl;
        } else {
          anchorEl = assistantEl;
        }
      } else {
        anchorEl = streamEl.querySelector<HTMLElement>(
          `[data-turn-id="${lastTurnId}"]`
        );
      }

      if (!anchorEl) return;

      const rect = anchorEl.getBoundingClientRect();
      const anchorDocTop = rect.top + window.scrollY;
      const desiredTop = Math.max(0, Math.round(anchorDocTop - scrollOffset));
      const maxScrollY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const clampedTop = Math.min(desiredTop, maxScrollY);

      const isNewTurn = lastAnchoredTurnIdRef.current !== lastTurnId;
      if (isNewTurn) {
        lastAnchoredTurnIdRef.current = lastTurnId;
        if (Math.abs(window.scrollY - clampedTop) > 12) {
          window.scrollTo({
            top: clampedTop,
            behavior: 'smooth',
          });
        }
        return;
      }

      // While streaming a multi-turn reply, only finish sliding the anchor UP to the top of the viewport
      // if it started lower because the page wasn't tall enough yet — never scroll past desiredTop.
      if (window.scrollY < clampedTop - 4) {
        window.scrollTo({
          top: clampedTop,
          behavior: 'auto',
        });
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [
    isConversationActive,
    turns,
    lastTurnId,
    lastTurnRole,
    lastTurnLength,
    isLoading,
    hasFirstChunk,
  ]);

  const getLatestPrefill = useCallback((): ContactPrefill | undefined => {
    for (let i = turns.length - 1; i >= 0; i--) {
      const ctx = turns[i].enquiryContext;
      if (ctx && (ctx.projectSummary || ctx.suggestedService)) {
        return {
          service: ctx.suggestedService,
          message: ctx.projectSummary,
        };
      }
    }
    const userQuestions = turns
      .filter((t) => t.role === 'user')
      .map((t) => t.content)
      .slice(-3);
    if (userQuestions.length > 0) {
      return {
        message: userQuestions.join('\n'),
      };
    }
    return undefined;
  }, [turns]);

  const handleOpenContact = useCallback(
    (btnEl: HTMLElement, explicitPrefill?: ContactPrefill) => {
      contactOverlayRef.current?.openFrom(
        btnEl,
        explicitPrefill || getLatestPrefill()
      );
    },
    [getLatestPrefill]
  );

  const submitConversation = useCallback(
    async (conversationTurns: XSearchTurn[]) => {
      if (inFlightRef.current) return;
      inFlightRef.current = true;
      userScrolledManuallyRef.current = false;
      setIsLoading(true);
      setHasFirstChunk(false);
      setErrorMsg(null);
      setLastFailedTurns(null);

      const streamingTurnId = `ast_${Date.now()}`;
      const controller = new AbortController();
      abortControllerRef.current = controller;
      const clientTimeout = setTimeout(() => controller.abort(), 22000);

      let visitorId: string | null = null;
      let sessionId: string | null = null;
      try {
        visitorId = localStorage.getItem('spx_vid');
        sessionId = localStorage.getItem('spx_sid');
      } catch {
        // Ignore storage errors
      }

      try {
        const res = await fetch('/api/xsearch', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            stream: true,
            messages: conversationTurns.map((t) => ({
              role: t.role,
              content: t.content,
            })),
            visitor_id: visitorId,
            session_id: sessionId,
          }),
          signal: controller.signal,
        });

        clearTimeout(clientTimeout);

        const contentType = res.headers.get('content-type') || '';

        if (!res.ok) {
          const errJson = await res.json().catch(() => null);
          throw new Error(
            errJson?.error ||
              'XSearch could not process that request right now. Please try again.'
          );
        }

        if (contentType.includes('text/event-stream') && res.body) {
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';
          let mountedStreamTurn = false;
          let receivedDone = false;

          const upsertStreamingTurn = (patch: Partial<XSearchTurn>) => {
            setTurns((prev) => {
              const idx = prev.findIndex((t) => t.id === streamingTurnId);
              if (idx === -1) {
                return [
                  ...prev,
                  {
                    id: streamingTurnId,
                    role: 'assistant',
                    content: '',
                    isStreaming: true,
                    ...patch,
                  },
                ];
              }
              const next = [...prev];
              next[idx] = { ...next[idx], ...patch };
              return next;
            });
          };

          const handleEventBlock = (block: string) => {
            const lines = block.split('\n');
            let eventName = 'message';
            let dataStr = '';
            for (const l of lines) {
              if (l.startsWith('event:')) {
                eventName = l.slice(6).trim();
              } else if (l.startsWith('data:')) {
                dataStr += l.slice(5).trim();
              }
            }
            if (!dataStr) return;
            const parsed = JSON.parse(dataStr);

            if (eventName === 'delta' && typeof parsed.reply === 'string') {
              if (!mountedStreamTurn) {
                mountedStreamTurn = true;
                setHasFirstChunk(true);
              }
              upsertStreamingTurn({
                content: parsed.reply,
                isStreaming: true,
              });
            } else if (eventName === 'done' && typeof parsed.reply === 'string') {
              receivedDone = true;
              setHasFirstChunk(true);
              upsertStreamingTurn({
                content: parsed.reply,
                isStreaming: false,
                intent: parsed.intent,
                recommendations: Array.isArray(parsed.recommendations)
                  ? parsed.recommendations
                  : [],
                followUps: Array.isArray(parsed.followUps)
                  ? parsed.followUps
                  : [],
                enquiryContext: parsed.enquiryContext,
              });
            } else if (eventName === 'error') {
              throw new Error(
                parsed?.error || 'Unable to complete XSearch response.'
              );
            }
          };

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const blocks = buffer.split('\n\n');
            buffer = blocks.pop() || '';
            for (const b of blocks) {
              if (b.trim()) handleEventBlock(b);
            }
          }

          if (buffer.trim()) {
            handleEventBlock(buffer);
          }

          if (!receivedDone && mountedStreamTurn) {
            upsertStreamingTurn({ isStreaming: false });
          }
          return;
        }

        // JSON fallback
        const data = await res.json();
        if (!data?.reply) {
          throw new Error('Empty response from XSearch.');
        }

        setHasFirstChunk(true);
        setTurns((prev) => [
          ...prev,
          {
            id: streamingTurnId,
            role: 'assistant',
            content: data.reply,
            isStreaming: false,
            intent: data.intent,
            recommendations: Array.isArray(data.recommendations)
              ? data.recommendations
              : [],
            followUps: Array.isArray(data.followUps) ? data.followUps : [],
            enquiryContext: data.enquiryContext,
          },
        ]);
      } catch (err: any) {
        clearTimeout(clientTimeout);
        if (err?.name === 'AbortError' && !inFlightRef.current) {
          setTurns((prev) =>
            prev.map((t) =>
              t.id === streamingTurnId ? { ...t, isStreaming: false } : t
            )
          );
          return;
        }
        setTurns((prev) =>
          prev.filter((t) => !(t.id === streamingTurnId && !t.content))
        );
        const friendly =
          err?.name === 'AbortError'
            ? 'Request timed out. Please try again.'
            : err instanceof Error && err.message
            ? err.message
            : 'Network error while reaching XSearch. Please try again.';
        setErrorMsg(friendly);
        setLastFailedTurns(conversationTurns);
      } finally {
        inFlightRef.current = false;
        abortControllerRef.current = null;
        setIsLoading(false);
      }
    },
    []
  );

  const handleSendMessage = useCallback(
    (rawPrompt?: string) => {
      if (inFlightRef.current) return;
      const text = (typeof rawPrompt === 'string' ? rawPrompt : input).trim();
      if (!text) return;

      const userTurn: XSearchTurn = {
        id: `usr_${Date.now()}`,
        role: 'user',
        content: text.slice(0, 1500),
      };

      const updatedTurns = [...turns, userTurn];
      userScrolledManuallyRef.current = false;
      setTurns(updatedTurns);
      if (typeof rawPrompt !== 'string') {
        setInput('');
      }
      void submitConversation(updatedTurns);
    },
    [input, turns, submitConversation]
  );

  useEffect(() => {
    if (hasConsumedInitialQueryRef.current) return;
    const initialQ = searchParams?.get('q')?.trim();
    if (initialQ) {
      hasConsumedInitialQueryRef.current = true;
      handleSendMessage(initialQ);
    }
  }, [searchParams, handleSendMessage]);

  const handleStopRequest = () => {
    inFlightRef.current = false;
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsLoading(false);
  };

  const handleResetChat = () => {
    handleStopRequest();
    lastAnchoredTurnIdRef.current = null;
    userScrolledManuallyRef.current = false;
    setTurns([]);
    setManualContactOpen(false);
    setContactSubmittedData(null);
    setInput('');
    setErrorMsg(null);
    setLastFailedTurns(null);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setTimeout(() => {
      textareaRef.current?.focus();
    }, 40);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const renderInputBar = (placeholder: string, attachRef = true) => (
    <div className="xs-input-shell">
      <textarea
        ref={attachRef ? textareaRef : undefined}
        value={input}
        onChange={(e) => {
          setInput(e.target.value.slice(0, 1500));
          e.currentTarget.style.height = 'auto';
          e.currentTarget.style.height = `${Math.min(160, e.currentTarget.scrollHeight)}px`;
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={1}
        className="xs-textarea"
        aria-label="Ask XSearch"
        disabled={isLoading}
      />

      {isLoading ? (
        <button
          type="button"
          className="xs-stop-pill"
          onClick={handleStopRequest}
          aria-label="Stop response"
        >
          Stop
        </button>
      ) : (
        <button
          type="button"
          className="xs-submit-btn"
          onClick={() => handleSendMessage()}
          disabled={!input.trim()}
          aria-label="Send message"
        >
          &uarr;
        </button>
      )}
    </div>
  );

  return (
    <div className="xs-page">
      {/* Centered Menu Button (Dynamic Island on desktop) */}
      <DynamicIslandNav onOpenContact={(btn) => handleOpenContact(btn)} />

      {/* Top Navigation Bar: Back Button + Centered Menu + Black Action Pills */}
      <header
        className={['xs-header', isConversationActive && 'is-chat']
          .filter(Boolean)
          .join(' ')}
      >
        <div className="xs-header-inner">
          <div className="xs-header-left">
            <Link
              href="/"
              className="sdp-circle-back-btn xs-back-btn"
              title="Back to Home"
              aria-label="Back to Home"
              onClick={(e) =>
                handleSmartBackNavigation(e, router, '/', {
                  requireParentMatch: false,
                })
              }
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <div className="xs-header-actions">
            {isConversationActive && (
              <button
                type="button"
                className="xs-nav-black-btn"
                onClick={handleResetChat}
              >
                New search
              </button>
            )}

            <button
              type="button"
              className="xs-nav-black-btn xs-mobile-menu-trigger"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              Menu
            </button>

            <button
              type="button"
              className="xs-nav-black-btn xs-hide-mobile"
              onClick={(e) => handleOpenContact(e.currentTarget)}
            >
              Contact us
            </button>

            <Link
              href="/"
              className="xs-nav-black-btn xs-close-btn"
              onClick={(e) =>
                handleSmartBackNavigation(e, router, '/', {
                  requireParentMatch: false,
                })
              }
            >
              Close
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="xs-main">
        {!isConversationActive ? (
          /* ================================================================
             WELCOME STATE — Centered Hey there! + Bottom Composer on Mobile
             ================================================================ */
          <section className="xs-welcome" aria-labelledby="xs-heading">
            <div className="xs-welcome-inner">
              <div className="xs-welcome-center">
                <p className="xs-welcome-caption">
                  Hey there! &middot; XSearch by SPANYX
                </p>
                <h1 id="xs-heading" className="xs-welcome-heading">
                  AI Solution &amp; Software Project Discovery
                </h1>

                <div className="xs-welcome-input-desktop">
                  {renderInputBar('How can we help you?', true)}
                </div>

                <div className="xs-quick-row" aria-label="Quick topics">
                  {QUICK_STARTERS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      className="xs-quick-btn"
                      onClick={() => handleSendMessage(item.prompt)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="xs-welcome-input-mobile">
                {renderInputBar('How can we help you?', false)}
              </div>
            </div>
          </section>
        ) : (
          /* ================================================================
             CONVERSATION STATE — Nearly Full-Width, Structured, Zero Underlines
             ================================================================ */
          <section className="xs-chat" aria-label="XSearch Conversation">
            <div className="xs-wide-container">
              <div
                ref={streamRef}
                className={[
                  'xs-stream',
                  showDockContactCard && 'has-contact-dock',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-live="polite"
              >
                {turns.map((turn, idx) => {
                  const isLastAssistantTurn =
                    turn.role === 'assistant' && idx === turns.length - 1;

                  if (turn.role === 'user') {
                    return (
                      <div
                        key={turn.id}
                        data-turn-id={turn.id}
                        className="xs-msg xs-msg-user"
                      >
                        <div className="xs-user-text">{turn.content}</div>
                      </div>
                    );
                  }

                  const hideInlineExtras =
                    showDockContactCard || Boolean(contactSubmittedData);

                  const recs = !turn.isStreaming ? turn.recommendations || [] : [];
                  const mediaRecs = recs.filter((rec) => Boolean(rec.mediaUrl)).slice(0, 2);
                  const pillRecs = recs.filter((rec) => !rec.mediaUrl).slice(0, 2);

                  const hasLinks =
                    !turn.isStreaming &&
                    (pillRecs.length > 0 ||
                      (Boolean(turn.enquiryContext?.readyToEnquire) &&
                        !hideInlineExtras));

                  return (
                    <div
                      key={turn.id}
                      data-turn-id={turn.id}
                      className="xs-msg xs-msg-assistant"
                    >
                      <div className="xs-answer">
                        <span className="xs-author-label">XSearch</span>

                        <FormattedReply
                          content={turn.content}
                          isStreaming={Boolean(turn.isStreaming)}
                        />

                        {mediaRecs.length > 0 && (
                          <>
                            <h2 className="xs-sr-only">Recommended SPANYX Solutions</h2>
                            <div className="xs-solutions-grid">
                            {mediaRecs.map((rec) => (
                              <Link
                                key={rec.url}
                                href={rec.url}
                                className="xs-solution-card"
                              >
                                <div className="xs-solution-media">
                                  {rec.mediaType === 'video' ? (
                                    <video
                                      src={rec.mediaUrl}
                                      poster={rec.posterUrl}
                                      autoPlay
                                      muted
                                      loop
                                      playsInline
                                      preload="metadata"
                                      className="xs-solution-media-el"
                                    />
                                  ) : (
                                    <img
                                      src={rec.mediaUrl}
                                      alt={rec.title}
                                      width={640}
                                      height={400}
                                      loading="lazy"
                                      decoding="async"
                                      className="xs-solution-media-el"
                                    />
                                  )}
                                </div>
                                <div className="xs-solution-body">
                                  <span className="xs-solution-cat">
                                    {rec.category}
                                  </span>
                                  <h3 className="xs-solution-title">
                                    <span>{rec.title}</span>
                                    <span aria-hidden="true">&rarr;</span>
                                  </h3>
                                  {rec.summary && (
                                    <p className="xs-solution-summary">
                                      {rec.summary}
                                    </p>
                                  )}
                                </div>
                              </Link>
                            ))}
                            </div>
                          </>
                        )}

                        {(hasLinks ||
                          turn.content.toLowerCase().includes('whatsapp') ||
                          turn.content.includes('wa.me')) && (
                          <div className="xs-links-row">
                            {pillRecs.map((rec) => (
                              <Link
                                key={rec.url}
                                href={rec.url}
                                className="xs-page-pill"
                              >
                                <span>{rec.title}</span>
                                <span aria-hidden="true">&rarr;</span>
                              </Link>
                            ))}

                            {(turn.content.toLowerCase().includes('whatsapp') ||
                              turn.content.includes('wa.me') ||
                              turn.enquiryContext?.readyToEnquire) &&
                              !hideInlineExtras && (
                                <a
                                  href={buildWhatsAppUrl(
                                    turn.enquiryContext?.projectSummary
                                      ? `Hi SPANYX Team, I would like to schedule a meeting on WhatsApp regarding: ${turn.enquiryContext.projectSummary}`
                                      : undefined
                                  )}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="xs-page-pill xs-whatsapp-pill"
                                >
                                  <span>Schedule Meeting on WhatsApp</span>
                                  <span aria-hidden="true">&rarr;</span>
                                </a>
                              )}

                            {turn.enquiryContext?.readyToEnquire &&
                              !hideInlineExtras && (
                                <button
                                  type="button"
                                  className="xs-enquiry-btn"
                                  onClick={() => setManualContactOpen(true)}
                                >
                                  <span>
                                    {turn.enquiryContext.ctaLabel ||
                                      'Start a project'}
                                  </span>
                                  <span aria-hidden="true">&rarr;</span>
                                </button>
                              )}
                          </div>
                        )}

                        {isLastAssistantTurn &&
                          !turn.isStreaming &&
                          !isLoading &&
                          !hideInlineExtras &&
                          turn.followUps &&
                          turn.followUps.length > 0 && (
                            <div className="xs-followups-row">
                              {turn.followUps.map((question) => (
                                <button
                                  key={question}
                                  type="button"
                                  className="xs-followup-btn"
                                  onClick={() => handleSendMessage(question)}
                                >
                                  {question}
                                </button>
                              ))}
                            </div>
                          )}
                      </div>
                    </div>
                  );
                })}

                {showDockContactCard &&
                  lastAssistantTurn?.intent !== 'off_topic' &&
                  lastAssistantTurn?.intent !== 'project_enquiry' &&
                  !lastAssistantTurn?.enquiryContext?.showContactForm && (
                    <div className="xs-msg xs-msg-assistant">
                      <div className="xs-answer">
                        <span className="xs-author-label">XSearch</span>
                        <div className="xs-prose">
                          <p className="xs-prose-para">
                            Leave your contact &mdash; the SPANYX team will get back to you and answer everything personally, in the context of your project.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                {contactSubmittedData && (
                  <div ref={confirmationRef} className="xs-confirmation-thread">
                    {lastAssistantTurn?.intent !== 'off_topic' &&
                      lastAssistantTurn?.intent !== 'project_enquiry' &&
                      !lastAssistantTurn?.enquiryContext?.showContactForm && (
                        <div className="xs-msg xs-msg-assistant">
                          <div className="xs-answer">
                            <span className="xs-author-label">XSearch</span>
                            <div className="xs-prose">
                              <p className="xs-prose-para">
                                Leave your contact &mdash; the SPANYX team will get back to you and answer everything personally, in the context of your project.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                    <div className="xs-msg xs-msg-user">
                      <div className="xs-user-text">
                        {contactSubmittedData.name}, {contactSubmittedData.phone}, {contactSubmittedData.email}
                      </div>
                    </div>

                    <div className="xs-msg xs-msg-assistant" role="status">
                      <div className="xs-answer">
                        <span className="xs-author-label">XSearch</span>
                        <div className="xs-prose">
                          <p className="xs-prose-para xs-confirm-title">
                            <span className="xs-confirm-check" aria-hidden="true">
                              &#10003;
                            </span>
                            <span>Request received!</span>
                          </p>
                          <p className="xs-prose-para">
                            The SPANYX team has received your request along with the conversation context. We&apos;ll get back to you within 24 hours with specific thoughts and next steps.
                          </p>
                        </div>

                        <div className="xs-links-row">
                          <a
                            href={SPANYX_INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="xs-follow-btn"
                          >
                            <span>Follow</span>
                            <span aria-hidden="true">&#8599;</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {isLoading && !hasFirstChunk && (
                  <div className="xs-msg xs-msg-assistant" role="status">
                    <span className="xs-thinking-text">Thinking...</span>
                  </div>
                )}

                {errorMsg && (
                  <div className="xs-error-row" role="alert">
                    <span>{errorMsg}</span>
                    {lastFailedTurns && (
                      <button
                        type="button"
                        className="xs-retry-btn"
                        onClick={() => void submitConversation(lastFailedTurns)}
                      >
                        Retry
                      </button>
                    )}
                  </div>
                )}

                <div className="xs-thread-end" aria-hidden="true" />
              </div>
            </div>

            {!contactSubmittedData && (
              <div className="xs-dock">
                <div className="xs-wide-container">
                  {showDockContactCard ? (
                    <DockContactCard
                      suggestedService={
                        lastAssistantTurn?.enquiryContext?.suggestedService
                      }
                      conversationContext={conversationSummaryForLead}
                      extractedContact={
                        lastAssistantTurn?.enquiryContext?.extractedContact
                      }
                      onSubmitted={(result) => {
                        setManualContactOpen(false);
                        setContactSubmittedData(result);
                      }}
                    />
                  ) : (
                    renderInputBar('Write a message...')
                  )}
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      <MobileFullscreenMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenContact={(btn) => handleOpenContact(btn)}
      />

      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
