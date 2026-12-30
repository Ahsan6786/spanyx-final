'use client';

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import StackedShowcase from '@/components/StackedShowcase';
import AboutPreview from '@/components/AboutPreview';
import IndustriesPreview from '@/components/IndustriesPreview';
import HomeCaseStudiesShowcase from '@/components/HomeCaseStudiesShowcase';
import HomeTopBlogsSection from '@/components/HomeTopBlogsSection';
import HomeAeoSection from '@/components/HomeAeoSection';
import Footer from '@/components/Footer';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import {
  clearRegionalHome,
  isHistoryPopRestoring,
} from '@/components/navigation/ScrollRestorationManager';

let hasHandledInitialReload = false;

export default function HomePageClient() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);

  useEffect(() => {
    clearRegionalHome();
    // Add page-specific class for mobile landing page scrollbar / indicator styling
    document.documentElement.classList.add('is-landing-page');
    document.body.classList.add('is-landing-page');

    if (!hasHandledInitialReload && !isHistoryPopRestoring()) {
      hasHandledInitialReload = true;
      const navEntry = window.performance?.getEntriesByType(
        'navigation'
      )[0] as PerformanceNavigationTiming | undefined;
      const isReload =
        navEntry?.type === 'reload' ||
        // @ts-ignore fallback for legacy browsers
        window.performance?.navigation?.type === 1;

      // On genuine page reload/refresh (never on SPA Back/Forward), scroll to Hero section
      if (isReload) {
        if (window.location.hash) {
          history.replaceState(history.state, '', window.location.pathname);
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    }

    // Register WebMCP imperative tools for AI agents when supported by the browser
    const navModelContext = (
      navigator as Navigator & {
        modelContext?: {
          registerTool?: (tool: {
            name: string;
            description: string;
            inputSchema: Record<string, unknown>;
            execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
          }) => void;
        };
      }
    )?.modelContext;

    if (navModelContext?.registerTool) {
      try {
        navModelContext.registerTool({
          name: 'siteSearch',
          description:
            'Open SPANYX XSearch AI discovery to search custom software, AI agents, ERP, SaaS, and industry solutions.',
          inputSchema: {
            type: 'object',
            properties: {
              query: {
                type: 'string',
                description: 'Software or AI question to search on SPANYX.',
              },
            },
          },
          execute: (args: Record<string, unknown>) => {
            const q = typeof args?.query === 'string' ? args.query.trim() : '';
            const target = q
              ? `/xsearch?q=${encodeURIComponent(q)}`
              : '/xsearch';
            window.location.href = target;
            return { navigatedTo: target };
          },
        });

        navModelContext.registerTool({
          name: 'navigateToSection',
          description:
            'Scroll to a specific section on the SPANYX homepage: hero, get-started, about, industries, faq, or contact.',
          inputSchema: {
            type: 'object',
            properties: {
              sectionId: {
                type: 'string',
                description: 'Target section ID (hero, get-started, about, industries, faq, contact).',
              },
            },
            required: ['sectionId'],
          },
          execute: (args: Record<string, unknown>) => {
            const id = typeof args?.sectionId === 'string' ? args.sectionId : 'contact';
            const el = document.getElementById(id);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
              return { scrolledTo: id };
            }
            return { error: `Section ${id} not found` };
          },
        });
      } catch {
        // Ignore if tool already registered
      }
    }

    return () => {
      document.documentElement.classList.remove('is-landing-page');
      document.body.classList.remove('is-landing-page');
    };
  }, []);

  const handleOpenContact = (buttonEl: HTMLElement) => {
    contactOverlayRef.current?.openFrom(buttonEl);
  };

  return (
    <>
      <Header onOpenContact={handleOpenContact} />
      <main id="main-content">
        <div className="page-wrapper apple-page-root">
          <HeroSection onOpenContact={handleOpenContact} />
        </div>
        <StackedShowcase onOpenContact={handleOpenContact} />
        <AboutPreview onOpenContact={handleOpenContact} />
        <IndustriesPreview onOpenContact={handleOpenContact} />
        <HomeCaseStudiesShowcase />
        <HomeTopBlogsSection />
        <HomeAeoSection />
      </main>
      <Footer onOpenContact={handleOpenContact} />
      <ContactOverlay ref={contactOverlayRef} />
    </>
  );
}

