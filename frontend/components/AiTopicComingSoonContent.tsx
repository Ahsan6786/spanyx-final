'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';
import RelatedBlogsSection from '@/components/RelatedBlogsSection';
import ContactOverlay, { ContactOverlayHandle } from '@/components/ContactOverlay';
import { AiServiceSubItem } from '@/data/aiServicesMenuData';
import { getAiTopicPageContent } from '@/data/aiTopicPagesData';

interface AiTopicComingSoonContentProps {
  topic: AiServiceSubItem;
}

export default function AiTopicComingSoonContent({
  topic,
}: AiTopicComingSoonContentProps) {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const content = getAiTopicPageContent(topic.slug);

  const [activeCapId, setActiveCapId] = useState(
    content?.capabilities[0]?.id || ''
  );
  const [activeLayerId, setActiveLayerId] = useState(
    content?.stackLayers[0]?.id || ''
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleOpenContact = (e?: React.MouseEvent<HTMLElement> | HTMLElement) => {
    const btn =
      e && 'currentTarget' in e
        ? (e.currentTarget as HTMLElement)
        : (e as HTMLElement | undefined);
    contactOverlayRef.current?.openFrom(btn || document.body);
  };

  const activeCap =
    content?.capabilities.find((c) => c.id === activeCapId) ||
    content?.capabilities[0];
  const activeLayer =
    content?.stackLayers.find((l) => l.id === activeLayerId) ||
    content?.stackLayers[0];

  return (
    <div className="sdp-page apple-page-root ind-has-top-banner">
      <div className="about-header-wrapper">
        <Header
          onOpenContact={(btn) => handleOpenContact(btn)}
          alwaysOpen={false}
          showBackButton={true}
          showLogo={false}
          backHref="/what-we-create/ai-agents"
        />
      </div>

      <main id="main-content">
        {/* 1. FULL-WIDTH 70VH (40VH MOBILE) COVER VIDEO */}
        <section className="ind-cinematic-hero" aria-labelledby="ai-topic-cover-title">
          <div className="ind-cinematic-media" aria-hidden="true">
            <video
              key={topic.coverVideo}
              className="ind-cinematic-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src={topic.coverVideo || '/videos/covers/iot.mp4'} type="video/mp4" />
            </video>
            <div className="ind-cinematic-scrim" />
          </div>

          <div className="ind-cinematic-content sdp-cinematic-content">
            <span className="ind-cinematic-eyebrow">
              {content?.eyebrow || `SpanyXAi — ${topic.title}`}
            </span>
            <h1 className="ind-cinematic-title" id="ai-topic-cover-title">
              {content?.heroHeadline || `Enterprise ${topic.title} Built for Scale`}
            </h1>
            {content?.heroSub && (
              <p className="spx-ais-hero-sub">{content.heroSub}</p>
            )}
            <div className="spx-ais-hero-actions spx-banner-actions">
              <button
                type="button"
                className="spx-banner-demo-btn"
                onClick={handleOpenContact}
              >
                Book a Free Demo
              </button>
              <WhatsAppCtaButton variant="banner" label="WhatsApp" />
            </div>
          </div>
        </section>

        {content && (
          <>
            {/* 2. INTERACTIVE CAPABILITIES EXPLORER */}
            <section
              className="services-bento-main"
              aria-labelledby="topic-explorer-heading"
            >
              <div className="services-container">
                <div className="services-bento-header">
                  <h2 id="topic-explorer-heading" className="services-bento-heading">
                    {content.explorerHeading}
                  </h2>
                  <p className="services-bento-intro">{content.explorerIntro}</p>
                </div>

                <div className="spx-ais-explorer">
                  <div
                    className="spx-ais-explorer-list"
                    role="tablist"
                    aria-label={`${topic.title} Capabilities`}
                  >
                    {content.capabilities.map((cap, idx) => {
                      const isActive = cap.id === activeCap?.id;
                      return (
                        <button
                          key={cap.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`spx-ais-explorer-item${isActive ? ' is-active' : ''}`}
                          onClick={() => setActiveCapId(cap.id)}
                        >
                          <span className="spx-ais-explorer-num">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="spx-ais-explorer-text">
                            <strong>{cap.label}</strong>
                            <span>{cap.title}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {activeCap && (
                    <div className="spx-ais-explorer-detail" role="tabpanel">
                      <span className="spx-ais-detail-badge">
                        CAPABILITY{' '}
                        {String(
                          content.capabilities.findIndex((c) => c.id === activeCap.id) + 1
                        ).padStart(2, '0')}
                      </span>
                      <h3 className="spx-ais-detail-title">{activeCap.title}</h3>
                      <p className="spx-ais-detail-overview">{activeCap.description}</p>

                      <div className="spx-ais-detail-deliverables">
                        <h4 className="spx-ais-detail-sub">Key Engineering Deliverables</h4>
                        <ul>
                          {activeCap.deliverables.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="spx-ais-detail-cta">
                        <button
                          type="button"
                          className="spx-banner-demo-btn"
                          onClick={handleOpenContact}
                        >
                          Discuss {activeCap.label}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* 3. MODELS, FRAMEWORKS & COMPLIANCE */}
            <section
              className="spx-ais-models-section"
              aria-labelledby="topic-models-heading"
            >
              <div className="services-container">
                <div className="services-bento-header">
                  <h2 id="topic-models-heading" className="services-bento-heading">
                    {content.modelsHeading}
                  </h2>
                  <p className="services-bento-intro">{content.modelsIntro}</p>
                </div>

                <div className="spx-ais-models-grid">
                  {content.models.map((group) => (
                    <div key={group.title} className="spx-ais-model-card">
                      <span className="spx-ais-model-badge">{group.badge}</span>
                      <h3 className="spx-ais-model-title">{group.title}</h3>
                      <p className="spx-ais-model-desc">{group.desc}</p>
                      <div className="spx-ais-model-pills">
                        {group.items.map((item) => (
                          <span key={item} className="spx-ais-model-pill">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. INTERACTIVE ARCHITECTURE STACK */}
            <section
              className="spx-ais-stack-section"
              aria-labelledby="topic-stack-heading"
            >
              <div className="services-container">
                <div className="services-bento-header">
                  <h2 id="topic-stack-heading" className="services-bento-heading">
                    {content.stackHeading}
                  </h2>
                  <p className="services-bento-intro">{content.stackIntro}</p>
                </div>

                <div className="spx-ais-stack-layout">
                  <div
                    className="spx-ais-stack-tabs"
                    role="tablist"
                    aria-label="Architecture Layers"
                  >
                    {content.stackLayers.map((layer) => {
                      const isActive = layer.id === activeLayer?.id;
                      return (
                        <button
                          key={layer.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`spx-ais-stack-tab${isActive ? ' is-active' : ''}`}
                          onClick={() => setActiveLayerId(layer.id)}
                        >
                          {layer.label}
                        </button>
                      );
                    })}
                  </div>

                  {activeLayer && (
                    <div className="spx-ais-stack-panel" role="tabpanel">
                      <h3 className="spx-ais-stack-panel-title">{activeLayer.title}</h3>
                      <p className="spx-ais-stack-panel-desc">{activeLayer.summary}</p>
                      <div className="spx-ais-stack-pills">
                        {activeLayer.items.map((item) => (
                          <span key={item} className="spx-ais-stack-pill">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* 5. DELIVERY PROCESS */}
            <section
              className="spx-ais-process-section"
              aria-labelledby="topic-process-heading"
            >
              <div className="services-container">
                <div className="services-bento-header">
                  <h2 id="topic-process-heading" className="services-bento-heading">
                    {content.processHeading}
                  </h2>
                  <p className="services-bento-intro">{content.processIntro}</p>
                </div>

                <div className="spx-ais-process-grid">
                  {content.processSteps.map((p) => (
                    <div key={p.step} className="spx-ais-process-card">
                      <span className="spx-ais-process-step">STEP {p.step}</span>
                      <h3 className="spx-ais-process-title">{p.title}</h3>
                      <p className="spx-ais-process-desc">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. INDUSTRIES TRANSFORMED (Dark Section + Crisp White Cards) */}
            <section
              className="growth-solutions-section"
              aria-labelledby="topic-industries-heading"
            >
              <div className="growth-solutions-container">
                <div className="growth-solutions-header">
                  <h2 id="topic-industries-heading" className="growth-solutions-title">
                    {content.industriesHeading}
                  </h2>
                  <p className="growth-solutions-subtitle">{content.industriesIntro}</p>
                </div>

                <div className="growth-solutions-grid">
                  {content.industries.map((ind) => (
                    <div key={ind.title} className="growth-solution-card">
                      <h3 className="growth-solution-card-title">{ind.title}</h3>
                      <p className="growth-solution-card-desc">{ind.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="spx-ais-dark-footer-link">
                  <Link href="/what-we-create/ai-agents" className="spx-banner-demo-btn">
                    Explore Custom AI Agents →
                  </Link>
                </div>
              </div>
            </section>

            {/* 7. 2-COLUMN FAQ */}
            <section className="ind-faq-section" aria-labelledby="topic-faq-heading">
              <div className="ind-faq-container">
                <div className="ind-faq-header">
                  <h2 id="topic-faq-heading" className="ind-section-title">
                    Frequently Asked Questions
                  </h2>
                  <p className="ind-section-subtitle">
                    Clear answers on architecture, data security, integrations, and ownership for{' '}
                    {topic.title}.
                  </p>
                </div>

                <div className="ind-faq-columns">
                  {[
                    content.faqs.slice(0, Math.ceil(content.faqs.length / 2)),
                    content.faqs.slice(Math.ceil(content.faqs.length / 2)),
                  ].map((colFaqs, colIdx) => {
                    const offset =
                      colIdx === 0 ? 0 : Math.ceil(content.faqs.length / 2);
                    return (
                      <div key={colIdx} className="ind-faq-col">
                        {colFaqs.map((faq, localIdx) => {
                          const idx = offset + localIdx;
                          const isOpen = openFaqIndex === idx;
                          return (
                            <div
                              key={faq.q}
                              className={`ind-faq-item${isOpen ? ' is-open' : ''}`}
                            >
                              <button
                                type="button"
                                className="ind-faq-button"
                                aria-expanded={isOpen}
                                onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                              >
                                <span className="ind-faq-question">{faq.q}</span>
                                <span className="ind-faq-icon" aria-hidden="true">
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                  >
                                    <path
                                      d="M4 6L8 10L12 6"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </span>
                              </button>
                              <div className="ind-faq-collapse" aria-hidden={!isOpen}>
                                <div className="ind-faq-answer-inner">
                                  <div className="ind-faq-answer">
                                    <p>{faq.a}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}

        {/* 8. 3 RELEVANT BLOGS ABOVE CONTACT US */}
        <RelatedBlogsSection
          slug="ai-services-solutions"
          contextLabel={topic.title}
        />
      </main>

      <Footer onOpenContact={(btn) => handleOpenContact(btn)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
