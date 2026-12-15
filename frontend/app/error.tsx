'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled route error:', error?.message || 'Unknown error');
  }, [error]);

  return (
    <main
      id="main-content"
      style={{
        minHeight: '100dvh',
        background: '#ffffff',
        color: '#060e24',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 20px',
        textAlign: 'center',
      }}
    >
      <img
        src="/logos/small-logo.webp"
        alt="SPANYX"
        width={48}
        height={48}
        style={{ marginBottom: 24, borderRadius: 10 }}
      />
      <h1
        style={{
          margin: '0 0 12px',
          fontSize: 'clamp(26px, 4vw, 36px)',
          fontWeight: 700,
          letterSpacing: '-0.025em',
          color: '#060e24',
        }}
      >
        Something went wrong
      </h1>
      <p
        style={{
          margin: '0 0 28px',
          maxWidth: 460,
          fontSize: 15.5,
          lineHeight: 1.6,
          color: '#475569',
        }}
      >
        We encountered an unexpected error while loading this page. Please try again or return to the SPANYX homepage.
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            padding: '12px 24px',
            borderRadius: 999,
            background: '#060e24',
            color: '#ffffff',
            border: 'none',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Try Again
        </button>
        <Link
          href="/"
          style={{
            padding: '12px 24px',
            borderRadius: 999,
            background: '#f8fafc',
            color: '#060e24',
            border: '1px solid #cbd5e1',
            fontSize: 14,
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
