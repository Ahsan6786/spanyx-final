'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@spanyx.in');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Failed to authenticate.');
        setIsLoading(false);
        return;
      }

      router.push('/admin/dashboard');
    } catch {
      setError('A connection error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  const strengthLevel = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;

  return (
    <div
      className="admin-login-root"
      style={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #e8f0fe 0%, #dce7fc 50%, #eef4ff 100%)',
        padding: 20,
        boxSizing: 'border-box',
      }}
    >
      <div className="admin-login-split">
        {/* LEFT PANEL — WHITE WITH EXACT FLAT VECTOR ILLUSTRATION */}
        <div className="admin-login-left">
          <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-start' }}>
            <img
              src="/logos/spanyx-final-logo-done.png"
              alt="SPANYX"
              width={130}
              height={36}
              style={{ height: 26, width: 'auto', objectFit: 'contain' }}
            />
          </div>

          <svg
            viewBox="0 0 420 340"
            width="100%"
            style={{ maxWidth: 360, height: 'auto', margin: '12px 0' }}
            aria-hidden="true"
          >
            {/* Subtle ground line */}
            <line x1="22" y1="306" x2="396" y2="306" stroke="#93c5fd" strokeWidth="1.5" />

            {/* Soft leaf silhouette behind person */}
            <path
              d="M46 306 C24 276 24 236 42 216 C58 238 62 272 52 306 Z"
              fill="#dbeafe"
            />
            <path d="M46 306 L44 230" stroke="#93c5fd" strokeWidth="1.2" fill="none" />

            {/* Dashed curved connectors */}
            <path
              d="M54 134 C34 114 38 78 62 66"
              fill="none"
              stroke="#64748b"
              strokeWidth="1.3"
              strokeDasharray="4 4"
            />
            <path
              d="M348 92 C368 112 368 144 352 162"
              fill="none"
              stroke="#64748b"
              strokeWidth="1.3"
              strokeDasharray="4 4"
            />

            {/* Top-left dashed password pill */}
            <rect
              x="60"
              y="32"
              width="148"
              height="36"
              rx="4"
              fill="#ffffff"
              stroke="#64748b"
              strokeWidth="1.3"
              strokeDasharray="4 3"
            />
            <circle cx="84" cy="50" r="4" fill="#93c5fd" />
            <circle cx="103" cy="50" r="4" fill="#93c5fd" />
            <circle cx="122" cy="50" r="4" fill="#93c5fd" />
            <circle cx="141" cy="50" r="4" fill="#93c5fd" />
            <circle cx="160" cy="50" r="4" fill="#93c5fd" />
            <circle cx="179" cy="50" r="4" fill="#93c5fd" />

            {/* Top-right dashed circle with key icon */}
            <circle
              cx="316"
              cy="90"
              r="28"
              fill="#ffffff"
              stroke="#64748b"
              strokeWidth="1.3"
              strokeDasharray="4 3"
            />
            <g transform="translate(304 78) rotate(-40 12 12)">
              <circle cx="8" cy="12" r="5" fill="none" stroke="#1d4ed8" strokeWidth="3" />
              <line x1="13" y1="12" x2="25" y2="12" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
              <line x1="20" y1="12" x2="20" y2="17" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
              <line x1="24" y1="12" x2="24" y2="16" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Interlocking gears above panel */}
            <g transform="translate(182 96)">
              <circle cx="0" cy="0" r="14" fill="#1d4ed8" />
              <circle cx="0" cy="0" r="6" fill="#ffffff" />
              <path
                d="M-3-18h6l1 4h-8zM-3 14h6l1 4h-8zM-18-3v6l4 1v-8zM14-3v6l4 1v-8zM-13-13l4-4 3 3-4 4zM10 10l4-4 3 3-4 4zM-13 13l-4-4 3-3 4 4zM10-10l-4-4 3-3 4 4z"
                fill="#1d4ed8"
              />
            </g>
            <g transform="translate(232 124)">
              <circle cx="0" cy="0" r="24" fill="#ffffff" stroke="#60a5fa" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="11" fill="#ffffff" stroke="#60a5fa" strokeWidth="1.5" />
            </g>

            {/* Main light-blue admin UI panel */}
            <rect x="136" y="132" width="198" height="174" fill="#dbeafe" />
            {/* Input bars inside panel */}
            <rect x="156" y="152" width="158" height="22" rx="3" fill="#ffffff" />
            <rect x="156" y="186" width="158" height="22" rx="3" fill="#ffffff" />
            <rect x="156" y="220" width="158" height="22" rx="3" fill="#ffffff" />
            {/* Blue submit bar */}
            <rect x="190" y="262" width="90" height="20" rx="3" fill="#1d4ed8" />

            {/* Person standing on the left */}
            {/* Legs / trousers */}
            <path
              d="M72 204 L112 204 L118 302 L100 302 L94 238 L88 302 L70 302 Z"
              fill="#ffffff"
              stroke="#1e3a8a"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Shoes */}
            <path d="M70 302 L88 302 L88 306 L64 306 Z" fill="#1d4ed8" />
            <path d="M100 302 L118 302 L123 306 L100 306 Z" fill="#1d4ed8" />
            {/* Torso / Cobalt sweater */}
            <path
              d="M64 142 C64 132 76 126 92 126 C112 126 132 134 142 146 L142 158 L118 164 L115 204 L68 204 L62 186 Z"
              fill="#1d4ed8"
            />
            {/* Hand resting on panel */}
            <rect x="136" y="140" width="18" height="10" rx="3" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.2" />
            <line x1="141" y1="140" x2="141" y2="150" stroke="#1e3a8a" strokeWidth="1" />
            <line x1="146" y1="140" x2="146" y2="150" stroke="#1e3a8a" strokeWidth="1" />
            <line x1="150" y1="140" x2="150" y2="150" stroke="#1e3a8a" strokeWidth="1" />
            {/* Left arm & hand */}
            <path d="M64 146 L52 184 L66 190 L74 166" fill="#1d4ed8" />
            <circle cx="63" cy="193" r="5" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.2" />
            {/* Head & hair */}
            <circle cx="90" cy="110" r="12" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.4" />
            <path
              d="M78 108 C78 96 90 92 100 96 C104 98 104 104 99 106 C94 103 86 104 82 111 Z"
              fill="#1d4ed8"
            />

            {/* Potted plant with padlock badge on bottom-right */}
            <path d="M322 252 L368 252 L362 306 L328 306 Z" fill="#1d4ed8" />
            <rect x="316" y="246" width="58" height="9" rx="2" fill="#93c5fd" />
            {/* Leaves */}
            <path d="M345 246 C332 238 324 226 324 218 C334 220 342 230 345 246 Z" fill="#1d4ed8" />
            <path d="M345 246 C358 238 366 226 366 218 C356 220 348 230 345 246 Z" fill="#1d4ed8" />
            {/* Padlock badge */}
            <circle cx="345" cy="198" r="24" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.5" />
            <circle cx="345" cy="198" r="19" fill="#eff6ff" stroke="#60a5fa" strokeWidth="1" />
            <path d="M339 196 V191 A6 6 0 0 1 351 191 V196" fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
            <rect x="336" y="195" width="18" height="14" rx="2.5" fill="#1d4ed8" />
            <circle cx="345" cy="202" r="2" fill="#ffffff" />
          </svg>

          <div style={{ fontSize: 11.5, color: '#64748b', textAlign: 'center' }}>
            Protected by SPANYX Auth · bcrypt &amp; CSRF
          </div>
        </div>

        {/* RIGHT PANEL — VIBRANT ROYAL BLUE WELCOME FORM */}
        <div className="admin-login-right">
          <h1
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#ffffff',
              margin: '0 0 8px',
              letterSpacing: '-0.02em',
            }}
          >
            Welcome!
          </h1>
          <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.8)', margin: '0 0 26px' }}>
            Sign in to access the SPANYX administration portal.
          </p>

          {error && (
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.18)',
                border: '1px solid rgba(254, 202, 202, 0.5)',
                borderRadius: 12,
                padding: '10px 14px',
                color: '#ffffff',
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 18,
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ position: 'relative' }}>
              <svg
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="#94a3b8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ position: 'absolute', left: 17, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <input
                type="email"
                required
                aria-label="Admin Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your e-mail"
                className="admin-login-pill-input"
              />
            </div>

            <div style={{ position: 'relative' }}>
              <svg
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="#94a3b8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ position: 'absolute', left: 17, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <input
                type="password"
                required
                aria-label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="admin-login-pill-input"
              />
            </div>

            {/* Password strength indicator matching screenshot */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '2px 4px' }}>
              <span style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.78)', whiteSpace: 'nowrap' }}>
                Password strength
              </span>
              <div style={{ display: 'flex', gap: 6, flex: 1 }}>
                {[1, 2, 3].map((lvl) => (
                  <span
                    key={lvl}
                    style={{
                      flex: 1,
                      height: 4,
                      borderRadius: 99,
                      background:
                        strengthLevel >= lvl
                          ? lvl === 1
                            ? '#facc15'
                            : lvl === 2
                            ? '#fde047'
                            : '#4ade80'
                          : 'rgba(15, 23, 42, 0.35)',
                      transition: 'background 0.2s ease',
                    }}
                  />
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 10, flexWrap: 'wrap' }}>
              <button
                type="submit"
                disabled={isLoading}
                style={{
                  flex: '1 1 140px',
                  height: 44,
                  background: '#f5b82e',
                  color: '#0f172a',
                  border: 'none',
                  borderRadius: 9999,
                  fontSize: 13.5,
                  fontWeight: 700,
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  boxShadow: '0 6px 18px rgba(15, 23, 42, 0.18)',
                  transition: 'transform 0.15s ease, opacity 0.15s ease',
                }}
              >
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>

              <Link
                href="/"
                style={{
                  flex: '1 1 140px',
                  height: 44,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'transparent',
                  color: '#ffffff',
                  border: '1.5px solid rgba(255, 255, 255, 0.72)',
                  borderRadius: 9999,
                  fontSize: 13.5,
                  fontWeight: 600,
                  textDecoration: 'none',
                  boxSizing: 'border-box',
                }}
              >
                Return to Home
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
