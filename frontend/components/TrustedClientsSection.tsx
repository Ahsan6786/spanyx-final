'use client';

import React from 'react';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';

interface TrustedClientsSectionProps {
  onOpenContact?: (buttonEl: HTMLElement) => void;
}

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

export default function TrustedClientsSection({
  onOpenContact,
}: TrustedClientsSectionProps) {
  return (
    <section
      className="spx-home-clients-band"
      aria-label="Trusted Organizations and Clients"
    >
      <div className="spx-home-clients-container">
        <div className="spx-home-clients-left">
          <h2 className="spx-home-clients-heading">
            Trusted by Leading Organizations &amp; Academic Institutions
          </h2>
          <p className="spx-home-clients-sub">
            Delivering core business software, enterprise portals, and AI
            systems for universities, retail leaders, and high-growth ventures.
          </p>
          <div className="spx-banner-actions">
            <button
              type="button"
              className="spx-home-clients-btn"
              onClick={(e) => onOpenContact?.(e.currentTarget)}
            >
              <span>Book a Free Demo</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <WhatsAppCtaButton variant="light" label="WhatsApp" />
          </div>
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
    </section>
  );
}
