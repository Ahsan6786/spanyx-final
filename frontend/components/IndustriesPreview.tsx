'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { INDUSTRIES_SUMMARY } from '@/data/industriesSummary';
import { prewarmIndustryImage } from '@/lib/performance/imagePrewarm';

interface IndustriesPreviewProps {
  onOpenContact?: (buttonEl: HTMLElement) => void;
  title?: string;
}

const PAGE_SIZE = 4;

const CLIENT_LOGOS = [
  {
    name: 'MIT-WPU',
    png: '/images/clients/partner-logo-1.png',
    webp: '/images/clients/partner-logo-1.webp',
  },
  {
    name: 'LTC',
    png: '/images/clients/ltc.png',
    webp: '/images/clients/ltc.webp',
  },
  {
    name: 'TradeMax',
    png: '/images/clients/trademax.png',
    webp: '/images/clients/trademax.webp',
  },
  {
    name: 'Rural Immersion',
    png: '/images/clients/rural-immersion.png',
    webp: '/images/clients/rural-immersion.webp',
  },
  {
    name: 'Revial',
    webp: '/images/clients/revial.webp',
    isRevial: true,
  },
  {
    name: 'Client Partner',
    png: '/images/clients/logoo.jpg',
    webp: '/images/clients/logoo.webp',
    contained: true,
  },
];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export default function IndustriesPreview({
  onOpenContact,
  title = 'Empowering 16+ Global Industries With Custom Digital Platforms',
}: IndustriesPreviewProps) {
  const [page, setPage] = useState(0);
  const total = INDUSTRIES_SUMMARY.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const startIdx = page * PAGE_SIZE;
  const endIdx = Math.min(startIdx + PAGE_SIZE, total);
  const visibleIndustries = INDUSTRIES_SUMMARY.slice(startIdx, endIdx);

  const handlePrev = () => {
    setPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setPage((prev) => (prev + 1 >= totalPages ? 0 : prev + 1));
  };

  return (
    <section
      className="industries-preview-section ind-showcase-section"
      id="industries-preview"
      aria-labelledby="industries-preview-title"
    >
      <div className="ind-showcase-container">
        {/* Editorial Left-Aligned Section Header */}
        <div className="landing-section-header industries-preview-header">
          <h2 id="industries-preview-title" className="landing-section-title">
            {title}
          </h2>
        </div>

        {/* Top Bar: Prev/Next Controls on Right */}
        <div className="ind-showcase-topbar">
          <span className="ind-showcase-label" aria-hidden="true" />

          <div className="ind-showcase-controls">
            <button
              type="button"
              className="ind-showcase-prev-btn"
              onClick={handlePrev}
              aria-label="Previous 4 industries"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M12.5 8H3.5M3.5 8L7.5 4M3.5 8L7.5 12"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              className="ind-showcase-next-btn"
              onClick={handleNext}
              aria-label="Next 4 industries"
            >
              <span>NEXT</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Crisp Horizontal Divider */}
        <div className="ind-showcase-divider" aria-hidden="true" />

        {/* 4-Card Black Accordion Row */}
        <div
          key={page}
          className="ind-showcase-track"
          aria-label={`Industries ${startIdx + 1} to ${endIdx} of ${total}`}
        >
          {visibleIndustries.map((industry, idx) => {
            const globalNumber = pad2(startIdx + idx + 1);
            const slug = industry.slug || industry.id;

            return (
              <Link
                key={industry.id}
                href={`/industries/${slug}`}
                className="ind-showcase-card"
                id={`home-industry-${industry.id}`}
                title={`Explore ${industry.name}`}
                onMouseEnter={() => prewarmIndustryImage(slug)}
                onTouchStart={() => prewarmIndustryImage(slug)}
                onFocus={() => prewarmIndustryImage(slug)}
              >
                {/* Portrait Card Background Image */}
                <img
                  src={`/images/industries/cards/${slug}.webp`}
                  alt={industry.name}
                  width={840}
                  height={1120}
                  loading={page === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="ind-showcase-card-img"
                />
                <div className="ind-showcase-card-scrim" aria-hidden="true" />

                {/* Top-Right Circular Arrow */}
                <div className="ind-showcase-card-top">
                  <span className="ind-showcase-circle-arrow" aria-hidden="true">
                    <svg
                      className="ind-arrow-right"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <svg
                      className="ind-arrow-diag"
                      width="15"
                      height="15"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                {/* Bottom Content: Number + Uppercase Name + Expandable Highlights */}
                <div className="ind-showcase-card-bottom">
                  <span className="ind-showcase-num">{globalNumber}</span>
                  <h3 className="ind-showcase-name">{industry.name}</h3>

                  <ul className="ind-showcase-highlights" aria-label={`${industry.name} capabilities`}>
                    {industry.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Explore All Industries CTA */}
        <div className="industries-preview-footer">
          <Link href="/industries" className="industries-preview-all-btn">
            <span>Explore All Industries</span>
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 12L12 4M12 4H5.5M12 4V10.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* Black 2-Column Client Logos Band Below Explore All Industries */}
      <div className="spx-home-clients-band" aria-label="Trusted Organizations and Clients">
        <div className="spx-home-clients-container">
          <div className="spx-home-clients-left">
            <h2 className="spx-home-clients-heading">
              Trusted by Leading Organizations &amp; Academic Institutions
            </h2>
            <p className="spx-home-clients-sub">
              Delivering mission-critical software, enterprise portals, and AI systems for universities, retail leaders, and high-growth ventures.
            </p>
            <button
              type="button"
              className="spx-home-clients-btn"
              onClick={(e) => onOpenContact?.(e.currentTarget)}
            >
              <span>Book a Free Demo</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div className="spx-home-clients-grid" aria-label="Our Clients">
            {CLIENT_LOGOS.map((client) => (
              <div key={client.name} className="spx-home-client-tile">
                <div className="spx-home-client-logo-pill">
                  {client.webp && client.png ? (
                    <picture>
                      <source srcSet={client.webp} type="image/webp" />
                      <img
                        src={client.png}
                        alt={client.name}
                        className={[
                          'spx-home-client-img',
                          client.contained && 'is-contained',
                          client.isRevial && 'is-revial',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        loading="lazy"
                        decoding="async"
                        width={200}
                        height={64}
                      />
                    </picture>
                  ) : (
                    <img
                      src={client.webp || client.png}
                      alt={client.name}
                      className={[
                        'spx-home-client-img',
                        client.contained && 'is-contained',
                        client.isRevial && 'is-revial',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      loading="lazy"
                      decoding="async"
                      width={200}
                      height={64}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
