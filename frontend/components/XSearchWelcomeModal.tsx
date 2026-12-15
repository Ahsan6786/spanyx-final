'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SESSION_STORAGE_KEY = 'spx_xsearch_welcome_seen';
const APPEAR_DELAY_MS = 10_000;
const EXIT_DURATION_MS = 450;

export default function XSearchWelcomeModal() {
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);
  pathnameRef.current = pathname;

  const [mounted, setMounted] = useState(false);
  const [entered, setEntered] = useState(false);
  const [closing, setClosing] = useState(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  // If the user navigates into /xsearch or /admin while open, close immediately
  useEffect(() => {
    if (
      mounted &&
      (pathname?.startsWith('/xsearch') || pathname?.startsWith('/admin'))
    ) {
      setMounted(false);
      setEntered(false);
      setClosing(false);
    }
  }, [pathname, mounted]);

  // Schedule 10-second delayed appearance once per browser session (after cookie consent is resolved)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      if (sessionStorage.getItem(SESSION_STORAGE_KEY) === '1') {
        return;
      }
    } catch {
      // Ignore restricted storage environments
    }

    const startPath = pathnameRef.current || '';
    if (startPath.startsWith('/admin') || startPath.startsWith('/xsearch')) {
      return;
    }

    let timer: ReturnType<typeof setTimeout> | null = null;
    const scheduleModal = () => {
      if (timer) return;
      timer = setTimeout(() => {
        const currentPath = pathnameRef.current || '';
        if (
          currentPath.startsWith('/admin') ||
          currentPath.startsWith('/xsearch')
        ) {
          return;
        }

        try {
          if (sessionStorage.getItem(SESSION_STORAGE_KEY) === '1') {
            return;
          }
          sessionStorage.setItem(SESSION_STORAGE_KEY, '1');
        } catch {
          // Ignore restricted storage environments
        }

        prevFocusRef.current = document.activeElement as HTMLElement | null;
        setMounted(true);
      }, APPEAR_DELAY_MS);
    };

    const hasConsentResolved = (() => {
      try {
        return Boolean(localStorage.getItem('spx_consent_preferences'));
      } catch {
        return true;
      }
    })();

    if (hasConsentResolved) {
      scheduleModal();
      return () => {
        if (timer) clearTimeout(timer);
      };
    }

    const onConsentResolved = () => {
      scheduleModal();
    };
    window.addEventListener('spx-consent-resolved', onConsentResolved, { once: true });
    return () => {
      window.removeEventListener('spx-consent-resolved', onConsentResolved);
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Trigger smooth 3-second entrance transition on the frame after mount
  useEffect(() => {
    if (!mounted) return;
    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setEntered(true);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [mounted]);

  // Lock background page scrolling while full-screen modal is visible
  useEffect(() => {
    if (!mounted) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mounted]);

  const handleDismiss = useCallback(() => {
    if (closing) return;
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, '1');
    } catch {
      // Ignore restricted storage environments
    }
    setClosing(true);
    setEntered(false);
    exitTimerRef.current = setTimeout(() => {
      setMounted(false);
      setClosing(false);
      prevFocusRef.current?.focus();
      prevFocusRef.current = null;
    }, EXIT_DURATION_MS);
  }, [closing]);

  // Focus trap & Escape key dismissal inside dialog
  useEffect(() => {
    if (!mounted) return;
    const dialog = dialogRef.current;
    if (dialog) {
      const firstFocusable = dialog.querySelector<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      firstFocusable?.focus();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleDismiss();
        return;
      }
      if (e.key === 'Tab' && dialog) {
        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mounted, handleDismiss]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  const handleExplore = () => {
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, '1');
    } catch {
      // Ignore restricted storage environments
    }
    setMounted(false);
    setEntered(false);
    setClosing(false);
  };

  if (!mounted) return null;

  const overlayClass = [
    'spx-xsearch-welcome-overlay',
    entered && !closing && 'is-entered',
    closing && 'is-closing',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={dialogRef}
      className={overlayClass}
      role="dialog"
      aria-modal="true"
      aria-labelledby="spx-xsearch-welcome-title"
      aria-describedby="spx-xsearch-welcome-desc"
    >
      <div className="spx-xsearch-welcome-inner">
        <div className="spx-xsearch-welcome-brand">
          <picture className="spx-xsearch-welcome-logo-wrap">
            <source srcSet="/logos/small-logo.webp" type="image/webp" />
            <img
              src="/logos/small-logo.png"
              alt="SPANYX"
              width={56}
              height={52}
              className="spx-xsearch-welcome-logo"
              decoding="async"
            />
          </picture>
          <span className="spx-xsearch-welcome-eyebrow">
            Intelligence by SPANYX
          </span>
        </div>

        <h2
          id="spx-xsearch-welcome-title"
          className="spx-xsearch-welcome-title"
        >
          Meet <span className="spx-xsearch-welcome-x">X</span>Search.
        </h2>

        <p
          id="spx-xsearch-welcome-desc"
          className="spx-xsearch-welcome-desc"
        >
          Your intelligent guide to SPANYX. Explore our services, discover our
          solutions, browse projects and FAQs, and get instant answers to your
          questions.
        </p>

        <div className="spx-xsearch-welcome-actions">
          <Link
            href="/xsearch"
            className="spx-xsearch-welcome-cta"
            onClick={handleExplore}
          >
            Explore XSearch
          </Link>

          <button
            type="button"
            className="spx-xsearch-welcome-dismiss"
            onClick={handleDismiss}
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
