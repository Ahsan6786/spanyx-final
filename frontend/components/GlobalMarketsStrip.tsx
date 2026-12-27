'use client';

import React from 'react';
import Link from 'next/link';

interface MarketCard {
  name: string;
  city: string;
  href: string;
  image: string;
  imageAlt: string;
  flag: React.ReactNode;
}

function CircularFlag({ children }: { children: React.ReactNode }) {
  return (
    <span className="spx-market-flag" aria-hidden="true">
      <svg viewBox="0 0 32 32" width="28" height="28">
        <defs>
          <clipPath id="spxFlagCircle">
            <circle cx="16" cy="16" r="16" />
          </clipPath>
        </defs>
        <g clipPath="url(#spxFlagCircle)">{children}</g>
      </svg>
    </span>
  );
}

const MARKETS: MarketCard[] = [
  {
    name: 'India',
    city: 'Pune',
    href: '/',
    image: '/images/markets/india.webp',
    imageAlt: 'Pune, India — SpanyX Headquarters',
    flag: (
      <CircularFlag>
        <rect width="32" height="10.7" y="0" fill="#FF9933" />
        <rect width="32" height="10.7" y="10.7" fill="#FFFFFF" />
        <rect width="32" height="10.7" y="21.3" fill="#138808" />
        <circle cx="16" cy="16" r="3.2" fill="none" stroke="#000080" strokeWidth="1.2" />
      </CircularFlag>
    ),
  },
  {
    name: 'United States',
    city: 'New York',
    href: '/newyork',
    image: '/images/markets/usa.webp',
    imageAlt: 'New York City skyline — SpanyX USA',
    flag: (
      <CircularFlag>
        <rect width="32" height="32" fill="#B22234" />
        <rect width="32" height="3.2" y="3.2" fill="#FFFFFF" />
        <rect width="32" height="3.2" y="9.6" fill="#FFFFFF" />
        <rect width="32" height="3.2" y="16" fill="#FFFFFF" />
        <rect width="32" height="3.2" y="22.4" fill="#FFFFFF" />
        <rect width="32" height="3.2" y="28.8" fill="#FFFFFF" />
        <rect width="16" height="16" fill="#3C3B6E" />
      </CircularFlag>
    ),
  },
  {
    name: 'United Kingdom',
    city: 'London',
    href: '/london',
    image: '/images/markets/uk.webp',
    imageAlt: 'London Tower Bridge & skyline — SpanyX UK',
    flag: (
      <CircularFlag>
        <rect width="32" height="32" fill="#012169" />
        <path d="M0 0L32 32M32 0L0 32" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M0 0L32 32M32 0L0 32" stroke="#C8102E" strokeWidth="2.4" />
        <path d="M16 0V32M0 16H32" stroke="#FFFFFF" strokeWidth="7" />
        <path d="M16 0V32M0 16H32" stroke="#C8102E" strokeWidth="4" />
      </CircularFlag>
    ),
  },
  {
    name: 'UAE',
    city: 'Dubai',
    href: '/dubai',
    image: '/images/markets/uae.webp',
    imageAlt: 'Burj Khalifa, Dubai — SpanyX UAE',
    flag: (
      <CircularFlag>
        <rect width="32" height="10.7" y="0" fill="#00732F" />
        <rect width="32" height="10.7" y="10.7" fill="#FFFFFF" />
        <rect width="32" height="10.7" y="21.3" fill="#000000" />
        <rect width="9.5" height="32" x="0" fill="#FF0000" />
      </CircularFlag>
    ),
  },
  {
    name: 'Saudi Arabia',
    city: 'Riyadh',
    href: '/riyadh',
    image: '/images/markets/ksa.webp',
    imageAlt: 'Riyadh Kingdom Centre skyline — SpanyX Saudi Arabia',
    flag: (
      <CircularFlag>
        <rect width="32" height="32" fill="#006C35" />
        <rect x="7" y="12.5" width="18" height="2.4" rx="1.2" fill="#FFFFFF" />
        <rect x="9" y="18.5" width="14" height="1.6" rx="0.8" fill="#FFFFFF" />
      </CircularFlag>
    ),
  },
  {
    name: 'Canada',
    city: 'Toronto',
    href: '/toronto',
    image: '/images/markets/canada.webp',
    imageAlt: 'Toronto CN Tower skyline — SpanyX Canada',
    flag: (
      <CircularFlag>
        <rect width="32" height="32" fill="#FFFFFF" />
        <rect width="8.5" height="32" x="0" fill="#FF0000" />
        <rect width="8.5" height="32" x="23.5" fill="#FF0000" />
        <path d="M16 9L17.8 13.2L21.5 12.6L19 15.8L20.8 18.2L16.8 18L16 22L15.2 18L11.2 18.2L13 15.8L10.5 12.6L14.2 13.2Z" fill="#FF0000" />
      </CircularFlag>
    ),
  },
  {
    name: 'Australia',
    city: 'Sydney',
    href: '/sydney',
    image: '/images/markets/australia.webp',
    imageAlt: 'Sydney Opera House & Harbour Bridge — SpanyX Australia',
    flag: (
      <CircularFlag>
        <rect width="32" height="32" fill="#012169" />
        <path d="M0 0L16 16M16 0L0 16" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M0 0L16 16M16 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
        <path d="M8 0V16M0 8H16" stroke="#FFFFFF" strokeWidth="4.2" />
        <path d="M8 0V16M0 8H16" stroke="#C8102E" strokeWidth="2.4" />
        <circle cx="24" cy="10" r="1.4" fill="#FFFFFF" />
        <circle cx="21" cy="17" r="1.4" fill="#FFFFFF" />
        <circle cx="26" cy="18" r="1.4" fill="#FFFFFF" />
        <circle cx="23" cy="24" r="1.7" fill="#FFFFFF" />
      </CircularFlag>
    ),
  },
  {
    name: 'Germany',
    city: 'Berlin',
    href: '/berlin',
    image: '/images/markets/germany.webp',
    imageAlt: 'Berlin skyline — SpanyX Germany',
    flag: (
      <CircularFlag>
        <rect width="32" height="10.7" y="0" fill="#000000" />
        <rect width="32" height="10.7" y="10.7" fill="#DD0000" />
        <rect width="32" height="10.7" y="21.3" fill="#FFCE00" />
      </CircularFlag>
    ),
  },
];

export default function GlobalMarketsStrip() {
  return (
    <section className="spx-markets-strip" aria-label="Global Markets We Serve">
      <div className="spx-markets-inner">
        <div className="spx-markets-grid">
          {MARKETS.map((market) => (
            <Link key={market.name} href={market.href} className="spx-market-card">
              <img
                src={market.image}
                alt={market.imageAlt}
                className="spx-market-img"
                width={600}
                height={800}
                loading="lazy"
                decoding="async"
              />
              <div className="spx-market-scrim" aria-hidden="true" />
              <div className="spx-market-overlay">
                <div className="spx-market-card-top">
                  {market.flag}
                  <span className="spx-market-arrow" aria-hidden="true">
                    →
                  </span>
                </div>
                <h3 id={`market-${market.name.toLowerCase().replace(/\s+/g, '-')}`} className="spx-market-name">{market.name}</h3>
                <p className="spx-market-city">{market.city}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
