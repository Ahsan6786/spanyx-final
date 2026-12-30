'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import StackedShowcase from '@/components/StackedShowcase';
import AboutPreview from '@/components/AboutPreview';
import IndustriesPreview from '@/components/IndustriesPreview';
import HomeCaseStudiesShowcase from '@/components/HomeCaseStudiesShowcase';
import HomeTopBlogsSection from '@/components/HomeTopBlogsSection';
import Footer from '@/components/Footer';
import ContactOverlay, {
  ContactOverlayHandle,
} from '@/components/ContactOverlay';
import { CountryLandingData } from '@/data/globalPresenceData';
import { setRegionalHome } from '@/components/navigation/ScrollRestorationManager';

interface CountryLandingPageContentProps {
  country: CountryLandingData;
}

export default function CountryLandingPageContent({
  country,
}: CountryLandingPageContentProps) {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);

  useEffect(() => {
    setRegionalHome(`/${country.slug}`);
    document.documentElement.classList.add('is-landing-page');
    document.body.classList.add('is-landing-page');

    return () => {
      document.documentElement.classList.remove('is-landing-page');
      document.body.classList.remove('is-landing-page');
    };
  }, [country.slug]);

  const handleOpenContact = (buttonEl: HTMLElement) => {
    contactOverlayRef.current?.openFrom(buttonEl);
  };

  const hasVideoHero = Boolean(country.heroVideo);

  return (
    <div
      lang={country.locale}
      className={hasVideoHero ? 'spx-city-video-page' : undefined}
    >
      <Header onOpenContact={handleOpenContact} />

      {hasVideoHero ? (
        <main id="main-content">
          <section className="spx-city-video-hero" id="hero">
            <div className="spx-city-video-media" aria-hidden="true">
              <video
                key={country.heroVideo}
                className="spx-city-video-el"
                src={country.heroVideo}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                ref={(el) => {
                  if (el) {
                    el.muted = true;
                    el.play().catch(() => {});
                  }
                }}
              />
              <div className="spx-city-video-scrim" />
            </div>

            <div className="spx-city-video-content">
              <span className="spx-city-video-eyebrow">
                SPANYX · {country.marketCities[0].toUpperCase()} &amp; {country.shortName.toUpperCase()}
              </span>
              <h1 className="spx-city-video-title">
                SOFTWARE DEVELOPMENT COMPANY IN {country.shortName.toUpperCase()}.
              </h1>
              <p className="spx-city-video-desc">{country.heroDescription}</p>

              <div className="spx-city-video-actions">
                <button
                  type="button"
                  className="spx-city-btn-solid"
                  onClick={(e) => handleOpenContact(e.currentTarget)}
                >
                  START A PROJECT
                </button>
                <Link href="/services" className="spx-city-btn-outline">
                  EXPLORE SERVICES
                </Link>
              </div>
            </div>
          </section>
        </main>
      ) : (
        <div className="page-wrapper apple-page-root">
          <HeroSection
            onOpenContact={handleOpenContact}
            headlineLine1="SOFTWARE DEVELOPMENT COMPANY"
            headlineLine2={`IN ${country.shortName.toUpperCase()}`}
            description={country.heroDescription}
          />
        </div>
      )}

      <StackedShowcase onOpenContact={handleOpenContact} />
      <AboutPreview
        onOpenContact={handleOpenContact}
        title={`Engineering Dependable Software for ${country.countryName} Enterprises`}
        subtitle={`Partner directly with SPANYX's Pune, India senior full-stack and AI engineers to build custom software, SaaS platforms, and enterprise AI systems for ${country.marketCities.join(', ')}, and across ${country.countryName}.`}
        values={country.whyWorkPoints.slice(0, 4)}
      />
      <IndustriesPreview
        onOpenContact={handleOpenContact}
        title={`Supporting 16+ ${country.shortName} Industries With Custom Digital Platforms`}
      />
      <HomeCaseStudiesShowcase />
      <HomeTopBlogsSection />
      <Footer onOpenContact={handleOpenContact} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
