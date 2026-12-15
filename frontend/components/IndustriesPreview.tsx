'use client';

import React from 'react';
import Link from 'next/link';
import { INDUSTRIES_SUMMARY } from '@/data/industriesSummary';
import { prewarmIndustryImage } from '@/lib/performance/imagePrewarm';

interface IndustriesPreviewProps {
  onOpenContact?: (buttonEl: HTMLElement) => void;
}

export default function IndustriesPreview({ onOpenContact }: IndustriesPreviewProps) {
  return (
    <section
      className="industries-preview-section"
      id="industries-preview"
      aria-labelledby="industries-preview-title"
    >
      <div className="industries-preview-container">
        {/* Section Header: Centered Big Bold Title + Simple Subtitle */}
        <div className="landing-section-header industries-preview-header">
          <h2 id="industries-preview-title" className="landing-section-title">
            Industries We Work With
          </h2>
          <p className="industries-preview-subtitle">
            Custom software and web platforms built for your specific field.
          </p>
        </div>

        {/* 16 Industry Cards Grid (Clean, minimal: Icon + Title + Explore) */}
        <div className="industries-grid" aria-label="Industries We Work With">
          {INDUSTRIES_SUMMARY.map((industry) => (
            <Link
              key={industry.id}
              href={`/industries/${industry.slug || industry.id}`}
              className="industry-card industry-book-slot"
              id={`home-industry-${industry.id}`}
              title={`View ${industry.name}`}
              onMouseEnter={() => prewarmIndustryImage(industry.slug || industry.id)}
              onTouchStart={() => prewarmIndustryImage(industry.slug || industry.id)}
              onFocus={() => prewarmIndustryImage(industry.slug || industry.id)}
            >
              <div className="industry-book">
                <div className="industry-book-flip">
                  <div className="industry-book-flip-inner">
                    {/* Closed Front Cover — Exact Current SPANYX Card UI */}
                    <div className="industry-book-front">
                      <div className="industry-card-icon-wrap">
                        <img
                          src={industry.iconSrc}
                          alt={industry.name}
                          className="industry-card-icon"
                          loading="lazy"
                          decoding="async"
                          width={72}
                          height={72}
                        />
                      </div>

                      <h3 className="industry-card-title">
                        <span>{industry.name}</span>
                        <span className="industry-card-arrow" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                            <path
                              d="M4 12L12 4M12 4H5.5M12 4V10.5"
                              stroke="currentColor"
                              strokeWidth="1.9"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </h3>
                    </div>

                    {/* Swung-Open Left Page (Back of Front Cover) */}
                    <div className="industry-book-back" aria-hidden="true">
                      <img
                        src={industry.heroMobileWebp}
                        alt=""
                        width={600}
                        height={750}
                        className="industry-book-back-img"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="industry-book-back-overlay">
                        <span className="industry-book-back-title">{industry.name}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Revealed Right Inside Page */}
                <div className="industry-book-inside">
                  <div className="industry-book-inside-inner">
                    <span className="industry-book-inside-title">{industry.name}</span>
                    <p className="industry-book-inside-text">{industry.subtitle}</p>
                    <span className="industry-book-inside-btn">
                      <span>Explore</span>
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M4 12L12 4M12 4H5.5M12 4V10.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Explore All Industries Button */}
        <div className="industries-preview-footer">
          <Link href="/industries" className="industries-preview-all-btn">
            <span>Explore All Industries</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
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

