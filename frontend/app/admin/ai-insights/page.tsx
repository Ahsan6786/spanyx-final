'use client';

import React, { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';

export default function AdminAiInsightsPage() {
  const [insights, setInsights] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateInsights = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/admin/ai/insights?force=true', {
        method: 'POST',
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          setInsights(json.data);
        }
      }
    } catch (err) {
      console.error('Failed to generate AI insights:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const categories = [
    {
      key: 'performance',
      label: 'Performance',
      subtitle: 'Which pages are performing best?',
      color: '#0066FF',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      data: insights?.performance,
    },
    {
      key: 'leads',
      label: 'Leads',
      subtitle: 'Which services generate the most inquiries?',
      color: '#10b981',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      data: insights?.leads,
    },
    {
      key: 'opportunities',
      label: 'Opportunities',
      subtitle: 'Which pages could generate more leads?',
      color: '#f59e0b',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
      ),
      data: insights?.opportunities,
    },
    {
      key: 'recommendations',
      label: 'Recommendations',
      subtitle: 'What concrete step should SPANYX improve next?',
      color: '#8b5cf6',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      data: insights?.recommendations,
    },
  ];

  return (
    <AdminLayout title="AI Insights">
      {/* Top Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={handleGenerateInsights}
            disabled={isGenerating}
            style={{
              background: 'var(--admin-text)',
              color: 'var(--admin-card-bg)',
              border: 'none',
              borderRadius: 9999,
              padding: '8px 18px',
              fontSize: 12.5,
              fontWeight: 600,
              cursor: isGenerating ? 'wait' : 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span>
              {isGenerating
                ? 'Generating...'
                : insights
                  ? 'Regenerate Insights'
                  : 'Generate AI Insights'}
            </span>
          </button>
        </div>
      </div>

      {!insights ? (
        <div
          className="admin-card"
          style={{
            padding: '44px 24px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0, maxWidth: 460 }}>
            Click below to generate strategic AI insights on traffic, leads, and conversion opportunities.
          </p>
          <button
            type="button"
            onClick={handleGenerateInsights}
            disabled={isGenerating}
            style={{
              background: '#007ec6',
              color: '#ffffff',
              border: 'none',
              borderRadius: 10,
              padding: '10px 20px',
              fontSize: 13.5,
              fontWeight: 600,
              cursor: isGenerating ? 'wait' : 'pointer',
            }}
          >
            {isGenerating ? 'Generating Insights...' : 'Generate AI Insights'}
          </button>
        </div>
      ) : (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 18,
          marginBottom: 24,
        }}
      >
        {categories.map((cat) => {
          const item = cat.data;
          return (
            <div
              key={cat.key}
              className="admin-card"
              style={{
                padding: '20px 22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                {/* Category Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
                  <div>
                    <h3 style={{ fontSize: 13.5, fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
                      {cat.label}
                    </h3>
                  </div>
                </div>

                {/* Insight Title */}
                <h4 style={{ fontSize: 15.5, fontWeight: 700, lineHeight: 1.35, color: 'var(--text-primary)', margin: '0 0 8px' }}>
                  {item?.title || 'No insight available'}
                </h4>

                {/* Description */}
                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: '0 0 12px', lineHeight: 1.55 }}>
                  {item?.description || ''}
                </p>

                {/* Supporting Metric Pill */}
                {item?.metric && (
                  <div style={{ marginBottom: 4 }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '4px 10px',
                        background: 'var(--surface-subtle)',
                        borderRadius: 9999,
                        border: '1px solid var(--border-color)',
                        fontSize: 12,
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                      }}
                    >
                      Signal: {item.metric}
                    </span>
                  </div>
                )}
              </div>

              {/* Recommended Action */}
              {item?.action && (
                <div
                  style={{
                    padding: '11px 14px',
                    background: 'var(--surface-subtle)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 10,
                    fontSize: 12.5,
                    lineHeight: 1.5,
                    color: 'var(--text-primary)',
                  }}
                >
                  <strong style={{ marginRight: 6 }}>Action:</strong>
                  {item.action}
                </div>
              )}
            </div>
          );
        })}
      </div>
      )}
    </AdminLayout>
  );
}

