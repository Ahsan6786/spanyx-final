'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import AdminLayout from '@/components/admin/AdminLayout';

interface EmailLogItem {
  id: string;
  campaign_id: string | null;
  campaign_name: string | null;
  recipient_name: string | null;
  recipient_email: string;
  subject: string;
  sender_name: string;
  sender_email: string;
  email_category: string;
  status: string;
  resend_email_id: string | null;
  error_message: string | null;
  sent_at: string;
}

interface DeliveryEventItem {
  id: string;
  event_type: string;
  occurred_at: string;
  payload_json: string;
}

export default function AdminEmailLogsPage() {
  const [logs, setLogs] = useState<EmailLogItem[]>([]);
  const [summary, setSummary] = useState<any>({});
  const [campaigns, setCampaigns] = useState<Array<{ id: string; name: string }>>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [campaignFilter, setCampaignFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [selectedLog, setSelectedLog] = useState<EmailLogItem | null>(null);
  const [selectedEvents, setSelectedEvents] = useState<DeliveryEventItem[]>([]);

  const loadLogs = async () => {
    setIsLoading(true);
    try {
      const qs = new URLSearchParams();
      if (search.trim()) qs.set('search', search.trim());
      if (statusFilter !== 'all') qs.set('status', statusFilter);
      if (categoryFilter !== 'all') qs.set('category', categoryFilter);
      if (campaignFilter !== 'all') qs.set('campaignId', campaignFilter);
      if (dateFrom) qs.set('dateFrom', dateFrom);
      if (dateTo) qs.set('dateTo', dateTo);

      const res = await fetch(`/api/admin/communication/logs?${qs.toString()}`);
      const data = await res.json();
      if (data.success) {
        setLogs(data.logs || []);
        setSummary(data.summary || {});
        setCampaigns(data.campaigns || []);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, [search, statusFilter, categoryFilter, campaignFilter, dateFrom, dateTo]);

  const openDetails = async (item: EmailLogItem) => {
    setSelectedLog(item);
    setSelectedEvents([]);
    const res = await fetch(`/api/admin/communication/logs?id=${item.id}`);
    const data = await res.json();
    if (data.success) {
      setSelectedEvents(data.events || []);
    }
  };

  return (
    <AdminLayout
      title="Email Logs"
      actions={
        <Link href="/admin/communication" className="comm-btn-primary" style={{ textDecoration: 'none' }}>
          Send Emails
        </Link>
      }
    >
      <div className="comm-page">
        {/* Delivery KPI Cards */}
        <div className="comm-kpi-grid">
          <div className="comm-kpi-card">
            <div className="comm-kpi-label">Total Emails</div>
            <div className="comm-kpi-value">{summary.total || 0}</div>
          </div>
          <div className="comm-kpi-card">
            <div className="comm-kpi-label">Sent</div>
            <div className="comm-kpi-value">{summary.sent || 0}</div>
          </div>
          <div className="comm-kpi-card">
            <div className="comm-kpi-label">Delivered</div>
            <div className="comm-kpi-value" style={{ color: '#16a34a' }}>{summary.delivered || 0}</div>
          </div>
          <div className="comm-kpi-card">
            <div className="comm-kpi-label">Opened / Clicked</div>
            <div className="comm-kpi-value" style={{ color: '#1d5cff' }}>
              {(summary.opened || 0) + (summary.clicked || 0)}
            </div>
          </div>
          <div className="comm-kpi-card">
            <div className="comm-kpi-label">Bounced / Failed</div>
            <div className="comm-kpi-value" style={{ color: '#dc2626' }}>
              {(summary.bounced || 0) + (summary.failed || 0)}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="comm-card comm-logs-filters">
          <input
            className="comm-input comm-logs-search"
            placeholder="Search recipient, email, subject, Resend ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="comm-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Statuses</option>
            <option value="queued">Queued</option>
            <option value="sent">Sent</option>
            <option value="delivered">Delivered</option>
            <option value="opened">Opened</option>
            <option value="clicked">Clicked</option>
            <option value="bounced">Bounced</option>
            <option value="failed">Failed</option>
            <option value="complained">Complained</option>
          </select>
          <select className="comm-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="all">All Categories</option>
            <option value="transactional">Transactional</option>
            <option value="marketing">Marketing</option>
            <option value="newsletter">Newsletter</option>
          </select>
          <select className="comm-select" value={campaignFilter} onChange={(e) => setCampaignFilter(e.target.value)}>
            <option value="all">All Campaigns</option>
            {campaigns.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <input type="date" className="comm-input" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
          <input type="date" className="comm-input" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
        </div>

        {/* Logs Table */}
        <div className="comm-card">
          <div className="comm-table-wrap">
            <table className="comm-table">
              <thead>
                <tr>
                  <th>Recipient</th>
                  <th>Subject &amp; Campaign</th>
                  <th>Sender</th>
                  <th>Category</th>
                  <th>Sent At</th>
                  <th>Status</th>
                  <th>Resend ID</th>
                </tr>
              </thead>
              <tbody>
                {isLoading && (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: 24 }}>Loading email logs...</td>
                  </tr>
                )}
                {!isLoading && logs.length === 0 && (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: 24 }}>No email logs match the current filters.</td>
                  </tr>
                )}
                {!isLoading &&
                  logs.map((log) => (
                    <tr key={log.id} onClick={() => openDetails(log)} style={{ cursor: 'pointer' }}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{log.recipient_name || '—'}</div>
                        <div style={{ fontSize: 12, color: '#64748b' }}>{log.recipient_email}</div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 500 }}>{log.subject}</div>
                        <div style={{ fontSize: 12, color: '#64748b' }}>{log.campaign_name || 'Direct / Transactional'}</div>
                      </td>
                      <td style={{ fontSize: 12.5 }}>{log.sender_email}</td>
                      <td style={{ textTransform: 'capitalize' }}>{log.email_category}</td>
                      <td style={{ fontSize: 12.5, whiteSpace: 'nowrap' }}>
                        {new Date(log.sent_at).toLocaleString()}
                      </td>
                      <td>
                        <span className={`comm-badge is-${log.status}`}>{log.status}</span>
                      </td>
                      <td style={{ fontFamily: 'monospace', fontSize: 12 }}>
                        {log.resend_email_id ? log.resend_email_id.slice(0, 14) : '—'}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail Modal */}
        {selectedLog && (
          <div className="comm-modal-backdrop" role="dialog" aria-modal="true">
            <div className="comm-modal" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="comm-header-row">
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Email Delivery Details</h2>
                <button type="button" className="comm-btn-secondary" onClick={() => setSelectedLog(null)}>Close</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 13.5 }}>
                <div><strong>Recipient:</strong> {selectedLog.recipient_name} ({selectedLog.recipient_email})</div>
                <div><strong>Status:</strong> <span className={`comm-badge is-${selectedLog.status}`}>{selectedLog.status}</span></div>
                <div><strong>Subject:</strong> {selectedLog.subject}</div>
                <div><strong>Campaign:</strong> {selectedLog.campaign_name || 'Transactional'}</div>
                <div><strong>Sender:</strong> {selectedLog.sender_name} &lt;{selectedLog.sender_email}&gt;</div>
                <div><strong>Resend ID:</strong> {selectedLog.resend_email_id || '—'}</div>
              </div>
              {selectedLog.error_message && (
                <div style={{ padding: 12, borderRadius: 8, background: '#fee2e2', color: '#991b1b', fontSize: 13 }}>
                  <strong>Delivery Error:</strong> {selectedLog.error_message}
                </div>
              )}
              <div>
                <h3 style={{ margin: '6px 0 8px', fontSize: 14, fontWeight: 700 }}>Webhook Delivery Events</h3>
                {selectedEvents.length === 0 ? (
                  <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>No Resend webhook events recorded for this email yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {selectedEvents.map((ev) => (
                      <div key={ev.id} style={{ padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 13 }}>
                        <strong>{ev.event_type}</strong> — {new Date(ev.occurred_at).toLocaleString()}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
