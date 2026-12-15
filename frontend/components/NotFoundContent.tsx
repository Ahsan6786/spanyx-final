'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import ContactOverlay, { ContactOverlayHandle } from '@/components/ContactOverlay';
import { handleSmartBackNavigation } from '@/components/navigation/ScrollRestorationManager';

/** Full-screen minimal 404 experience matching the clean SPANYX visual system. */
export default function NotFoundContent() {
  const router = useRouter();
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);

  const handleOpenContact = (buttonEl: HTMLElement) => {
    contactOverlayRef.current?.openFrom(buttonEl);
  };

  return (
    <div className="spx-404-page apple-page-root">
      <div className="about-header-wrapper">
        <Header
          onOpenContact={handleOpenContact}
          alwaysOpen={true}
          showBackButton={false}
          showLogo={true}
        />
      </div>

      <main id="main-content" className="spx-404-main">
        <div className="spx-404-stage">
          <div className="spx-404-graphic" aria-hidden="true">
            <svg
              viewBox="0 0 600 250"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="spx-404-svg"
            >
              {/* Floating outer pills & accent streaks */}
              <g className="spx-404-float-slow">
                <rect x="212" y="14" width="16" height="7" rx="3.5" fill="#FFBE0B" />
                <rect x="336" y="34" width="34" height="8" rx="4" fill="#FFBE0B" />
                <rect x="424" y="34" width="14" height="7" rx="3.5" fill="#00A859" />
                <rect x="492" y="96" width="38" height="12" rx="6" fill="#FFBE0B" />
                <rect x="74" y="128" width="18" height="7" rx="3.5" fill="#1D63FF" />
                <rect x="296" y="214" width="20" height="7" rx="3.5" fill="#00A859" />
              </g>

              <g className="spx-404-float-mid">
                <rect x="172" y="34" width="22" height="7" rx="3.5" fill="#00A859" />
                <rect x="228" y="42" width="14" height="7" rx="3.5" fill="#FF3B30" />
                <rect x="252" y="36" width="20" height="6" rx="3" fill="#1D63FF" />
                <rect x="256" y="45" width="26" height="5" rx="2.5" fill="#1D63FF" />
                <rect x="249" y="53" width="12" height="5" rx="2.5" fill="#1D63FF" />
                <rect x="314" y="48" width="14" height="6" rx="3" fill="#FF3B30" />
                <rect x="524" y="146" width="26" height="9" rx="4.5" fill="#00A859" />
                <rect x="64" y="80" width="24" height="8" rx="4" fill="#00A859" />
              </g>

              {/* Layer 1: Speed-streak capsules behind left Yellow 4 */}
              <rect x="116" y="64" width="52" height="11" rx="5.5" fill="#00A859" />
              <rect x="104" y="75" width="76" height="12" rx="6" fill="#00A859" />
              <rect x="118" y="87" width="60" height="11" rx="5.5" fill="#00A859" />
              <rect x="86" y="102" width="46" height="10" rx="5" fill="#FFBE0B" />
              <rect x="94" y="114" width="48" height="10" rx="5" fill="#00A859" />
              <rect x="100" y="156" width="66" height="11" rx="5.5" fill="#FF3B30" />
              <rect x="82" y="168" width="52" height="10" rx="5" fill="#FF3B30" />
              <rect x="106" y="180" width="68" height="11" rx="5.5" fill="#FF3B30" />
              <rect x="148" y="191" width="62" height="11" rx="5.5" fill="#FF3B30" />
              <rect x="208" y="178" width="22" height="9" rx="4.5" fill="#FF3B30" />

              {/* Layer 1: Speed-streak capsules behind center Red O */}
              <rect x="312" y="82" width="68" height="12" rx="6" fill="#FFBE0B" />
              <rect x="328" y="96" width="58" height="11" rx="5.5" fill="#FFBE0B" />
              <rect x="344" y="110" width="46" height="10" rx="5" fill="#FFBE0B" />
              <rect x="228" y="118" width="40" height="11" rx="5.5" fill="#FFBE0B" />
              <rect x="242" y="190" width="64" height="10" rx="5" fill="#FF3B30" />

              {/* Layer 1: Speed-streak capsules behind right Blue 4 */}
              <rect x="406" y="56" width="60" height="11" rx="5.5" fill="#1D63FF" />
              <rect x="424" y="68" width="58" height="12" rx="6" fill="#00A859" />
              <rect x="412" y="80" width="76" height="12" rx="6" fill="#00A859" />
              <rect x="436" y="93" width="58" height="11" rx="5.5" fill="#00A859" />
              <rect x="380" y="120" width="54" height="10" rx="5" fill="#00A859" />
              <rect x="430" y="132" width="72" height="12" rx="6" fill="#00A859" />
              <rect x="364" y="154" width="64" height="11" rx="5.5" fill="#FF3B30" />
              <rect x="454" y="160" width="52" height="10" rx="5" fill="#FFBE0B" />
              <rect x="410" y="182" width="74" height="11" rx="5.5" fill="#1D63FF" />
              <rect x="434" y="194" width="44" height="10" rx="5" fill="#FF3B30" />

              {/* Layer 2: Chunky Geometric "4" (Yellow) */}
              <path
                d="M176 70L108 150H202M176 70V194"
                stroke="#FFBE0B"
                strokeWidth="36"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Layer 2: Chunky Geometric "0" (Red) */}
              <ellipse
                cx="300"
                cy="134"
                rx="44"
                ry="48"
                stroke="#FF3B30"
                strokeWidth="36"
              />

              {/* Layer 2: Chunky Mirrored Geometric "4" (Blue) */}
              <path
                d="M424 70L492 150H398M424 70V194"
                stroke="#1D63FF"
                strokeWidth="36"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Layer 3: Crisp foreground micro-accent dashes */}
              <rect x="86" y="138" width="26" height="8" rx="4" fill="#00A859" />
              <rect x="200" y="162" width="20" height="7" rx="3.5" fill="#FFBE0B" />
              <rect x="272" y="196" width="16" height="6" rx="3" fill="#FFBE0B" />
              <rect x="374" y="100" width="22" height="7" rx="3.5" fill="#1D63FF" />
              <rect x="494" y="162" width="18" height="7" rx="3.5" fill="#FF3B30" />
              <rect x="190" y="210" width="11" height="6" rx="3" fill="#FF3B30" />
              <rect x="406" y="210" width="12" height="6" rx="3" fill="#FFBE0B" />
            </svg>
          </div>

          <h1 className="spx-404-title">Something is wrong</h1>
          <p className="spx-404-desc">
            The page you are looking for was moved, removed, renamed or might never existed!
          </p>

          <Link
            href="/"
            className="spx-404-home-btn"
            aria-label="Return to SPANYX homepage"
            title="Return to Home"
            onClick={(e) =>
              handleSmartBackNavigation(e, router, '/', {
                requireParentMatch: false,
              })
            }
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M13 13L5 5M5 5H11.5M5 5V11.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </main>

      <footer className="spx-404-footer">
        <div className="spx-404-legal">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <span className="spx-404-legal-sep" aria-hidden="true">
            |
          </span>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
        </div>
      </footer>

      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
