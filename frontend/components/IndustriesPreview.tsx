'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { INDUSTRIES_SUMMARY } from '@/data/industriesSummary';
import { prewarmIndustryImage } from '@/lib/performance/imagePrewarm';

interface IndustriesPreviewProps {
  onOpenContact?: (buttonEl: HTMLElement) => void;
  title?: string;
  subtitle?: string;
}

const PAGE_SIZE = 4;

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export default function IndustriesPreview({
  title = 'Custom Software Development for 16+ Global Industries',
  subtitle = 'Sector-specific web platforms, custom ERP systems, and AI workflows built for compliance and scale.',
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
          <p className="landing-section-subtitle">
            {subtitle}
          </p>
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
                  loading="lazy"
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
                  <h3 id={`home-industry-title-${industry.id}`} className="ind-showcase-name">{industry.name}</h3>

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
    </section>
  );
}
