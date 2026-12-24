'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const STORAGE_KEY = 'spx_scroll_positions_v2';
const SHOWCASE_RETURN_KEY = 'spx_showcase_card_return_v1';
const REGIONAL_HOME_KEY = 'spx_regional_home_v1';
const MAX_ENTRIES = 80;

export const REGIONAL_HOME_PATHS = [
  '/newyork',
  '/london',
  '/dubai',
  '/riyadh',
  '/toronto',
  '/sydney',
  '/berlin',
] as const;

export function setRegionalHome(path: string): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(REGIONAL_HOME_KEY, path);
  } catch {}
}

export function clearRegionalHome(): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(REGIONAL_HOME_KEY);
  } catch {}
}

export function getRegionalHome(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = sessionStorage.getItem(REGIONAL_HOME_KEY);
    if (val && (REGIONAL_HOME_PATHS as readonly string[]).includes(val)) {
      return val;
    }
  } catch {}
  return null;
}

/**
 * Returns the effective "Home" href for Logo / Home / Back navigation:
 * - If the user entered from a regional page (e.g. /newyork) and is now on another page
 *   like /services or /industries, their regional page acts as their Home (/newyork).
 * - If they are already ON that regional page, Home resolves to '/' (the global root).
 */
export function getEffectiveHomeHref(currentPathname?: string | null): string {
  const regional = getRegionalHome();
  if (!regional) return '/';
  if (currentPathname && currentPathname === regional) {
    return '/';
  }
  return regional;
}

export interface ShowcaseReturnDescriptor {
  slug: string;
  cardIndex: number;
  scrollY?: number;
  entryKey?: string;
  mode: 'history' | 'fallback';
  ts: number;
}

interface PendingPopRestore {
  key: string;
  targetY: number;
  wallTime: number;
}

interface PendingOutgoingNav {
  fromKey: string;
  fromPathname: string;
  snapshotY: number;
  showcaseCard: { slug: string; cardIndex: number; scrollY: number } | null;
}

interface ScrollRuntimeState {
  initialized: boolean;
  seq: number;
  activeKey: string;
  activeIdx: number;
  activePathname: string;
  lastScrollY: number;
  pendingOutgoingNav: PendingOutgoingNav | null;
  isRestoring: boolean;
  pendingPop: PendingPopRestore | null;
  popCleanupTimer: ReturnType<typeof setTimeout> | null;
  scrollByKey: Map<string, number>;
  showcaseByKey: Map<string, { slug: string; cardIndex: number; scrollY: number }>;
  pathByIdx: Map<number, string>;
}

const runtime: ScrollRuntimeState = {
  initialized: false,
  seq: 0,
  activeKey: '',
  activeIdx: 0,
  activePathname: '',
  lastScrollY: 0,
  pendingOutgoingNav: null,
  isRestoring: false,
  pendingPop: null,
  popCleanupTimer: null,
  scrollByKey: new Map(),
  showcaseByKey: new Map(),
  pathByIdx: new Map(),
};

function persistScrollMap() {
  if (typeof window === 'undefined') return;
  try {
    const entries = Array.from(runtime.scrollByKey.entries()).slice(-MAX_ENTRIES);
    const showcaseEntries = Array.from(runtime.showcaseByKey.entries()).slice(-MAX_ENTRIES);
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ seq: runtime.seq, entries, showcaseEntries })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function hydrateScrollMap() {
  if (typeof window === 'undefined') return;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.seq === 'number') {
      runtime.seq = Math.max(runtime.seq, parsed.seq);
    }
    if (Array.isArray(parsed?.entries)) {
      for (const pair of parsed.entries) {
        if (Array.isArray(pair) && typeof pair[0] === 'string' && typeof pair[1] === 'number') {
          runtime.scrollByKey.set(pair[0], pair[1]);
        }
      }
    }
    if (Array.isArray(parsed?.showcaseEntries)) {
      for (const pair of parsed.showcaseEntries) {
        if (
          Array.isArray(pair) &&
          typeof pair[0] === 'string' &&
          pair[1] &&
          typeof pair[1].slug === 'string' &&
          typeof pair[1].cardIndex === 'number'
        ) {
          runtime.showcaseByKey.set(pair[0], pair[1]);
        }
      }
    }
  } catch {
    // Ignore malformed session data
  }
}

function createEntryKey(): string {
  runtime.seq += 1;
  return `spx_${runtime.seq}_${Date.now().toString(36)}`;
}

function parsePathname(urlArg?: string | URL | null): string {
  if (!urlArg || typeof window === 'undefined') {
    return typeof window !== 'undefined' ? window.location.pathname : '/';
  }
  try {
    const u = new URL(String(urlArg), window.location.href);
    return u.pathname;
  } catch {
    return window.location.pathname;
  }
}

export function isHistoryPopRestoring(): boolean {
  return (
    runtime.isRestoring ||
    (runtime.pendingPop !== null && Date.now() - runtime.pendingPop.wallTime < 2500)
  );
}

/**
 * Records which "We create" (StackedShowcase) card the user was viewing when clicking
 * "Discover More", so pressing Browser Back or the in-page ← button returns directly
 * to that exact showcase card on the landing page.
 */
export function recordShowcaseDeparture(
  slug: string,
  cardIndex: number,
  scrollY?: number
): void {
  if (typeof window === 'undefined') return;
  ensureHistoryInstrumentation();
  const y = typeof scrollY === 'number' ? scrollY : window.scrollY || 0;
  runtime.lastScrollY = y;
  const cardMeta = { slug, cardIndex, scrollY: y };

  if (runtime.activeKey) {
    runtime.scrollByKey.set(runtime.activeKey, y);
    runtime.showcaseByKey.set(runtime.activeKey, cardMeta);
    runtime.pendingOutgoingNav = {
      fromKey: runtime.activeKey,
      fromPathname: window.location.pathname,
      snapshotY: y,
      showcaseCard: cardMeta,
    };
    persistScrollMap();
  }

  try {
    const desc: ShowcaseReturnDescriptor = {
      slug,
      cardIndex,
      scrollY: y,
      entryKey: runtime.activeKey,
      mode: 'history',
      ts: Date.now(),
    };
    sessionStorage.setItem(SHOWCASE_RETURN_KEY, JSON.stringify(desc));
  } catch {}
}

/**
 * Records a direct-entry fallback card slug when clicking the in-page ← button
 * on /what-we-create/[slug] without prior landing-page history in the tab.
 */
export function recordShowcaseFallbackSlug(slug: string, cardIndex: number): void {
  if (typeof window === 'undefined') return;
  try {
    const desc: ShowcaseReturnDescriptor = {
      slug,
      cardIndex,
      mode: 'fallback',
      ts: Date.now(),
    };
    sessionStorage.setItem(SHOWCASE_RETURN_KEY, JSON.stringify(desc));
  } catch {}
}

/**
 * Clears the stored showcase card association on the active landing-page history entry
 * when the user scrolls away to another section (e.g. Industries We Work With) before leaving.
 */
export function clearActiveEntryShowcaseCard(): void {
  if (typeof window === 'undefined' || !runtime.activeKey) return;
  if (runtime.showcaseByKey.has(runtime.activeKey)) {
    runtime.showcaseByKey.delete(runtime.activeKey);
    persistScrollMap();
  }
}

/**
 * Called by StackedShowcase during pre-paint layout mount on '/' to check if the user is
 * returning to a specific showcase card (either via Browser Back popstate or fallback ← link).
 */
export function getPendingShowcaseCardRestore(): ShowcaseReturnDescriptor | null {
  if (typeof window === 'undefined') return null;
  ensureHistoryInstrumentation();

  // 1. Popstate (Browser Back / Forward or smart history.back()) returning to '/'
  if (runtime.pendingPop && runtime.activeKey) {
    const byKey = runtime.showcaseByKey.get(runtime.activeKey);
    if (byKey) {
      return {
        slug: byKey.slug,
        cardIndex: byKey.cardIndex,
        scrollY: byKey.scrollY,
        entryKey: runtime.activeKey,
        mode: 'history',
        ts: Date.now(),
      };
    }
  }

  // 2. Fallback navigation to '/#what-we-create' from ServiceDetailPage ← button
  try {
    const raw = sessionStorage.getItem(SHOWCASE_RETURN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ShowcaseReturnDescriptor;
    if (!parsed || typeof parsed.slug !== 'string' || typeof parsed.cardIndex !== 'number') {
      return null;
    }
    if (parsed.mode === 'fallback' && Date.now() - parsed.ts < 15000) {
      return parsed;
    }
    if (
      parsed.mode === 'history' &&
      runtime.pendingPop &&
      parsed.entryKey === runtime.activeKey
    ) {
      return parsed;
    }
  } catch {}

  return null;
}

export function clearShowcaseFallbackDescriptor(): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = sessionStorage.getItem(SHOWCASE_RETURN_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as ShowcaseReturnDescriptor;
    if (parsed?.mode === 'fallback') {
      sessionStorage.removeItem(SHOWCASE_RETURN_KEY);
    }
  } catch {}
}

/**
 * Updates the authoritative pending popstate target scrollY (used when StackedShowcase
 * computes the exact pin-spacer offset for the restored card).
 */
export function updatePendingPopTargetY(exactY: number): void {
  if (!Number.isFinite(exactY) || exactY < 0) return;
  if (runtime.pendingPop) {
    runtime.pendingPop.targetY = exactY;
  }
  if (runtime.activeKey) {
    runtime.scrollByKey.set(runtime.activeKey, exactY);
  }
}

export function handleSmartBackNavigation(
  e: React.MouseEvent<HTMLElement>,
  router: { push: (href: string) => void },
  fallbackHref: string,
  options?: { requireParentMatch?: boolean; showcaseFallback?: { slug: string; cardIndex: number } }
): void {
  if (
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey ||
    (typeof e.button === 'number' && e.button !== 0)
  ) {
    return;
  }

  if (typeof window === 'undefined') return;
  ensureHistoryInstrumentation();

  if (runtime.activeIdx > 0) {
    const prevPath = runtime.pathByIdx.get(runtime.activeIdx - 1);
    const fallbackPath = fallbackHref.split('#')[0] || '/';
    const isPrevRegionalHome =
      Boolean(prevPath) &&
      (REGIONAL_HOME_PATHS as readonly string[]).includes(prevPath!);
    const matchesParent =
      !options?.requireParentMatch ||
      !prevPath ||
      prevPath === fallbackPath ||
      (fallbackPath === '/' && isPrevRegionalHome);

    if (matchesParent && prevPath) {
      e.preventDefault();
      window.history.back();
      return;
    }
  }

  // If no in-app history entry exists but a regional home is active and fallback is '/',
  // route back to the active regional home first rather than skipping straight to '/'.
  const regionalHome = getRegionalHome();
  const fallbackPath = fallbackHref.split('#')[0] || '/';
  if (
    fallbackPath === '/' &&
    regionalHome &&
    window.location.pathname !== regionalHome
  ) {
    e.preventDefault();
    router.push(regionalHome);
    return;
  }

  if (options?.showcaseFallback) {
    recordShowcaseFallbackSlug(
      options.showcaseFallback.slug,
      options.showcaseFallback.cardIndex
    );
  }
}

function forceScrollInstant(y: number) {
  window.scrollTo({ top: y, left: 0, behavior: 'instant' });
  if (document.documentElement) document.documentElement.scrollTop = y;
  if (document.body) document.body.scrollTop = y;
}

function ensureHistoryInstrumentation() {
  if (typeof window === 'undefined' || runtime.initialized) return;
  runtime.initialized = true;

  hydrateScrollMap();

  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }

  const origPushState = window.history.pushState.bind(window.history);
  const origReplaceState = window.history.replaceState.bind(window.history);

  const curState =
    window.history.state && typeof window.history.state === 'object'
      ? window.history.state
      : {};

  const initialKey: string =
    typeof curState.__spxKey === 'string' ? curState.__spxKey : createEntryKey();
  const initialIdx: number =
    typeof curState.__spxIdx === 'number' ? curState.__spxIdx : 0;

  runtime.activeKey = initialKey;
  runtime.activeIdx = initialIdx;
  runtime.activePathname = window.location.pathname;
  runtime.lastScrollY = window.scrollY || 0;
  runtime.pathByIdx.set(initialIdx, runtime.activePathname);

  if (curState.__spxKey !== initialKey || curState.__spxIdx !== initialIdx) {
    try {
      origReplaceState(
        {
          ...curState,
          __spxKey: initialKey,
          __spxIdx: initialIdx,
        },
        '',
        window.location.href
      );
    } catch {}
  }

  // Capture outgoing scrollY right when any anchor/link is clicked (before Next.js mutates DOM or scroll)
  window.addEventListener(
    'click',
    (e: MouseEvent) => {
      if (runtime.isRestoring) return;
      const anchor = (e.target as HTMLElement | null)?.closest?.('a');
      if (!anchor) return;
      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;

      const currentY = window.scrollY || 0;
      runtime.lastScrollY = currentY;

      if (runtime.activeKey) {
        runtime.scrollByKey.set(runtime.activeKey, currentY);
        const inShowcase = Boolean(anchor.closest('#what-we-create'));
        if (!inShowcase) {
          runtime.showcaseByKey.delete(runtime.activeKey);
          try {
            sessionStorage.removeItem(SHOWCASE_RETURN_KEY);
          } catch {}
        }
        const targetPath = parsePathname(rawHref);
        if (!rawHref.startsWith('#') && targetPath !== window.location.pathname) {
          runtime.pendingOutgoingNav = {
            fromKey: runtime.activeKey,
            fromPathname: window.location.pathname,
            snapshotY: currentY,
            showcaseCard: inShowcase
              ? runtime.showcaseByKey.get(runtime.activeKey) || null
              : null,
          };
        }
        persistScrollMap();
      }

      // Smooth scrolling strictly for intentional same-page #anchor links
      if (
        rawHref.startsWith('#') &&
        rawHref.length > 1 &&
        !e.defaultPrevented &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.shiftKey &&
        !e.altKey
      ) {
        const targetId = decodeURIComponent(rawHref.slice(1));
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          e.preventDefault();
          window.history.pushState(
            {
              ...(window.history.state || {}),
              __spxKey: createEntryKey(),
              __spxIdx: runtime.activeIdx + 1,
            },
            '',
            rawHref
          );
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    { capture: true }
  );

  let persistTimer: ReturnType<typeof setTimeout> | null = null;
  window.addEventListener(
    'scroll',
    () => {
      if (runtime.isRestoring || runtime.pendingPop) return;
      if (window.location.pathname !== runtime.activePathname) return;
      const y = window.scrollY || 0;
      // Do not let Next.js's pre-pushState scrollTop=0 reset overwrite the outgoing route's snapshot!
      if (
        runtime.pendingOutgoingNav &&
        runtime.pendingOutgoingNav.fromKey === runtime.activeKey &&
        y === 0 &&
        runtime.pendingOutgoingNav.snapshotY > 0
      ) {
        return;
      }
      runtime.lastScrollY = y;
      if (runtime.activeKey) {
        runtime.scrollByKey.set(runtime.activeKey, y);
        if (!persistTimer) {
          persistTimer = setTimeout(() => {
            persistTimer = null;
            persistScrollMap();
          }, 180);
        }
      }
    },
    { passive: true }
  );

  window.history.pushState = function patchedPushState(
    data: any,
    unused: string,
    url?: string | URL | null
  ) {
    if (runtime.popCleanupTimer) {
      clearTimeout(runtime.popCleanupTimer);
      runtime.popCleanupTimer = null;
    }

    if (runtime.activeKey && !runtime.isRestoring) {
      const pendingOut = runtime.pendingOutgoingNav;
      const outgoingY =
        pendingOut && pendingOut.fromKey === runtime.activeKey
          ? pendingOut.snapshotY
          : runtime.lastScrollY || window.scrollY || 0;
      runtime.scrollByKey.set(runtime.activeKey, outgoingY);
      if (pendingOut?.showcaseCard && pendingOut.fromKey === runtime.activeKey) {
        runtime.showcaseByKey.set(runtime.activeKey, pendingOut.showcaseCard);
      }
      persistScrollMap();
    }

    runtime.pendingOutgoingNav = null;

    const nextObj = data && typeof data === 'object' ? { ...data } : {};
    const nextKey =
      typeof nextObj.__spxKey === 'string' && nextObj.__spxKey !== runtime.activeKey
        ? nextObj.__spxKey
        : createEntryKey();
    const nextIdx =
      typeof nextObj.__spxIdx === 'number' && nextObj.__spxIdx > runtime.activeIdx
        ? nextObj.__spxIdx
        : runtime.activeIdx + 1;

    nextObj.__spxKey = nextKey;
    nextObj.__spxIdx = nextIdx;

    const nextPathname = parsePathname(url);
    const prevPathname = runtime.activePathname;
    const hasHash =
      typeof url === 'string'
        ? url.includes('#')
        : Boolean(url?.toString().includes('#'));

    runtime.activeKey = nextKey;
    runtime.activeIdx = nextIdx;
    runtime.activePathname = nextPathname;
    runtime.lastScrollY = 0;
    runtime.pendingPop = null;
    runtime.isRestoring = false;
    runtime.pathByIdx.set(nextIdx, nextPathname);
    document.documentElement.removeAttribute('data-nav-restore');

    const res = origPushState(nextObj, unused, url);

    // Immediately scroll new forward pages (e.g. /industries/jobs-recruiters) to top (0)
    if (nextPathname !== prevPathname && !hasHash) {
      forceScrollInstant(0);
    }

    return res;
  };

  window.history.replaceState = function patchedReplaceState(
    data: any,
    unused: string,
    url?: string | URL | null
  ) {
    const existingState =
      window.history.state && typeof window.history.state === 'object'
        ? window.history.state
        : {};
    const nextObj = data && typeof data === 'object' ? { ...data } : {};

    if (typeof nextObj.__spxKey !== 'string') {
      nextObj.__spxKey =
        typeof existingState.__spxKey === 'string'
          ? existingState.__spxKey
          : runtime.activeKey || createEntryKey();
    }
    if (typeof nextObj.__spxIdx !== 'number') {
      nextObj.__spxIdx =
        typeof existingState.__spxIdx === 'number'
          ? existingState.__spxIdx
          : runtime.activeIdx;
    }

    runtime.activeKey = nextObj.__spxKey;
    runtime.activeIdx = nextObj.__spxIdx;
    runtime.activePathname = parsePathname(url);
    runtime.pathByIdx.set(runtime.activeIdx, runtime.activePathname);

    return origReplaceState(nextObj, unused, url);
  };

  window.addEventListener(
    'popstate',
    (event: PopStateEvent) => {
      if (runtime.popCleanupTimer) {
        clearTimeout(runtime.popCleanupTimer);
        runtime.popCleanupTimer = null;
      }

      if (runtime.activeKey && !runtime.isRestoring) {
        runtime.scrollByKey.set(runtime.activeKey, runtime.lastScrollY);
        persistScrollMap();
      }

      runtime.pendingOutgoingNav = null;
      const prevPathname = runtime.activePathname;
      const stateObj =
        event.state && typeof event.state === 'object' ? event.state : {};
      const restoredKey =
        typeof stateObj.__spxKey === 'string' ? stateObj.__spxKey : createEntryKey();
      const restoredIdx =
        typeof stateObj.__spxIdx === 'number' ? stateObj.__spxIdx : 0;

      const targetY = runtime.scrollByKey.get(restoredKey) ?? 0;
      const nextPathname = window.location.pathname;

      runtime.activeKey = restoredKey;
      runtime.activeIdx = restoredIdx;
      runtime.activePathname = nextPathname;
      runtime.pathByIdx.set(restoredIdx, nextPathname);

      document.documentElement.setAttribute('data-nav-restore', 'true');
      runtime.isRestoring = true;
      runtime.pendingPop = {
        key: restoredKey,
        targetY,
        wallTime: Date.now(),
      };

      if (nextPathname === prevPathname) {
        requestAnimationFrame(() => {
          forceScrollInstant(runtime.pendingPop?.targetY ?? targetY);
          runtime.lastScrollY = runtime.pendingPop?.targetY ?? targetY;
          runtime.pendingPop = null;
          runtime.isRestoring = false;
          document.documentElement.removeAttribute('data-nav-restore');
        });
      }
    },
    { capture: true }
  );

  window.addEventListener('pageshow', (event: PageTransitionEvent) => {
    if (event.persisted) {
      runtime.pendingPop = null;
      runtime.isRestoring = false;
      runtime.lastScrollY = window.scrollY || 0;
      document.documentElement.removeAttribute('data-nav-restore');
      try {
        ScrollTrigger.update();
      } catch {}
    }
  });
}

export default function ScrollRestorationManager() {
  const pathname = usePathname();
  const prevCommittedPathnameRef = useRef<string | null>(null);

  useIsomorphicLayoutEffect(() => {
    ensureHistoryInstrumentation();

    const prevCommitted = prevCommittedPathnameRef.current;
    const isRouteChange = prevCommitted !== null && prevCommitted !== pathname;
    prevCommittedPathnameRef.current = pathname;

    const pending = runtime.pendingPop;

    // CASE 1: Forward route navigation (e.g. clicking an Industry card or Discover More)
    // Always open the new page cleanly at the very top (scrollY = 0) unless an explicit #hash target is present!
    if (!pending) {
      if (isRouteChange && !window.location.hash) {
        forceScrollInstant(0);
        const rafTop = requestAnimationFrame(() => {
          if (!runtime.pendingPop && !window.location.hash && (window.scrollY || 0) !== 0) {
            forceScrollInstant(0);
          }
          runtime.lastScrollY = window.scrollY || 0;
        });
        return () => cancelAnimationFrame(rafTop);
      }
      runtime.lastScrollY = window.scrollY || 0;
      return;
    }

    // CASE 2: Back / Forward popstate history restoration
    // Keep pendingPop alive across React Strict Mode double-layout-effect mounts in development!
    document
      .querySelectorAll<HTMLElement>('.apple-page-root')
      .forEach((el) => {
        el.style.animation = 'none';
        el.style.opacity = '1';
        el.style.transform = 'none';
      });

    let userInterrupted = false;
    const onUserInput = () => {
      userInterrupted = true;
    };

    window.addEventListener('touchstart', onUserInput, { passive: true, once: true });
    window.addEventListener('wheel', onUserInput, { passive: true, once: true });

    if (pathname === '/') {
      try {
        ScrollTrigger.clearScrollMemory('manual');
        ScrollTrigger.refresh(false);
      } catch {}
    }

    const applyTarget = () => {
      const rawTarget = runtime.pendingPop?.targetY ?? pending.targetY;
      const latestTarget = Number.isFinite(rawTarget) ? rawTarget : 0;
      try {
        ScrollTrigger.clearScrollMemory('manual');
      } catch {}
      forceScrollInstant(latestTarget);
      if (pathname === '/') {
        try {
          ScrollTrigger.update();
          ScrollTrigger.getAll().forEach((t) => {
            t.getTween()?.progress(1);
          });
        } catch {}
      }
      return latestTarget;
    };

    applyTarget();

    const raf1 = requestAnimationFrame(() => {
      if (!userInterrupted && runtime.pendingPop) {
        const expected = runtime.pendingPop.targetY;
        if (Math.abs((window.scrollY || 0) - expected) > 2) {
          applyTarget();
        }
      }
    });

    if (runtime.popCleanupTimer) {
      clearTimeout(runtime.popCleanupTimer);
    }
    runtime.popCleanupTimer = setTimeout(() => {
      if (!userInterrupted && runtime.pendingPop) {
        const expected = runtime.pendingPop.targetY;
        if (Math.abs((window.scrollY || 0) - expected) > 2) {
          applyTarget();
        }
        runtime.lastScrollY = window.scrollY || expected;
      }
      runtime.pendingPop = null;
      runtime.isRestoring = false;
      runtime.popCleanupTimer = null;
      document.documentElement.removeAttribute('data-nav-restore');
    }, 140);

    return () => {
      cancelAnimationFrame(raf1);
      window.removeEventListener('touchstart', onUserInput);
      window.removeEventListener('wheel', onUserInput);
    };
  }, [pathname]);

  return null;
}
