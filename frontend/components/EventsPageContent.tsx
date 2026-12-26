'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import DynamicIslandNav from '@/components/DynamicIslandNav';
import SdpMobileMenuButton from '@/components/SdpMobileMenuButton';
import ContactOverlay, { ContactOverlayHandle } from '@/components/ContactOverlay';
import Footer from '@/components/Footer';
import { SPANYX_EVENTS, SpanyxEventItem } from '@/data/eventsData';
import { handleSmartBackNavigation } from '@/components/navigation/ScrollRestorationManager';

export default function EventsPageContent() {
  const router = useRouter();
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);

  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');

  const regions = useMemo(
    () => Array.from(new Set(SPANYX_EVENTS.map((e) => e.region))),
    []
  );
  const months = useMemo(
    () => Array.from(new Set(SPANYX_EVENTS.map((e) => e.monthKey))),
    []
  );

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SPANYX_EVENTS.filter((ev) => {
      if (selectedRegion && ev.region !== selectedRegion) return false;
      if (selectedMonth && ev.monthKey !== selectedMonth) return false;
      if (q) {
        const haystack = `${ev.name} ${ev.location} ${ev.region} ${ev.monthKey}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [search, selectedRegion, selectedMonth]);

  const groupedByMonth = useMemo(() => {
    const groups: { monthKey: string; monthLabel: string; yearLabel: string; items: SpanyxEventItem[] }[] = [];
    for (const ev of filteredEvents) {
      let existing = groups.find((g) => g.monthKey === ev.monthKey);
      if (!existing) {
        existing = {
          monthKey: ev.monthKey,
          monthLabel: ev.monthLabel,
          yearLabel: ev.yearLabel,
          items: [],
        };
        groups.push(existing);
      }
      existing.items.push(ev);
    }
    return groups;
  }, [filteredEvents]);

  const hasActiveFilter = Boolean(search || selectedRegion || selectedMonth);

  const clearFilters = () => {
    setSearch('');
    setSelectedRegion('');
    setSelectedMonth('');
  };

  return (
    <div className="spx-events-page ind-has-top-banner apple-page-root">
      <DynamicIslandNav onOpenContact={(btn) => contactOverlayRef.current?.openFrom(btn)} />

      {/* Top Navigation Bar (Overlays the Video Hero) */}
      <header className="sdp-header">
        <div className="sdp-header-inner">
          <div className="sdp-header-left">
            <Link
              href="/"
              className="sdp-circle-back-btn"
              title="Back to Home"
              aria-label="Back to Home"
              onClick={(e) => handleSmartBackNavigation(e, router, '/')}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <div className="sdp-header-right">
            <button
              type="button"
              className="sdp-nav-contact-btn"
              onClick={(e) => {
                e.preventDefault();
                contactOverlayRef.current?.openFrom(e.currentTarget);
              }}
            >
              <span>Contact Us</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M4 12L12 4M12 4H5.5M12 4V10.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <SdpMobileMenuButton
              onOpenContact={(btn) => contactOverlayRef.current?.openFrom(btn)}
            />
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* 1. Background Video Hero (dubai4.mp4) */}
        <section className="spx-ev-hero" aria-labelledby="spx-ev-title">
          <div className="spx-ev-hero-media" aria-hidden="true">
            <video
              className="spx-ev-hero-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src="/videos/events/dubai4.mp4" type="video/mp4" />
            </video>
            <div className="spx-ev-hero-shade" />
          </div>

          <div className="spx-ev-container">
            <div className="spx-ev-hero-inner">
              <div className="spx-ev-kicker">
                <Link href="/" className="spx-ev-kicker-link">
                  SPANYX
                </Link>
                <span>/ Events</span>
              </div>
              <h1 id="spx-ev-title" className="spx-ev-hero-title">
                EVENTS &amp; CONFERENCES
              </h1>
            </div>
          </div>
        </section>

        {/* 2. Filter Bar & Month-Grouped Directory */}
        <section className="spx-ev-section" aria-label="Events Directory">
          <div className="spx-ev-filterbar">
            <div className="spx-ev-container">
              <div className="spx-ev-filter-grid">
                <div className="spx-ev-filter-label">Filters</div>

                <input
                  type="search"
                  placeholder="Search"
                  aria-label="Search events"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="spx-ev-search"
                />

                <select
                  aria-label="Region"
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="spx-ev-select"
                >
                  <option value="">Region</option>
                  {regions.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Month"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="spx-ev-select"
                >
                  <option value="">Month</option>
                  {months.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>

                <div className="spx-ev-meta">
                  <span className="spx-ev-count" aria-live="polite">
                    {filteredEvents.length} {filteredEvents.length === 1 ? 'Event' : 'Events'}
                  </span>
                  {hasActiveFilter && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="spx-ev-clear"
                    >
                      Clear filter
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="spx-ev-container spx-ev-list">
            {groupedByMonth.length === 0 ? (
              <div className="spx-ev-empty">
                <p className="spx-ev-empty-text">No events match these filters.</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="spx-ev-clear is-active"
                >
                  Clear filter
                </button>
              </div>
            ) : (
              groupedByMonth.map((group) => (
                <div key={group.monthKey} className="spx-ev-month">
                  <div className="spx-ev-month-head">
                    <span className="spx-ev-month-name">{group.monthLabel}</span>
                    <span className="spx-ev-month-meta">{group.yearLabel}</span>
                  </div>

                  <div className="spx-ev-month-rows">
                    {group.items.map((ev) => (
                      <a
                        key={ev.id}
                        href={ev.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="spx-ev-row"
                      >
                        <div className="spx-ev-date">
                          <span className="spx-ev-day">{ev.dayStart}</span>
                          {ev.dayEnd && <span className="spx-ev-day-end">{ev.dayEnd}</span>}
                        </div>

                        <div className="spx-ev-main">
                          <h2 className="spx-ev-name">{ev.name}</h2>
                        </div>

                        <div className="spx-ev-loc">
                          <span className="spx-ev-city">{ev.location}</span>
                          <span className="spx-ev-continent">{ev.region}</span>
                        </div>

                        <span className="spx-ev-go" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path
                              d="M4 10L10 4M5 4h5v5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <Footer onOpenContact={(btn) => contactOverlayRef.current?.openFrom(btn)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
