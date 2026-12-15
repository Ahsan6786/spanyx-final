'use client';

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import StackedShowcase from '@/components/StackedShowcase';
import AboutPreview from '@/components/AboutPreview';
import IndustriesPreview from '@/components/IndustriesPreview';
import ClientStoriesHomeStrip from '@/components/testimonials/ClientStoriesHomeStrip';
import Footer from '@/components/Footer';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import { isHistoryPopRestoring } from '@/components/navigation/ScrollRestorationManager';

let hasHandledInitialReload = false;

export default function HomePageClient() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);

  useEffect(() => {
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
      <div className="page-wrapper apple-page-root">
        <HeroSection onOpenContact={handleOpenContact} />
      </div>
      <StackedShowcase onOpenContact={handleOpenContact} />
      <AboutPreview onOpenContact={handleOpenContact} />
      <IndustriesPreview onOpenContact={handleOpenContact} />
      <ClientStoriesHomeStrip />
      <Footer onOpenContact={handleOpenContact} />
      <ContactOverlay ref={contactOverlayRef} />
    </>
  );
}

