import React from 'react';

export default function AdminLoading() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: '#f8fafc',
        color: '#060e24',
        padding: 24,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            width: 34,
            height: 34,
            border: '3px solid rgba(29, 92, 255, 0.18)',
            borderTopColor: '#1d5cff',
            borderRadius: '50%',
            margin: '0 auto 12px',
          }}
        />
        <p style={{ margin: 0, fontSize: 13.5, fontWeight: 600, color: '#64748b' }}>
          Loading SPANYX Admin...
        </p>
      </div>
    </div>
  );
}
