'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { fetchAdminJsonWithCache, getCachedAdminJson } from '@/lib/adminSwrCache';

export default function UnifiedAnalyticsPage() {
  const [range, setRange] = useState('30d');
  const [data, setData] = useState<any>(() => getCachedAdminJson('/api/admin/dashboard?range=30d')?.data || null);
  const [isLoading, setIsLoading] = useState(() => !getCachedAdminJson('/api/admin/dashboard?range=30d'));

  const fetchAnalytics = async (selectedRange: string) => {
    const url = `/api/admin/dashboard?range=${selectedRange}`;
    const cached = getCachedAdminJson(url);
    if (cached?.success) {
      setData(cached.data);
      setIsLoading(false);
    } else {
      setIsLoading(true);
    }

    try {
      const json = await fetchAdminJsonWithCache(url);
      if (json?.success) {
        setData(json.data);
      }
    } catch (err) {
      console.error('Failed to load analytics:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics(range);
  }, [range]);

  const overview = data?.overview || {};
  const devices = data?.devices?.devices || [];
  const browsers = data?.devices?.browsers || [];
  const operatingSystems = data?.devices?.operatingSystems || [];

  const formatDuration = (seconds: number) => {
    if (!seconds) return '0s';
    const totalSecs = Math.round(Number(seconds));
    if (totalSecs < 60) return `${totalSecs}s`;
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return s > 0 ? `${m}m ${s}s` : `${m}m`;
  };

  const kpiCards = [
    {
      label: 'Total Visitors',
      value: overview.total_visitors ?? 0,
      sub: 'All recorded visits',
    },
    {
      label: 'Unique Visitors',
      value: overview.unique_visitors ?? 0,
      sub: 'Distinct visitors',
    },
    {
      label: 'Total Page Views',
      value: overview.total_pageviews ?? 0,
      sub: 'Pages viewed',
    },
    {
      label: 'Avg. Session Duration',
      value: formatDuration(overview.avg_session_duration || 0),
      sub: 'Total session span',
    },
    {
      label: 'Total Sessions',
      value: overview.total_sessions ?? 0,
      sub: 'Active browsing visits',
    },
    {
      label: 'Bounce Rate',
      value: `${overview.bounce_rate || '0.0'}%`,
      sub: 'Single-page <10s visits',
    },
    {
      label: 'Contact Submissions',
      value: overview.contact_submissions ?? 0,
      sub: 'Enquiries received',
    },
    {
      label: 'Conversion Rate',
      value: `${overview.conversion_rate || '0.00'}%`,
      sub: 'Enquiries / sessions',
    },
  ];

  const breakdownCards = [
    {
      title: 'Devices',
      rows: devices.map((d: any) => ({ name: d.category || 'Other', count: d.count || 0 })),
    },
    {
      title: 'Browsers',
      rows: browsers.map((b: any) => ({ name: b.browser || 'Other', count: b.count || 0 })),
    },
    {
      title: 'Operating Systems',
      rows: operatingSystems.map((o: any) => ({ name: o.os || 'Other', count: o.count || 0 })),
    },
  ];

  return (
    <AdminLayout title="How Visitors Use Your Website">
      {/* Range Filter Bar */}
      <div className="admin-card spx-admin-filter-card">
        <div className="spx-admin-filter-pills">
          {[
            { id: 'today', label: 'Today' },
            { id: 'yesterday', label: 'Yesterday' },
            { id: '7d', label: 'Last 7 Days' },
            { id: '30d', label: 'Last 30 Days' },
            { id: '90d', label: 'Last 90 Days' },
          ].map((pill) => (
            <button
              key={pill.id}
              type="button"
              className={`spx-admin-filter-btn ${range === pill.id ? 'is-active' : ''}`}
              onClick={() => setRange(pill.id)}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4x2 Simple KPI Cards */}
      <div className="spx-admin-overview-kpis" aria-busy={isLoading}>
        {kpiCards.map((card) => (
          <div key={card.label} className="admin-kpi-card spx-admin-overview-kpi-card">
            <span className="spx-admin-overview-kpi-label">{card.label}</span>
            <span className="spx-admin-overview-kpi-value">{card.value}</span>
            <span className="spx-admin-overview-kpi-sub">{card.sub}</span>
          </div>
        ))}
      </div>

      {/* 3-Column Breakdown Cards: Devices, Browsers, Operating Systems */}
      <div className="spx-admin-overview-breakdowns">
        {breakdownCards.map((section) => (
          <div key={section.title} className="admin-card spx-admin-breakdown-card">
            <h3 className="spx-admin-breakdown-title">{section.title}</h3>
            {section.rows.length > 0 ? (
              <ul className="spx-admin-breakdown-list">
                {section.rows.map((row: { name: string; count: number }) => (
                  <li key={row.name} className="spx-admin-breakdown-row">
                    <span className="spx-admin-breakdown-name">{row.name}</span>
                    <span className="spx-admin-breakdown-count">{row.count}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="spx-admin-breakdown-empty">No data recorded yet.</p>
            )}
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
