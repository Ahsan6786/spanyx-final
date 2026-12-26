'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import MobileFullscreenMenu from './MobileFullscreenMenu';

interface SdpMobileMenuButtonProps {
  onOpenContact: (buttonEl: HTMLElement) => void;
}

/**
 * Renders the 3-line mobile sidebar trigger and fullscreen menu inside
 * `.sdp-header-right` bars so non-home pages show the sidebar menu on mobile.
 */
export default function SdpMobileMenuButton({
  onOpenContact,
}: SdpMobileMenuButtonProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        className={`header-menu-btn sdp-mobile-menu-btn${isOpen ? ' is-active' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        aria-expanded={isOpen}
        aria-label="Toggle Navigation Menu"
        title="Menu"
      >
        <span className="header-menu-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <MobileFullscreenMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onOpenContact={onOpenContact}
      />
    </>
  );
}
