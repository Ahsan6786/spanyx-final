'use client';

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { createPortal, flushSync } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { trackLeadConversion } from '@/lib/analytics/gtm';

const CONTACT_NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/about#team' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'XSearch', href: '/xsearch' },
  { label: 'Career', href: '/careers' },
  { label: 'Blog', href: '/blog' },
];

export interface ContactPrefill {
  service?: string;
  message?: string;
}

export interface ContactOverlayHandle {
  openFrom: (btn: HTMLElement, prefill?: ContactPrefill) => void;
}

const AVAILABLE_SERVICES = [
  'AI & Machine Learning',
  'SaaS Development',
  'ERP & Management Systems',
  'Website Development',
  'Web Application Development',
  'Trading & FinTech Platforms',
  'Mobile App Development',
  'UI/UX Design',
  'Cloud & DevOps',
  'Custom Software Development',
  'Other',
];

function matchAvailableService(hint?: string): string {
  if (!hint) return '';
  const h = hint.toLowerCase();
  if (h.includes('ai') || h.includes('agent') || h.includes('llm')) {
    return 'AI & Machine Learning';
  }
  if (h.includes('saas') || h.includes('subscription')) {
    return 'SaaS Development';
  }
  if (h.includes('erp') || h.includes('management')) {
    return 'ERP & Management Systems';
  }
  if (h.includes('fintech') || h.includes('trading') || h.includes('crypto')) {
    return 'Trading & FinTech Platforms';
  }
  if (
    h.includes('website') ||
    h.includes('portfolio') ||
    h.includes('brand') ||
    h.includes('scroll') ||
    h.includes('animation')
  ) {
    return 'Website Development';
  }
  if (h.includes('web app')) {
    return 'Web Application Development';
  }
  if (h.includes('mobile') || h.includes('ios') || h.includes('android')) {
    return 'Mobile App Development';
  }
  return 'Custom Software Development';
}

export interface ContactOverlayProps {
  standalone?: boolean;
}

const ContactOverlay = forwardRef<ContactOverlayHandle, ContactOverlayProps>(
  function ContactOverlay({ standalone = false }, ref) {
    const router = useRouter();
    const overlayRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const originRef = useRef<HTMLElement | null>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [portalMounted, setPortalMounted] = useState(false);

    // Form state
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [pillState, setPillState] = useState<'compact' | 'message' | 'menu'>('compact');
    const pillTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const pillShrinkTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const runPillIntro = useCallback(() => {
      if (pillTimerRef.current) clearTimeout(pillTimerRef.current);
      if (pillShrinkTimerRef.current) clearTimeout(pillShrinkTimerRef.current);
      setPillState('compact');
      pillTimerRef.current = setTimeout(() => {
        setPillState('message');
        pillShrinkTimerRef.current = setTimeout(() => {
          setPillState((prev) => (prev === 'message' ? 'compact' : prev));
        }, 3500);
      }, 450);
    }, []);

    useEffect(() => {
      if (standalone) {
        runPillIntro();
        return () => {
          if (pillTimerRef.current) clearTimeout(pillTimerRef.current);
          if (pillShrinkTimerRef.current) clearTimeout(pillShrinkTimerRef.current);
        };
      }
      return undefined;
    }, [standalone, runPillIntro]);

    // Compute GPU clip-path inset matching the clicked button's exact screen coordinates
    const getButtonClipPath = (r?: DOMRect | null) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (!r || (r.width === 0 && r.height === 0)) {
        return `inset(50% 50% 50% 50% round 0px)`;
      }

      const top = Math.max(0, Math.min(vh, Math.round(r.top)));
      const left = Math.max(0, Math.min(vw, Math.round(r.left)));
      const right = Math.max(0, Math.min(vw, Math.round(vw - r.right)));
      const bottom = Math.max(0, Math.min(vh, Math.round(vh - r.bottom)));
      const radius = Math.min(24, Math.max(0, Math.round(r.height / 2)));

      return `inset(${top}px ${right}px ${bottom}px ${left}px round ${radius}px)`;
    };

    const close = useCallback(() => {
      const overlay = overlayRef.current;
      const origin = originRef.current;
      if (!overlay || !origin) return;

      if (pillTimerRef.current) clearTimeout(pillTimerRef.current);
      if (pillShrinkTimerRef.current) clearTimeout(pillShrinkTimerRef.current);
      setPillState('compact');
      overlay.classList.remove('show');
      const r = origin.getBoundingClientRect();
      overlay.classList.remove('full');
      overlay.style.clipPath = getButtonClipPath(r);
      overlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('contact-open');
      const btn = origin;
      timerRef.current = setTimeout(() => {
        overlay.classList.remove('open');
        btn.style.visibility = '';
        originRef.current = null;
      }, 620);
    }, []);

    const openFrom = useCallback((btn: HTMLElement, prefill?: ContactPrefill) => {
      if (!overlayRef.current) {
        flushSync(() => {
          setPortalMounted(true);
        });
      }
      const overlay = overlayRef.current;
      if (!overlay) return;

      if (prefill && formRef.current) {
        const serviceSelect = formRef.current.querySelector<HTMLSelectElement>(
          'select[name="service"]'
        );
        const matchedService = matchAvailableService(prefill.service);
        if (serviceSelect && matchedService) {
          serviceSelect.value = matchedService;
          serviceSelect.classList.remove('invalid');
        }
        const messageField = formRef.current.querySelector<HTMLTextAreaElement>(
          'textarea[name="message"]'
        );
        if (messageField && prefill.message) {
          messageField.value = prefill.message;
        }
      }

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      if (originRef.current && originRef.current !== btn) {
        originRef.current.style.visibility = '';
      }
      originRef.current = btn;

      const r = btn.getBoundingClientRect();
      const startClip = getButtonClipPath(r);

      overlay.style.transition = 'none';
      overlay.classList.remove('full', 'show');
      setPillState('compact');
      overlay.style.clipPath = startClip;
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      void overlay.offsetWidth;

      overlay.style.transition = '';
      document.body.classList.add('contact-open');
      btn.style.visibility = 'hidden';

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          // Full screen expansion with completely opened square corners
          overlay.style.clipPath = 'inset(0px 0px 0px 0px round 0px)';
          overlay.classList.add('full');
          overlay.classList.add('show');
        });
      });

      runPillIntro();
      setTimeout(() => {
        const firstInput = formRef.current?.querySelector('input');
        firstInput?.focus({ preventScroll: true });
      }, 520);
    }, [runPillIntro]);

    useImperativeHandle(ref, () => ({ openFrom }), [openFrom]);

    useEffect(() => {
      if (!portalMounted) return;
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          close();
        }
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }
      };
    }, [portalMounted, close]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = formRef.current;
      if (!form) return;

      setErrorMessage('');
      let hasError = false;

      // Validate required inputs
      form
        .querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[required]')
        .forEach((f) => {
          const bad =
            !f.value.trim() ||
            (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
          f.classList.toggle('invalid', bad);
          if (bad) hasError = true;
        });

      if (hasError) {
        setErrorMessage('Please fill in all required fields.');
        return;
      }

      setIsSubmitting(true);

      const formData = new FormData(form);
      const name = formData.get('name') as string;
      const email = formData.get('email') as string;
      const phone = formData.get('phone') as string;
      const service = formData.get('service') as string;
      const budget = '';
      const message = formData.get('message') as string;
      const _spx_hp = (formData.get('_spx_hp') as string) || '';

      const visitorId = typeof window !== 'undefined' ? localStorage.getItem('spx_vid') : null;
      const sessionId = typeof window !== 'undefined' ? localStorage.getItem('spx_sid') : null;
      const sourcePage = typeof window !== 'undefined' ? (window.location.pathname + window.location.search) : '/';

      try {
        const res = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            phone,
            interested_service: service,
            budget,
            message,
            visitor_id: visitorId,
            session_id: sessionId,
            source_page: sourcePage,
            _spx_hp,
          }),
        });

        const data = await res.json();
        if (res.ok && data.success) {
          trackLeadConversion({
            formName: standalone ? 'contact_page_form' : 'contact_overlay_form',
            leadType: 'contact_inquiry',
            interestedService: service || 'General Inquiry',
          });
          setSubmitSuccess(true);
          form.reset();
          setTimeout(() => {
            setSubmitSuccess(false);
            if (!standalone) close();
          }, 1800);
        } else {
          setErrorMessage(data.error || 'Submission failed. Please try again.');
        }
      } catch (err) {
        console.error('Lead submission network error:', err);
        setErrorMessage('Network connection error. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    };

    const handleStandaloneClose = useCallback(() => {
      if (typeof window !== 'undefined' && window.history.length > 1) {
        router.back();
      } else {
        router.push('/');
      }
    }, [router]);

    if (!standalone && !portalMounted) return null;

    const HeadingTag = standalone ? 'h1' : 'h2';

    const content = (
      <div
        className={
          standalone
            ? 'contact-overlay contact-overlay--standalone open full show'
            : 'contact-overlay'
        }
        id={standalone ? undefined : 'contactOverlay'}
        role={standalone ? undefined : 'dialog'}
        aria-modal={standalone ? undefined : 'true'}
        aria-labelledby="contactTitle"
        aria-hidden={standalone ? undefined : 'true'}
        ref={overlayRef}
      >
        <button
          className="contact-close"
          id={standalone ? undefined : 'contactClose'}
          aria-label="Close contact form"
          onClick={standalone ? handleStandaloneClose : close}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M3 3L15 15M15 3L3 15"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Cream-White Morphing Top Pill (Overlay only; standalone /contact uses DynamicIslandNav) */}
        {!standalone && (
          <div className="contact-cream-pill-wrap">
          <div
            className={`contact-cream-pill is-${pillState}`}
            onMouseEnter={() => {
              if (pillState === 'compact') setPillState('menu');
            }}
            onMouseLeave={() => {
              if (pillState === 'menu') setPillState('compact');
            }}
          >
            <button
              type="button"
              className="contact-cream-pill-face"
              onClick={() => {
                if (pillTimerRef.current) clearTimeout(pillTimerRef.current);
                if (pillShrinkTimerRef.current) clearTimeout(pillShrinkTimerRef.current);
                setPillState((prev) => (prev === 'menu' ? 'compact' : 'menu'));
              }}
              aria-expanded={pillState === 'menu'}
            >
              Menu
            </button>

            <button
              type="button"
              className="contact-cream-pill-msg"
              onClick={() => {
                if (pillShrinkTimerRef.current) clearTimeout(pillShrinkTimerRef.current);
                setPillState('compact');
                const firstInput = formRef.current?.querySelector('input');
                firstInput?.focus();
              }}
              tabIndex={pillState === 'message' ? 0 : -1}
            >
              Fill out the form below to book a free discovery call &amp; discuss your project
            </button>

            <nav
              className="contact-cream-pill-nav"
              aria-label="Site navigation"
              aria-hidden={pillState !== 'menu'}
            >
              {CONTACT_NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="contact-cream-pill-link"
                  tabIndex={pillState === 'menu' ? 0 : -1}
                  onClick={() => {
                    if (!standalone) close();
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        )}

        <div className="contact-inner">
          {/* Left Column: Heading, Description & Concise Value Statement */}
          <div className="contact-left">
            <HeadingTag id="contactTitle">Let’s Build Something Together</HeadingTag>
            <p className="contact-quote">
              Tell us about your project, and let’s explore how Spanyx can bring your ideas to life.
            </p>

            <div className="contact-points">
              <p>
                Rapid concept-to-deployment engineering with precision architecture and design.
              </p>
              <p>
                High-performance web apps, AI systems, cloud infrastructure, and custom software.
              </p>
            </div>

            <div className="contact-divider"></div>
            <p className="contact-brand">
              Spanyx &middot; Building smarter solutions
            </p>
            <a href="mailto:spanyx.ai@gmail.com" className="contact-email-link">
              spanyx.ai@gmail.com
            </a>

            <div className="spx-goodfirms-badge-wrap spx-goodfirms-badge-wrap--overlay">
              <div className="spx-goodfirms-badge">
                <img
                  src="/images/badges/goodfirm.webp"
                  alt="GoodFirms Verified Software Development Partner"
                  width={1311}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="spx-goodfirms-badge-img"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Clean, Compact, Laptop-Responsive Form */}
          <form
            className="contact-form"
            id="contactForm"
            name="contactForm"
            noValidate
            ref={formRef}
            onSubmit={handleSubmit}
            {...({
              toolname: 'submitSpanyxInquiry',
              tooldescription:
                'Submit a custom software, ERP, SaaS, or AI agent project inquiry to SPANYX.',
            } as React.FormHTMLAttributes<HTMLFormElement>)}
          >
            <input
              type="text"
              name="_spx_hp"
              defaultValue=""
              autoComplete="off"
              aria-hidden="true"
              style={{ display: 'none' }}
            />
            {/* Row 1: Full Name * & Work Email * */}
            <div className="row contact-form-row">
              <label className="half">
                FULL NAME *
                <input type="text" name="name" required autoComplete="name" placeholder="John Doe" />
              </label>

              <label className="half">
                WORK EMAIL *
                <input type="email" name="email" required autoComplete="email" placeholder="john@company.com" />
              </label>
            </div>

            {/* Row 2: Phone Number */}
            <label>
              PHONE NUMBER
              <input type="tel" name="phone" autoComplete="tel" placeholder="+1 (555) 000-0000" />
            </label>

            {/* Services Interested In * (Dropdown) */}
            <label>
              SERVICES INTERESTED IN *
              <select name="service" required defaultValue="">
                <option value="" disabled>Select a service of interest...</option>
                {AVAILABLE_SERVICES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>

            {/* Project Details */}
            <label>
              PROJECT DETAILS / ANYTHING ELSE?
              <textarea
                name="message"
                rows={3}
                placeholder="Share your goals, timeline, technical requirements, or any specific challenges..."
              />
            </label>

            {errorMessage && (
              <p className="contact-error-msg">{errorMessage}</p>
            )}

            <button type="submit" className="contact-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending Inquiry...' : 'Send Project Inquiry'}
            </button>

            {submitSuccess && (
              <p className="contact-thanks" id="contactThanks">
                ✓ Thanks! We&apos;ve received your project inquiry and will be in touch shortly.
              </p>
            )}
          </form>
        </div>
      </div>
    );

    return standalone ? content : createPortal(content, document.body);
  }
);

export default ContactOverlay;
