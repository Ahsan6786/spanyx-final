import React from 'react';

export default function BlogLoading() {
  return (
    <main
      id="main-content"
      style={{
        minHeight: '85vh',
        background: '#ffffff',
        padding: '120px 24px 64px',
        maxWidth: 1120,
        margin: '0 auto',
      }}
    >
      <div style={{ width: 160, height: 36, background: '#f1f5f9', borderRadius: 8, marginBottom: 14 }} />
      <div style={{ width: 320, maxWidth: '100%', height: 18, background: '#f1f5f9', borderRadius: 6, marginBottom: 42 }} />
      <div
        style={{
          height: 280,
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: 12,
          marginBottom: 24,
        }}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              height: 220,
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: 12,
            }}
          />
        ))}
      </div>
    </main>
  );
}
