'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import Link from 'next/link';
import { fetchAdminJsonWithCache, getCachedAdminJson } from '@/lib/adminSwrCache';

export default function AdminDashboardPage() {
  const [range, setRange] = useState('30d');
  const [data, setData] = useState<any>(() => getCachedAdminJson('/api/admin/dashboard?range=30d')?.data || null);
  const [aiSummary, setAiSummary] = useState<any>(() => getCachedAdminJson('/api/admin/ai/summary')?.data || null);
  const [isLoading, setIsLoading] = useState(() => !getCachedAdminJson('/api/admin/dashboard?range=30d'));
  const [isAiLoading, setIsAiLoading] = useState(false);

  const fetchDashboardData = async (selectedRange: string) => {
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
      console.error('Failed to load dashboard data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAiSummary = async (force = false) => {
    const url = `/api/admin/ai/summary${force ? '?force=true' : ''}`;
    if (!force) {
      const cached = getCachedAdminJson(url);
      if (cached?.success) {
        setAiSummary(cached.data);
        return;
      }
    }
    setIsAiLoading(true);
    try {
      const json = await fetchAdminJsonWithCache(url, {
        force,
        init: { method: force ? 'POST' : 'GET' },
      });
      if (json?.success) {
        setAiSummary(json.data);
      }
    } catch (err) {
      console.error('Failed to fetch AI summary:', err);
    } finally {
      setIsAiLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData(range);
  }, [range]);

  useEffect(() => {
    fetchAiSummary(false);
  }, []);

  const cleanAiText = (text: string) =>
    text
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .trim();

  const overview = data?.overview || {};
  const popularPages = (data?.popularPages || []).slice(0, 5);
  const sources = (data?.sources || []).slice(0, 5);
  const recentLeads = (data?.recentLeads || []).slice(0, 4);
  const leadStatusDistribution: Array<{ status: string; count: number }> =
    data?.leadStatusDistribution || [
      { status: 'New', count: 0 },
      { status: 'Contacted', count: 0 },
      { status: 'Qualified', count: 0 },
      { status: 'Converted', count: 0 },
      { status: 'Closed', count: 0 },
      { status: 'Spam', count: 0 },
    ];
  const leadsOverTime: Array<{ date: string; count: number }> = data?.leadsOverTime || [];
  const monthlySubmissions: Array<{ month: string; count: number }> = data?.monthlySubmissions || [];
  const recentBlogs: Array<{ id: string; title: string; category: string; status: string }> =
    data?.recentBlogs || [];

  const statusColors: Record<string, string> = {
    New: '#007ec6',
    Contacted: '#f59e0b',
    Qualified: '#6366f1',
    Converted: '#10b981',
    Closed: '#64748b',
    Spam: '#e11d48',
  };

  const totalLeadsCount = leadStatusDistribution.reduce((acc, s) => acc + (s.count || 0), 0);

  const formatDuration = (seconds: number) => {
    if (!seconds) return '0s';
    const totalSecs = Math.round(Number(seconds));
    if (totalSecs < 60) return `${totalSecs}s`;
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return s > 0 ? `${m}m ${s}s` : `${m}m`;
  };

  return (
    <AdminLayout title="Overview">
      {/* Top Controls: Filter Pills */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: 'var(--text-primary, #0f172a)' }}>
            Business Performance
          </h2>
          <p style={{ fontSize: 13, color: 'var(--text-muted, #64748b)', margin: '2px 0 0' }}>
            First-party audience telemetry, inbound leads, and AI synthesis
          </p>
        </div>

        <div className="admin-filter-pills" style={{ display: 'inline-flex', gap: 4 }}>
          {[
            { id: 'today', label: 'Today', shortLabel: 'Today' },
            { id: '7d', label: 'Last 7 Days', shortLabel: '7D' },
            { id: '30d', label: 'Last 30 Days', shortLabel: '30D' },
            { id: '90d', label: 'Last 90 Days', shortLabel: '90D' },
          ].map((pill) => (
            <button
              key={pill.id}
              type="button"
              className={`admin-filter-pill ${range === pill.id ? 'is-active' : ''}`}
              onClick={() => setRange(pill.id)}
            >
              <span className="admin-mobile-hide">{pill.label}</span>
              <span className="admin-mobile-only">{pill.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 6 Essential Compact KPI Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: 14,
          marginBottom: 22,
        }}
      >
        {/* 1. Visitors */}
        <div className="admin-kpi-card" style={{ padding: '16px 18px' }}>
          <span className="admin-kpi-label" style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Visitors
          </span>
          <span className="admin-kpi-value" style={{ fontSize: 26, fontWeight: 700, margin: '6px 0 2px' }}>
            {overview.unique_visitors || overview.total_visitors || 0}
          </span>
          <span className="admin-kpi-subtext" style={{ fontSize: 12, color: 'var(--text-muted, #64748b)' }}>
            Unique audience
          </span>
        </div>

        {/* 2. Sessions */}
        <div className="admin-kpi-card" style={{ padding: '16px 18px' }}>
          <span className="admin-kpi-label" style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Sessions
          </span>
          <span className="admin-kpi-value" style={{ fontSize: 26, fontWeight: 700, margin: '6px 0 2px' }}>
            {overview.total_sessions || 0}
          </span>
          <span className="admin-kpi-subtext" style={{ fontSize: 12, color: 'var(--text-muted, #64748b)' }}>
            Total browsing visits
          </span>
        </div>

        {/* 3. Page Views */}
        <div className="admin-kpi-card" style={{ padding: '16px 18px' }}>
          <span className="admin-kpi-label" style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Page Views
          </span>
          <span className="admin-kpi-value" style={{ fontSize: 26, fontWeight: 700, margin: '6px 0 2px' }}>
            {overview.total_pageviews || 0}
          </span>
          <span className="admin-kpi-subtext" style={{ fontSize: 12, color: 'var(--text-muted, #64748b)' }}>
            Total page impressions
          </span>
        </div>

        {/* 4. Leads */}
        <div className="admin-kpi-card" style={{ padding: '16px 18px' }}>
          <span className="admin-kpi-label" style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Leads
          </span>
          <span className="admin-kpi-value" style={{ fontSize: 26, fontWeight: 700, margin: '6px 0 2px', color: '#007ec6' }}>
            {overview.contact_submissions || 0}
          </span>
          <span className="admin-kpi-subtext" style={{ fontSize: 12, color: 'var(--text-muted, #64748b)' }}>
            Inbound inquiries
          </span>
        </div>

        {/* 5. Conversion Rate */}
        <div className="admin-kpi-card" style={{ padding: '16px 18px' }}>
          <span className="admin-kpi-label" style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Conversion Rate
          </span>
          <span className="admin-kpi-value" style={{ fontSize: 26, fontWeight: 700, margin: '6px 0 2px', color: '#10b981' }}>
            {overview.conversion_rate || '0.00'}%
          </span>
          <span className="admin-kpi-subtext" style={{ fontSize: 12, color: 'var(--text-muted, #64748b)' }}>
            Session-to-inquiry
          </span>
        </div>

        {/* 6. Avg Engagement Time */}
        <div className="admin-kpi-card" style={{ padding: '16px 18px' }}>
          <span className="admin-kpi-label" style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Avg Engagement Time
          </span>
          <span className="admin-kpi-value" style={{ fontSize: 26, fontWeight: 700, margin: '6px 0 2px' }}>
            {formatDuration(overview.avg_session_duration || 0)}
          </span>
          <span className="admin-kpi-subtext" style={{ fontSize: 12, color: 'var(--text-muted, #64748b)' }}>
            Average dwell time
          </span>
        </div>
      </div>

      {/* AI Business Summary Card (Clean Solid Editorial Surface — Zero Glassmorphism) */}
      <div
        className="admin-card"
        style={{
          padding: '20px 22px',
          marginBottom: 22,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: 'var(--text-muted)',
            }}
          >
            AI Summary
          </span>

          <button
            type="button"
            onClick={() => fetchAiSummary(true)}
            disabled={isAiLoading}
            style={{
              background: 'var(--admin-text)',
              color: 'var(--admin-card-bg)',
              border: 'none',
              borderRadius: 9999,
              padding: '6px 14px',
              fontSize: 12,
              fontWeight: 600,
              cursor: isAiLoading ? 'wait' : 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              whiteSpace: 'nowrap',
            }}
          >
            <span className="admin-mobile-hide">
              {isAiLoading ? 'Analyzing...' : 'Refresh Insights'}
            </span>
            <span className="admin-mobile-only">
              {isAiLoading ? 'Updating...' : 'Refresh'}
            </span>
          </button>
        </div>

        <p
          style={{
            fontSize: 15,
            fontWeight: 700,
            lineHeight: 1.4,
            color: 'var(--text-primary)',
            margin: '0 0 12px',
          }}
        >
          {cleanAiText(
            aiSummary?.headline ||
              'Analyzing platform audience trajectory and conversion telemetry...'
          )}
        </p>

        {aiSummary?.insights && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              marginBottom: aiSummary?.recommended_action ? 12 : 0,
            }}
          >
            {aiSummary.insights.slice(0, 3).map((pt: string, idx: number) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 8,
                  fontSize: 13,
                  lineHeight: 1.45,
                  color: 'var(--text-secondary)',
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: 'var(--text-muted)',
                    flexShrink: 0,
                  }}
                >
                  0{idx + 1}
                </span>
                <span>{cleanAiText(pt)}</span>
              </div>
            ))}
          </div>
        )}

        {/* Dense Signal Strip */}
        {(popularPages[0] || sources[0]) && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: aiSummary?.recommended_action ? 12 : 0,
            }}
          >
            {popularPages[0] && (
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: 9999,
                  background: 'var(--surface-subtle)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                }}
              >
                Top Page: {popularPages[0].page_path} ({popularPages[0].views})
              </span>
            )}
            {sources[0] && (
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: 9999,
                  background: 'var(--surface-subtle)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                }}
              >
                Top Source: {sources[0].source} ({sources[0].count})
              </span>
            )}
          </div>
        )}

        {aiSummary?.recommended_action && (
          <div
            style={{
              padding: '10px 13px',
              background: 'var(--surface-subtle)',
              border: '1px solid var(--border-color)',
              borderRadius: 10,
              fontSize: 12.5,
              lineHeight: 1.45,
              fontWeight: 500,
              color: 'var(--text-primary)',
            }}
          >
            <strong style={{ marginRight: 6 }}>Action:</strong>
            {cleanAiText(aiSummary.recommended_action)}
          </div>
        )}
      </div>

      {/* 3-Column Intelisync-Style Charts Row */}
      <div className="spx-dash-charts-3">
        {/* 1. Lead Status Distribution Donut */}
        <div className="admin-card spx-dash-chart-card">
          <div className="spx-dash-card-head">
            <h3 className="spx-dash-card-title">Lead Status Distribution</h3>
            <span className="spx-dash-card-meta">{totalLeadsCount} total</span>
          </div>

          <div className="spx-dash-donut-wrap">
            {(() => {
              const r = 42;
              const circ = 2 * Math.PI * r;
              let offsetAcc = 0;
              const segments =
                totalLeadsCount > 0
                  ? leadStatusDistribution
                      .filter((s) => s.count > 0)
                      .map((s) => {
                        const len = (s.count / totalLeadsCount) * circ;
                        const seg = {
                          status: s.status,
                          color: statusColors[s.status] || '#007ec6',
                          len,
                          offset: -offsetAcc,
                        };
                        offsetAcc += len;
                        return seg;
                      })
                  : [];

              return (
                <svg width="118" height="118" viewBox="0 0 118 118" style={{ flexShrink: 0 }}>
                  <circle
                    cx="59"
                    cy="59"
                    r={r}
                    fill="none"
                    stroke="rgba(148, 163, 184, 0.2)"
                    strokeWidth="16"
                  />
                  <g transform="rotate(-90 59 59)">
                    {segments.map((seg) => (
                      <circle
                        key={seg.status}
                        cx="59"
                        cy="59"
                        r={r}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth="16"
                        strokeDasharray={`${seg.len} ${circ - seg.len}`}
                        strokeDashoffset={seg.offset}
                      />
                    ))}
                  </g>
                  <text
                    x="59"
                    y="57"
                    textAnchor="middle"
                    style={{ fontSize: 18, fontWeight: 700, fill: 'var(--text-primary, #0f172a)' }}
                  >
                    {totalLeadsCount}
                  </text>
                  <text
                    x="59"
                    y="72"
                    textAnchor="middle"
                    style={{ fontSize: 10.5, fill: 'var(--text-muted, #64748b)' }}
                  >
                    Total
                  </text>
                </svg>
              );
            })()}

            <div className="spx-dash-donut-legend">
              {leadStatusDistribution.map((s) => {
                const pct =
                  totalLeadsCount > 0 ? Math.round((s.count / totalLeadsCount) * 100) : 0;
                return (
                  <div key={s.status} className="spx-dash-legend-row">
                    <span className="spx-dash-legend-left">
                      <span
                        className="spx-dash-legend-dot"
                        style={{ background: statusColors[s.status] || '#007ec6' }}
                      />
                      <span>{s.status}</span>
                    </span>
                    <span className="spx-dash-legend-nums">
                      <span className="spx-dash-legend-count">{s.count}</span>
                      <span className="spx-dash-legend-pct">{pct}%</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. Leads Over Time Smooth Area Chart */}
        <div className="admin-card spx-dash-chart-card">
          <div className="spx-dash-card-head">
            <h3 className="spx-dash-card-title">Leads Over Time</h3>
            <span className="spx-dash-card-meta">Last 30 days</span>
          </div>

          {(() => {
            const pts =
              leadsOverTime.length > 0
                ? leadsOverTime
                : [
                    { date: new Date(Date.now() - 14 * 86400000).toISOString().slice(0, 10), count: 0 },
                    { date: new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10), count: 0 },
                    { date: new Date().toISOString().slice(0, 10), count: 0 },
                  ];
            const W = 320;
            const H = 155;
            const padL = 26;
            const padR = 14;
            const padT = 16;
            const padB = 26;
            const maxVal = Math.max(4, ...pts.map((p) => p.count));
            const innerW = W - padL - padR;
            const innerH = H - padT - padB;

            const coords = pts.map((p, idx) => {
              const x =
                pts.length === 1 ? padL + innerW / 2 : padL + (idx / (pts.length - 1)) * innerW;
              const y = padT + innerH - (p.count / maxVal) * innerH;
              return { x, y, date: p.date.slice(5), count: p.count };
            });

            let linePath = '';
            if (coords.length === 1) {
              linePath = `M ${coords[0].x} ${coords[0].y}`;
            } else {
              linePath = coords.reduce((acc, pt, idx, arr) => {
                if (idx === 0) return `M ${pt.x} ${pt.y}`;
                const prev = arr[idx - 1];
                const cx = (prev.x + pt.x) / 2;
                return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
              }, '');
            }

            const areaPath =
              coords.length > 1
                ? `${linePath} L ${coords[coords.length - 1].x} ${padT + innerH} L ${coords[0].x} ${padT + innerH} Z`
                : '';

            const midVal = Math.round(maxVal / 2);

            return (
              <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 165, overflow: 'visible' }}>
                <defs>
                  <linearGradient id="spxLeadsAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#007ec6" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#007ec6" stopOpacity="0.01" />
                  </linearGradient>
                </defs>
                {[
                  { val: maxVal, y: padT, dashed: true },
                  { val: midVal, y: padT + innerH / 2, dashed: true },
                  { val: 0, y: padT + innerH, dashed: false },
                ].map((tick) => (
                  <g key={tick.val}>
                    <line
                      x1={padL}
                      y1={tick.y}
                      x2={W - padR}
                      y2={tick.y}
                      stroke="rgba(148, 163, 184, 0.35)"
                      strokeDasharray={tick.dashed ? '3 3' : undefined}
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={tick.y + 3}
                      textAnchor="end"
                      style={{ fontSize: 10, fill: '#64748b' }}
                    >
                      {tick.val}
                    </text>
                  </g>
                ))}
                {areaPath && <path d={areaPath} fill="url(#spxLeadsAreaGrad)" />}
                <path d={linePath} fill="none" stroke="#007ec6" strokeWidth="2.4" strokeLinecap="round" />
                {coords.map((pt, i) => (
                  <g key={i}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="4"
                      fill="#ffffff"
                      stroke="#007ec6"
                      strokeWidth="2.2"
                    >
                      <title>{`${pt.date}: ${pt.count} leads`}</title>
                    </circle>
                    {(coords.length <= 7 || i === 0 || i === coords.length - 1 || i % Math.ceil(coords.length / 5) === 0) && (
                      <text
                        x={pt.x}
                        y={H - 6}
                        textAnchor="middle"
                        style={{ fontSize: 10, fill: '#64748b' }}
                      >
                        {pt.date}
                      </text>
                    )}
                  </g>
                ))}
              </svg>
            );
          })()}
        </div>

        {/* 3. Monthly Submissions Bar Chart */}
        <div className="admin-card spx-dash-chart-card">
          <div className="spx-dash-card-head">
            <h3 className="spx-dash-card-title">Monthly Submissions</h3>
            <span className="spx-dash-card-meta">Last 6 months</span>
          </div>

          {(() => {
            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const bars =
              monthlySubmissions.length > 0
                ? monthlySubmissions
                : [{ month: new Date().toISOString().slice(0, 7), count: totalLeadsCount }];
            const W = 320;
            const H = 155;
            const padL = 26;
            const padR = 14;
            const padT = 20;
            const padB = 26;
            const maxVal = Math.max(5, ...bars.map((b) => b.count));
            const innerW = W - padL - padR;
            const innerH = H - padT - padB;
            const midVal = Math.round(maxVal / 2);

            return (
              <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 165, overflow: 'visible' }}>
                {[
                  { val: maxVal, y: padT, dashed: true },
                  { val: midVal, y: padT + innerH / 2, dashed: true },
                  { val: 0, y: padT + innerH, dashed: false },
                ].map((tick) => (
                  <g key={tick.val}>
                    <line
                      x1={padL}
                      y1={tick.y}
                      x2={W - padR}
                      y2={tick.y}
                      stroke="rgba(148, 163, 184, 0.35)"
                      strokeDasharray={tick.dashed ? '3 3' : undefined}
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={tick.y + 3}
                      textAnchor="end"
                      style={{ fontSize: 10, fill: '#64748b' }}
                    >
                      {tick.val}
                    </text>
                  </g>
                ))}
                {bars.map((b, idx) => {
                  const slotW = innerW / bars.length;
                  const barW = Math.min(34, Math.max(18, slotW * 0.48));
                  const cx = padL + idx * slotW + slotW / 2;
                  const barH = Math.max(4, (b.count / maxVal) * innerH);
                  const y = padT + innerH - barH;
                  const mIdx = parseInt(b.month.split('-')[1] || '1', 10) - 1;
                  const label = monthNames[mIdx] || b.month;
                  return (
                    <g key={b.month}>
                      <rect
                        x={cx - barW / 2}
                        y={y}
                        width={barW}
                        height={barH}
                        rx="5"
                        fill="#007ec6"
                      />
                      <text
                        x={cx}
                        y={y - 6}
                        textAnchor="middle"
                        style={{ fontSize: 10.5, fontWeight: 700, fill: 'var(--text-primary, #0f172a)' }}
                      >
                        {b.count}
                      </text>
                      <text
                        x={cx}
                        y={H - 6}
                        textAnchor="middle"
                        style={{ fontSize: 10.5, fill: '#64748b' }}
                      >
                        {label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            );
          })()}
        </div>
      </div>

      {/* 2-Column Bottom Row: Latest Contact Submissions & Recently Updated Blogs */}
      <div className="spx-dash-bottom-2">
        <div className="admin-card spx-dash-list-card">
          <div className="spx-dash-card-head">
            <h3 className="spx-dash-card-title">Latest Contact Submissions</h3>
            <Link href="/admin/leads" className="spx-dash-card-link">
              View all
            </Link>
          </div>
          <div className="spx-dash-list">
            {recentLeads.length > 0 ? (
              recentLeads.map((ld: any) => (
                <div key={ld.id} className="spx-dash-list-row">
                  <div className="spx-dash-list-main">
                    <div className="spx-dash-list-title">{ld.name}</div>
                    <div className="spx-dash-list-sub">{ld.email}</div>
                  </div>
                  <div className="spx-dash-list-right">
                    <span className="spx-dash-pill-blue">{ld.status || 'New'}</span>
                    <span className="spx-dash-date">
                      {ld.created_at ? new Date(ld.created_at).toLocaleDateString() : '—'}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="spx-admin-breakdown-empty">No contact submissions yet.</p>
            )}
          </div>
        </div>

        <div className="admin-card spx-dash-list-card">
          <div className="spx-dash-card-head">
            <h3 className="spx-dash-card-title">Recently Updated Blogs</h3>
            <Link href="/admin/blogs" className="spx-dash-card-link">
              Manage blogs
            </Link>
          </div>
          <div className="spx-dash-list">
            {recentBlogs.length > 0 ? (
              recentBlogs.map((b) => (
                <div key={b.id} className="spx-dash-list-row">
                  <div className="spx-dash-list-main">
                    <div className="spx-dash-list-title">{b.title}</div>
                    <div className="spx-dash-list-sub">{b.category || 'Engineering'}</div>
                  </div>
                  <div className="spx-dash-list-right">
                    <span
                      className={
                        b.status === 'published' ? 'spx-dash-pill-green' : 'spx-dash-pill-muted'
                      }
                    >
                      {b.status || 'published'}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="spx-admin-breakdown-empty">No blogs updated yet.</p>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
