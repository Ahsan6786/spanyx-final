'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import * as XLSX from 'xlsx';
import AdminLayout from '@/components/admin/AdminLayout';
import { fetchAdminJsonWithCache, getCachedAdminJson } from '@/lib/adminSwrCache';

interface ContactItem {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  company: string | null;
  inquiry_subject: string | null;
  inquiry_message: string | null;
  source: string;
  service_interest: string | null;
  marketing_consent: number;
  is_suppressed: number;
  suppression_reason: string | null;
  inquiry_count: number;
  last_inquiry_at: string;
}

interface TemplateItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  subject: string;
  preview_text: string | null;
  html_content: string;
  text_content: string | null;
  is_system: number;
}

interface SenderOption {
  name: string;
  email: string;
  label: string;
  isDefault: boolean;
}

interface CampaignItem {
  id: string;
  name: string;
  subject: string;
  preview_text: string | null;
  sender_name: string;
  sender_email: string;
  template_id: string | null;
  html_content: string;
  text_content: string | null;
  email_category: 'marketing' | 'newsletter' | 'transactional';
  selection_mode: string;
  total_recipients: number;
  sent_count: number;
  failed_count: number;
  status: string;
  created_at: string;
}

const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export default function AdminCommunicationPage() {
  const [activeTab, setActiveTab] = useState<'composer' | 'templates' | 'contacts' | 'campaigns'>('composer');

  // Data
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [contactSummary, setContactSummary] = useState({ total: 0, eligible: 0, suppressed: 0 });
  const [filterOptions, setFilterOptions] = useState<{ sources: string[]; services: string[] }>({
    sources: [],
    services: [],
  });
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignItem[]>([]);
  const [senders, setSenders] = useState<SenderOption[]>([]);
  const [domainVerifiedHint, setDomainVerifiedHint] = useState(false);

  // Filters for contacts / recipient selection
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Composer state
  const [campaignId, setCampaignId] = useState<string | null>(null);
  const [campaignName, setCampaignName] = useState('SPANYX Outreach Campaign');
  const [emailCategory, setEmailCategory] = useState<'marketing' | 'newsletter' | 'transactional'>('marketing');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderName, setSenderName] = useState('SPANYX');
  const [subject, setSubject] = useState('');
  const [previewText, setPreviewText] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState('');
  const [htmlContent, setHtmlContent] = useState('');
  const [textContent, setTextContent] = useState('');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('mobile');
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>('light');
  const [isDraggingExcel, setIsDraggingExcel] = useState(false);

  // Recipient selection state
  const [selectionMode, setSelectionMode] = useState<'all' | 'individual' | 'custom' | 'filtered'>('custom');
  const [selectedContactIds, setSelectedContactIds] = useState<string[]>([]);
  const [customEmailInput, setCustomEmailInput] = useState('');
  const [customEmails, setCustomEmails] = useState<string[]>([]);
  const [customEmailError, setCustomEmailError] = useState('');
  const [bulkUploadNotice, setBulkUploadNotice] = useState('');

  // Template modal / editor
  const [templateCategoryFilter, setTemplateCategoryFilter] = useState('All');
  const [editingTemplate, setEditingTemplate] = useState<TemplateItem | null>(null);
  const [previewTemplate, setPreviewTemplate] = useState<TemplateItem | null>(null);

  // Confirmation & Progress
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusNotice, setStatusNotice] = useState('');
  const [activeSendingCampaign, setActiveSendingCampaign] = useState<CampaignItem | null>(null);

  const loadContacts = async () => {
    const qs = new URLSearchParams();
    if (searchQuery.trim()) qs.set('search', searchQuery.trim());
    if (sourceFilter !== 'All') qs.set('source', sourceFilter);
    if (serviceFilter !== 'All') qs.set('service', serviceFilter);
    if (dateFrom) qs.set('dateFrom', dateFrom);
    if (dateTo) qs.set('dateTo', dateTo);

    const url = `/api/admin/communication/contacts?${qs.toString()}`;
    const cached = getCachedAdminJson(url);
    if (cached?.success) {
      setContacts(cached.contacts || []);
      setContactSummary(cached.summary || { total: 0, eligible: 0, suppressed: 0 });
      setFilterOptions(cached.filters || { sources: [], services: [] });
    }

    const data = await fetchAdminJsonWithCache(url);
    if (data?.success) {
      setContacts(data.contacts || []);
      setContactSummary(data.summary || { total: 0, eligible: 0, suppressed: 0 });
      setFilterOptions(data.filters || { sources: [], services: [] });
    }
  };

  const applyTemplatesAndCampaigns = (tplData: any, cmpData: any) => {
    if (tplData?.success) {
      const list: TemplateItem[] = tplData.templates || [];
      setTemplates(list);
      if (list.length > 0 && !htmlContent) {
        const preferred = list.find((t) => t.id === 'tpl_dubai_erp_outreach') || list[0];
        setSelectedTemplateId(preferred.id);
        setSubject(preferred.subject);
        setPreviewText(preferred.preview_text || '');
        setHtmlContent(preferred.html_content);
        setTextContent(preferred.text_content || '');
      }
    }

    if (cmpData?.success) {
      setCampaigns(cmpData.campaigns || []);
      const sc = cmpData.senderConfig;
      if (sc?.identities) {
        setSenders(sc.identities);
        setDomainVerifiedHint(Boolean(sc.domainVerifiedHint));
        if (!senderEmail) {
          const def = sc.identities.find((i: SenderOption) => i.isDefault) || sc.identities[0];
          if (def) {
            setSenderEmail(def.email);
            setSenderName(def.name);
          }
        }
      }
    }
  };

  const loadTemplatesAndCampaigns = async () => {
    const cachedTpl = getCachedAdminJson('/api/admin/communication/templates');
    const cachedCmp = getCachedAdminJson('/api/admin/communication/campaigns');
    if (cachedTpl || cachedCmp) {
      applyTemplatesAndCampaigns(cachedTpl, cachedCmp);
    }

    const [tplData, cmpData] = await Promise.all([
      fetchAdminJsonWithCache('/api/admin/communication/templates'),
      fetchAdminJsonWithCache('/api/admin/communication/campaigns'),
    ]);
    applyTemplatesAndCampaigns(tplData, cmpData);
  };

  useEffect(() => {
    loadTemplatesAndCampaigns();
  }, []);

  useEffect(() => {
    loadContacts();
  }, [searchQuery, sourceFilter, serviceFilter, dateFrom, dateTo]);

  // Poll active sending campaign progress
  useEffect(() => {
    if (!activeSendingCampaign || activeSendingCampaign.status !== 'sending') return;
    const timer = setInterval(async () => {
      const res = await fetch(`/api/admin/communication/campaigns?id=${activeSendingCampaign.id}`);
      const data = await res.json();
      if (data.success && data.campaign) {
        setActiveSendingCampaign(data.campaign);
        if (data.campaign.status !== 'sending') {
          loadTemplatesAndCampaigns();
        }
      }
    }, 1500);
    return () => clearInterval(timer);
  }, [activeSendingCampaign]);

  const applyTemplateToComposer = (tpl: TemplateItem) => {
    setSelectedTemplateId(tpl.id);
    setSubject(tpl.subject);
    setPreviewText(tpl.preview_text || '');
    setHtmlContent(tpl.html_content);
    setTextContent(tpl.text_content || '');
    setActiveTab('composer');
  };

  const reuseCampaign = (cmp: CampaignItem) => {
    setCampaignId(null);
    setCampaignName(`${cmp.name} (Copy)`);
    setSubject(cmp.subject);
    setPreviewText(cmp.preview_text || '');
    setSenderEmail(cmp.sender_email);
    setSenderName(cmp.sender_name);
    setEmailCategory(cmp.email_category);
    setHtmlContent(cmp.html_content);
    setTextContent(cmp.text_content || '');
    setActiveTab('composer');
  };

  const handleAddCustomEmails = () => {
    setCustomEmailError('');
    const parts = customEmailInput
      .split(/[\s,;]+/)
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    if (parts.length === 0) return;

    const invalid = parts.filter((p) => !EMAIL_RE.test(p));
    if (invalid.length > 0) {
      setCustomEmailError(`Invalid email address: ${invalid[0]}`);
      return;
    }

    setCustomEmails((prev) => Array.from(new Set([...prev, ...parts])));
    setCustomEmailInput('');
  };

  const processExcelFile = async (file: File) => {
    setCustomEmailError('');
    setBulkUploadNotice('');

    try {
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: 'array' });
      const firstSheetName = workbook.SheetNames[0];
      if (!firstSheetName) {
        setCustomEmailError('No sheet found in the uploaded file.');
        return;
      }

      const sheet = workbook.Sheets[firstSheetName];
      const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: '' });
      if (!rows || rows.length === 0) {
        setCustomEmailError('The uploaded file is empty.');
        return;
      }

      const headerRow = rows[0].map((cell) => String(cell ?? '').trim().toLowerCase());
      const emailColIdx = headerRow.findIndex((h) => h === 'email' || h === 'emails' || h === 'email address');
      const colIdx = emailColIdx >= 0 ? emailColIdx : 0;
      const startRow = emailColIdx >= 0 ? 1 : 0;

      const validEmails: string[] = [];
      let skipped = 0;

      for (let i = startRow; i < rows.length; i++) {
        const raw = String(rows[i]?.[colIdx] ?? '').trim().toLowerCase();
        if (!raw) continue;
        if (EMAIL_RE.test(raw)) {
          validEmails.push(raw);
        } else {
          skipped++;
        }
      }

      if (validEmails.length === 0) {
        setCustomEmailError('No valid email addresses found in the Email column.');
        return;
      }

      const uniqueIncoming = Array.from(new Set(validEmails));
      setCustomEmails((prev) => Array.from(new Set([...prev, ...uniqueIncoming])));
      setBulkUploadNotice(
        `Loaded ${uniqueIncoming.length} email${uniqueIncoming.length === 1 ? '' : 's'} from ${file.name}${
          skipped > 0 ? ` (${skipped} invalid skipped)` : ''
        }.`
      );
    } catch {
      setCustomEmailError('Could not read Excel/CSV file. Please upload a valid .xlsx, .xls, or .csv file.');
    }
  };

  const handleBulkExcelUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) await processExcelFile(file);
  };

  const eligibleFilteredContacts = useMemo(() => {
    return contacts.filter((c) => {
      if (emailCategory === 'transactional') return true;
      return c.marketing_consent === 1 && c.is_suppressed === 0;
    });
  }, [contacts, emailCategory]);

  const resolvedRecipientCount = useMemo(() => {
    if (selectionMode === 'all') {
      return emailCategory === 'transactional' ? contactSummary.total : contactSummary.eligible;
    }
    const idSet = new Set(selectedContactIds);
    return idSet.size + customEmails.length;
  }, [selectionMode, emailCategory, contactSummary, selectedContactIds, customEmails]);

  const livePreviewHtml = useMemo(() => {
    const sampleContact =
      contacts.find((c) => selectedContactIds.includes(c.id)) ||
      contacts[0] || {
        full_name: 'Aarav Sharma',
        email: customEmails[0] || 'aarav@company.in',
        company: 'Acme Technologies',
        inquiry_subject: 'SaaS Platform Architecture',
      };

    return htmlContent
      .replace(/\{\{\s*name\s*\}\}/gi, sampleContact.full_name || 'Aarav Sharma')
      .replace(/\{\{\s*email\s*\}\}/gi, sampleContact.email || 'aarav@company.in')
      .replace(/\{\{\s*company\s*\}\}/gi, sampleContact.company || 'SPANYX Partner')
      .replace(/\{\{\s*subject\s*\}\}/gi, sampleContact.inquiry_subject || subject || 'Project Inquiry')
      .replace(/\{\{\s*unsubscribe_url\s*\}\}/gi, 'https://spanyx.in/api/communication/unsubscribe');
  }, [htmlContent, contacts, selectedContactIds, customEmails, subject]);

  const submitCampaign = async (action: 'draft' | 'send') => {
    setIsSubmitting(true);
    setStatusNotice('');
    try {
      const res = await fetch('/api/admin/communication/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: campaignId,
          action,
          name: campaignName,
          subject,
          preview_text: previewText,
          sender_name: senderName,
          sender_email: senderEmail,
          template_id: selectedTemplateId || null,
          html_content: htmlContent,
          text_content: textContent,
          email_category: emailCategory,
          selection_mode: selectionMode === 'filtered' ? 'individual' : selectionMode,
          contact_ids: selectedContactIds,
          custom_emails: customEmails,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatusNotice(data.error || 'Failed to process campaign');
        return;
      }

      setShowConfirmModal(false);
      if (action === 'draft') {
        setCampaignId(data.campaign?.id || null);
        setStatusNotice('Campaign saved as draft.');
      } else {
        setActiveSendingCampaign(data.campaign);
        setStatusNotice(`Campaign dispatch started for ${data.total_recipients} recipients.`);
      }
      loadTemplatesAndCampaigns();
    } catch {
      setStatusNotice('Network error while saving/sending campaign.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContactAction = async (action: 'sync' | 'suppress' | 'unsuppress', email?: string) => {
    await fetch('/api/admin/communication/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, email }),
    });
    loadContacts();
  };

  const handleDuplicateTemplate = async (tpl: TemplateItem) => {
    await fetch('/api/admin/communication/templates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: `${tpl.name} (Copy)`,
        category: tpl.category,
        subject: tpl.subject,
        preview_text: tpl.preview_text,
        html_content: tpl.html_content,
        text_content: tpl.text_content,
      }),
    });
    loadTemplatesAndCampaigns();
  };

  const handleSaveEditedTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTemplate) return;
    await fetch('/api/admin/communication/templates', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingTemplate),
    });
    setEditingTemplate(null);
    loadTemplatesAndCampaigns();
  };

  const selectedTemplateName =
    templates.find((t) => t.id === selectedTemplateId)?.name || 'Custom HTML';

  return (
    <AdminLayout title="Communication Centre">
      <div className="comm-page">
        {/* Top KPI Summary */}
        <div className="comm-kpi-grid">
          <div className="comm-kpi-card">
            <div className="comm-kpi-label">Contacts</div>
            <div className="comm-kpi-value">{contactSummary.total}</div>
          </div>
          <div className="comm-kpi-card">
            <div className="comm-kpi-label">Eligible</div>
            <div className="comm-kpi-value" style={{ color: '#1d5cff' }}>{contactSummary.eligible}</div>
          </div>
          <div className="comm-kpi-card">
            <div className="comm-kpi-label">Suppressed</div>
            <div className="comm-kpi-value">{contactSummary.suppressed}</div>
          </div>
          <div className="comm-kpi-card">
            <div className="comm-kpi-label">Templates</div>
            <div className="comm-kpi-value">{templates.length}</div>
          </div>
        </div>

        {statusNotice && (
          <div className="comm-card" style={{ borderColor: '#1d5cff', padding: '12px 16px', fontSize: 13.5, fontWeight: 600 }}>
            {statusNotice}
          </div>
        )}

        {activeSendingCampaign && (
          <div className="comm-card" style={{ borderColor: '#1d5cff' }}>
            <div className="comm-header-row">
              <div>
                <strong>{activeSendingCampaign.name}</strong> — Status:{' '}
                <span className={`comm-badge is-${activeSendingCampaign.status}`}>{activeSendingCampaign.status}</span>
              </div>
              <div style={{ fontSize: 13.5 }}>
                Sent: <strong>{activeSendingCampaign.sent_count}</strong> / {activeSendingCampaign.total_recipients} &middot; Failed:{' '}
                <strong>{activeSendingCampaign.failed_count}</strong>
              </div>
            </div>
          </div>
        )}

        {/* Section Tabs */}
        <div className="comm-tabs comm-tabs--main">
          <button type="button" className={`comm-tab-btn ${activeTab === 'composer' ? 'is-active' : ''}`} onClick={() => setActiveTab('composer')}>
            Send Emails
          </button>
          <button type="button" className={`comm-tab-btn ${activeTab === 'templates' ? 'is-active' : ''}`} onClick={() => setActiveTab('templates')}>
            Templates ({templates.length})
          </button>
          <button type="button" className={`comm-tab-btn ${activeTab === 'contacts' ? 'is-active' : ''}`} onClick={() => setActiveTab('contacts')}>
            Contacts ({contactSummary.total})
          </button>
          <button type="button" className={`comm-tab-btn ${activeTab === 'campaigns' ? 'is-active' : ''}`} onClick={() => setActiveTab('campaigns')}>
            Campaigns ({campaigns.length})
          </button>
        </div>

        {/* TAB 1: CAMPAIGN COMPOSER — 1. RECIPIENTS & LIVE VIEWER (LEFT) + 2. TEMPLATE & CONTENT (RIGHT) */}
        {activeTab === 'composer' && (
          <div className="comm-grid-2">
            {/* Left Column: 1. Recipients + Live Email Viewer */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* 1. Recipients */}
              <div className="comm-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="comm-header-row">
                  <h2 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>1. Recipients</h2>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#1d5cff' }}>
                    {resolvedRecipientCount} Selected
                  </span>
                </div>

                <div className="comm-tabs comm-tabs--main">
                  {[
                    { id: 'custom', label: 'Excel / Manual' },
                    { id: 'individual', label: 'Contacts' },
                    { id: 'all', label: 'All Contacts' },
                    { id: 'filtered', label: 'Filter' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`comm-tab-btn ${selectionMode === m.id ? 'is-active' : ''}`}
                      onClick={() => setSelectionMode(m.id as any)}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {selectionMode === 'all' && (
                  <div style={{ fontSize: 13.5, lineHeight: 1.6, padding: '8px 0' }}>
                    Will send to <strong>{emailCategory === 'transactional' ? contactSummary.total : contactSummary.eligible}</strong> contacts.
                    {emailCategory !== 'transactional' && (
                      <span> ({contactSummary.suppressed} unsubscribed/suppressed contacts excluded automatically.)</span>
                    )}
                  </div>
                )}

                {(selectionMode === 'individual' || selectionMode === 'filtered') && (
                  <>
                    <div className="comm-filter-grid-3">
                      <input
                        className="comm-input"
                        placeholder="Search name, email, phone, company..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <select className="comm-select" value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
                        <option value="All">All Sources</option>
                        {filterOptions.sources.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <select className="comm-select" value={serviceFilter} onChange={(e) => setServiceFilter(e.target.value)}>
                        <option value="All">All Services</option>
                        {filterOptions.services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                      <input type="date" className="comm-input" style={{ width: 150 }} value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                      <input type="date" className="comm-input" style={{ width: 150 }} value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
                      <button
                        type="button"
                        className="comm-btn-secondary"
                        onClick={() => setSelectedContactIds(eligibleFilteredContacts.map((c) => c.id))}
                      >
                        Select Matching ({eligibleFilteredContacts.length})
                      </button>
                      <button
                        type="button"
                        className="comm-btn-secondary"
                        onClick={() => setSelectedContactIds([])}
                      >
                        Clear
                      </button>
                    </div>

                    <div className="comm-table-wrap" style={{ maxHeight: 220, overflowY: 'auto' }}>
                      <table className="comm-table">
                        <thead>
                          <tr>
                            <th style={{ width: 32 }}></th>
                            <th>Contact</th>
                            <th>Source</th>
                          </tr>
                        </thead>
                        <tbody>
                          {contacts.map((c) => {
                            const disabled = emailCategory !== 'transactional' && (c.marketing_consent === 0 || c.is_suppressed === 1);
                            const checked = selectedContactIds.includes(c.id);
                            return (
                              <tr key={c.id} style={{ opacity: disabled ? 0.55 : 1 }}>
                                <td>
                                  <input
                                    type="checkbox"
                                    disabled={disabled}
                                    checked={checked}
                                    onChange={() =>
                                      setSelectedContactIds((prev) =>
                                        prev.includes(c.id) ? prev.filter((x) => x !== c.id) : [...prev, c.id]
                                      )
                                    }
                                  />
                                </td>
                                <td>
                                  <div style={{ fontWeight: 600 }}>{c.full_name}</div>
                                  <div style={{ fontSize: 12, color: '#64748b' }}>
                                    {c.email} {c.company ? `· ${c.company}` : ''}
                                  </div>
                                </td>
                                <td>{c.source}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}

                {selectionMode === 'custom' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <label
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDraggingExcel(true);
                      }}
                      onDragLeave={() => setIsDraggingExcel(false)}
                      onDrop={async (e) => {
                        e.preventDefault();
                        setIsDraggingExcel(false);
                        const file = e.dataTransfer.files?.[0];
                        if (file) await processExcelFile(file);
                      }}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                        padding: '22px 16px',
                        border: `1.5px dashed ${isDraggingExcel ? '#007ec6' : 'var(--border-color, #cbd5e1)'}`,
                        borderRadius: 10,
                        background: isDraggingExcel ? 'rgba(0, 126, 198, 0.06)' : 'var(--surface-subtle, #f8fafc)',
                        cursor: 'pointer',
                        textAlign: 'center',
                        transition: 'border-color 0.15s ease, background 0.15s ease',
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ color: '#64748b' }}>
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" strokeLinejoin="round" />
                        <polyline points="17 8 12 3 7 8" strokeLinecap="round" strokeLinejoin="round" />
                        <line x1="12" y1="3" x2="12" y2="15" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary, #0f172a)' }}>
                        Drag &amp; drop .xlsx, .xls, or .csv here, or click to browse
                      </span>
                      <span style={{ fontSize: 11.5, color: 'var(--text-muted, #64748b)' }}>
                        Expected column: Email
                      </span>
                      <input
                        type="file"
                        accept=".xlsx,.xls,.csv"
                        onChange={handleBulkExcelUpload}
                        style={{ display: 'none' }}
                      />
                    </label>

                    <div style={{ display: 'flex', gap: 8 }}>
                      <input
                        className="comm-input"
                        placeholder="Or enter comma / space separated email addresses..."
                        value={customEmailInput}
                        onChange={(e) => setCustomEmailInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddCustomEmails();
                          }
                        }}
                      />
                      <button type="button" className="comm-btn-primary" onClick={handleAddCustomEmails}>
                        Add
                      </button>
                      {customEmails.length > 0 && (
                        <button
                          type="button"
                          className="comm-btn-secondary"
                          onClick={() => {
                            setCustomEmails([]);
                            setBulkUploadNotice('');
                          }}
                        >
                          Clear ({customEmails.length})
                        </button>
                      )}
                    </div>
                    {bulkUploadNotice && <div style={{ color: '#059669', fontSize: 12.5, fontWeight: 600 }}>{bulkUploadNotice}</div>}
                    {customEmailError && <div style={{ color: '#dc2626', fontSize: 12.5 }}>{customEmailError}</div>}
                    {customEmails.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, maxHeight: 110, overflowY: 'auto' }}>
                        {customEmails.map((em) => (
                          <span key={em} className="comm-badge is-opened" style={{ gap: 6 }}>
                            {em}
                            <button
                              type="button"
                              onClick={() => setCustomEmails((prev) => prev.filter((x) => x !== em))}
                              style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 700, color: 'inherit' }}
                            >
                              &times;
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Live Email Viewer */}
              <div className="comm-card">
                <div className="comm-header-row" style={{ marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
                  <h2 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>Live Email Viewer</h2>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <div className="comm-tabs comm-tabs--main" style={{ margin: 0 }}>
                      <button
                        type="button"
                        className={`comm-tab-btn ${previewTheme === 'light' ? 'is-active' : ''}`}
                        onClick={() => setPreviewTheme('light')}
                      >
                        Light
                      </button>
                      <button
                        type="button"
                        className={`comm-tab-btn ${previewTheme === 'dark' ? 'is-active' : ''}`}
                        onClick={() => setPreviewTheme('dark')}
                      >
                        Dark
                      </button>
                    </div>
                    <div className="comm-tabs comm-tabs--main" style={{ margin: 0 }}>
                      <button
                        type="button"
                        className={`comm-tab-btn ${previewDevice === 'desktop' ? 'is-active' : ''}`}
                        onClick={() => setPreviewDevice('desktop')}
                      >
                        Desktop
                      </button>
                      <button
                        type="button"
                        className={`comm-tab-btn ${previewDevice === 'mobile' ? 'is-active' : ''}`}
                        onClick={() => setPreviewDevice('mobile')}
                      >
                        Mobile
                      </button>
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: '#64748b', marginBottom: 10, lineHeight: 1.5 }}>
                  <div>
                    <strong>From:</strong> {senderName || 'SPANYX'} &lt;{senderEmail || 'contact@spanyx.in'}&gt; &nbsp;&nbsp;
                    <strong>To:</strong> ahsan@example.com
                  </div>
                  <div>
                    <strong>Subject:</strong> {subject || '(No subject)'}
                  </div>
                </div>
                <div
                  className="comm-preview-frame-wrap"
                  style={{
                    background: previewTheme === 'dark' ? '#0f172a' : '#f8fafc',
                    padding: previewDevice === 'mobile' ? '16px 12px' : '8px',
                    borderRadius: 10,
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <iframe
                    title="Email Live Preview"
                    className="comm-preview-iframe"
                    style={{
                      width: previewDevice === 'mobile' ? '360px' : '100%',
                      borderRadius: previewDevice === 'mobile' ? 24 : 8,
                      border: previewDevice === 'mobile' ? '8px solid #1e293b' : '1px solid #e2e8f0',
                      background: '#ffffff',
                      filter: previewTheme === 'dark' ? 'invert(0.92) hue-rotate(180deg)' : 'none',
                    }}
                    srcDoc={livePreviewHtml}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: 2. Email Template & Content */}
            <div className="comm-card" style={{ display: 'flex', flexDirection: 'column', gap: 14, position: 'sticky', top: 20 }}>
              <div className="comm-header-row">
                <h2 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>2. Email Template &amp; Content</h2>
              </div>

              <div className="comm-form-grid-2">
                <div className="comm-field">
                  <label className="comm-label">Campaign Name</label>
                  <input className="comm-input" value={campaignName} onChange={(e) => setCampaignName(e.target.value)} />
                </div>
                <div className="comm-field">
                  <label className="comm-label">Category</label>
                  <select className="comm-select" value={emailCategory} onChange={(e) => setEmailCategory(e.target.value as any)}>
                    <option value="marketing">Marketing</option>
                    <option value="newsletter">Newsletter</option>
                    <option value="transactional">Transactional</option>
                  </select>
                </div>
              </div>

              <div className="comm-form-grid-2">
                <div className="comm-field">
                  <label className="comm-label">Sender Identity</label>
                  <select
                    className="comm-select"
                    value={senderEmail}
                    onChange={(e) => {
                      const chosen = senders.find((s) => s.email === e.target.value);
                      setSenderEmail(e.target.value);
                      if (chosen) setSenderName(chosen.name);
                    }}
                  >
                    {senders.map((s) => (
                      <option key={s.email} value={s.email}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="comm-field">
                  <label className="comm-label">Template</label>
                  <select
                    className="comm-select"
                    value={selectedTemplateId}
                    onChange={(e) => {
                      const found = templates.find((t) => t.id === e.target.value);
                      if (found) applyTemplateToComposer(found);
                    }}
                  >
                    {templates.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.category})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="comm-field">
                <label className="comm-label">Subject</label>
                <input className="comm-input" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Enter subject line..." />
              </div>

              <div className="comm-field">
                <label className="comm-label">Preview Text</label>
                <input className="comm-input" value={previewText} onChange={(e) => setPreviewText(e.target.value)} placeholder="Optional inbox preheader text..." />
              </div>

              <div className="comm-field" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                  <label className="comm-label" style={{ margin: 0 }}>Content</label>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {['{{name}}', '{{company}}', '{{email}}'].map((token) => (
                      <button
                        key={token}
                        type="button"
                        className="comm-btn-secondary"
                        style={{ padding: '3px 8px', fontSize: 11.5 }}
                        onClick={() => setHtmlContent((prev) => `${prev}${token}`)}
                      >
                        + {token}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea className="comm-textarea" style={{ minHeight: 280 }} value={htmlContent} onChange={(e) => setHtmlContent(e.target.value)} />
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button type="button" className="comm-btn-secondary" disabled={isSubmitting} onClick={() => submitCampaign('draft')}>
                  Save as Draft
                </button>
                <button
                  type="button"
                  className="comm-btn-primary"
                  disabled={isSubmitting || resolvedRecipientCount === 0}
                  onClick={() => setShowConfirmModal(true)}
                >
                  Review &amp; Send ({resolvedRecipientCount})
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TEMPLATE LIBRARY */}
        {activeTab === 'templates' && (
          <div className="comm-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="comm-header-row">
              <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>SPANYX Marketing &amp; Newsletter Templates</h2>
              <select className="comm-select" style={{ width: 200 }} value={templateCategoryFilter} onChange={(e) => setTemplateCategoryFilter(e.target.value)}>
                <option value="All">All Categories</option>
                <option value="marketing">Marketing</option>
                <option value="newsletter">Newsletter</option>
                <option value="announcement">Announcement</option>
                <option value="follow_up">Follow-up</option>
              </select>
            </div>
            <div className="comm-tpl-grid">
              {templates
                .filter((t) => templateCategoryFilter === 'All' || t.category === templateCategoryFilter)
                .map((tpl) => (
                  <div key={tpl.id} className="comm-tpl-card">
                    <div className="comm-tpl-thumb" onClick={() => setPreviewTemplate(tpl)} title="Click to preview">
                      <iframe
                        title={`${tpl.name} thumbnail`}
                        srcDoc={tpl.html_content}
                        className="comm-tpl-thumb-iframe"
                        tabIndex={-1}
                      />
                    </div>
                    <div className="comm-tpl-body">
                      <div className="comm-tpl-cat">{tpl.category.replace('_', ' ')}</div>
                      <h3 className="comm-tpl-title">{tpl.name}</h3>
                      <p className="comm-tpl-subj">{tpl.subject}</p>
                      <div className="comm-tpl-actions">
                        <button type="button" className="comm-btn-primary" style={{ padding: '8px 14px', fontSize: 13 }} onClick={() => applyTemplateToComposer(tpl)}>
                          Use Template
                        </button>
                        <button type="button" className="comm-btn-secondary" style={{ padding: '8px 12px', fontSize: 13 }} onClick={() => setEditingTemplate(tpl)}>
                          Edit
                        </button>
                        <button type="button" className="comm-btn-secondary" style={{ padding: '8px 12px', fontSize: 13 }} onClick={() => handleDuplicateTemplate(tpl)}>
                          Duplicate
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TAB 3: CENTRALIZED CONTACTS DATABASE */}
        {activeTab === 'contacts' && (
          <div className="comm-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="comm-header-row">
              <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Centralized Deduplicated Contacts</h2>
              <input
                className="comm-input"
                style={{ width: '100%', maxWidth: 280 }}
                placeholder="Search contacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="comm-table-wrap">
              <table className="comm-table">
                <thead>
                  <tr>
                    <th>Name &amp; Company</th>
                    <th>Email &amp; Phone</th>
                    <th>Source</th>
                    <th>Inquiries</th>
                    <th>Consent</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((c) => {
                    const suppressed = c.is_suppressed === 1 || c.marketing_consent === 0;
                    return (
                      <tr key={c.id}>
                        <td>
                          <div style={{ fontWeight: 600 }}>{c.full_name}</div>
                          <div style={{ fontSize: 12, color: '#64748b' }}>{c.company || '—'}</div>
                        </td>
                        <td>
                          <div>{c.email}</div>
                          <div style={{ fontSize: 12, color: '#64748b' }}>{c.phone || '—'}</div>
                        </td>
                        <td>{c.source}</td>
                        <td>{c.inquiry_count}</td>
                        <td>
                          <span className={`comm-badge ${suppressed ? 'is-suppressed' : 'is-delivered'}`}>
                            {suppressed ? (c.suppression_reason || 'opted out') : 'subscribed'}
                          </span>
                        </td>
                        <td>
                          {suppressed ? (
                            <button type="button" className="comm-btn-secondary" style={{ padding: '5px 10px', fontSize: 12 }} onClick={() => handleContactAction('unsuppress', c.email)}>
                              Restore
                            </button>
                          ) : (
                            <button type="button" className="comm-btn-secondary" style={{ padding: '5px 10px', fontSize: 12 }} onClick={() => handleContactAction('suppress', c.email)}>
                              Suppress
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: DRAFTS & CAMPAIGNS */}
        {activeTab === 'campaigns' && (
          <div className="comm-card">
            <h2 style={{ margin: '0 0 14px', fontSize: 16, fontWeight: 700 }}>Saved Drafts &amp; Sent Campaigns</h2>
            <div className="comm-table-wrap">
              <table className="comm-table">
                <thead>
                  <tr>
                    <th>Campaign</th>
                    <th>Subject</th>
                    <th>Sender</th>
                    <th>Recipients</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map((cmp) => (
                    <tr key={cmp.id}>
                      <td style={{ fontWeight: 600 }}>{cmp.name}</td>
                      <td>{cmp.subject}</td>
                      <td>{cmp.sender_email}</td>
                      <td>{cmp.sent_count} / {cmp.total_recipients}</td>
                      <td>
                        <span className={`comm-badge is-${cmp.status}`}>{cmp.status}</span>
                      </td>
                      <td>
                        <button type="button" className="comm-btn-secondary" style={{ padding: '5px 10px', fontSize: 12 }} onClick={() => reuseCampaign(cmp)}>
                          Reuse
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* FINAL CONFIRMATION MODAL */}
        {showConfirmModal && (
          <div className="comm-modal-backdrop" role="dialog" aria-modal="true">
            <div className="comm-modal" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Confirm Campaign Dispatch</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 13.5 }}>
                <div><strong>Campaign:</strong> {campaignName}</div>
                <div><strong>Category:</strong> {emailCategory}</div>
                <div><strong>Subject:</strong> {subject}</div>
                <div><strong>Sender:</strong> {senderName} &lt;{senderEmail}&gt;</div>
                <div><strong>Total Recipients:</strong> {resolvedRecipientCount}</div>
                <div><strong>Template:</strong> {selectedTemplateName}</div>
              </div>
              <div className="comm-preview-frame-wrap">
                <iframe title="Confirm Email Preview" className="comm-preview-iframe" style={{ width: '100%', height: 320 }} srcDoc={livePreviewHtml} />
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button type="button" className="comm-btn-secondary" onClick={() => setShowConfirmModal(false)}>
                  Cancel
                </button>
                <button type="button" className="comm-btn-secondary" disabled={isSubmitting} onClick={() => submitCampaign('draft')}>
                  Save as Draft
                </button>
                <button type="button" className="comm-btn-primary" disabled={isSubmitting} onClick={() => submitCampaign('send')}>
                  {isSubmitting ? 'Dispatching...' : 'Send Now'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TEMPLATE PREVIEW MODAL */}
        {previewTemplate && (
          <div className="comm-modal-backdrop" role="dialog" aria-modal="true">
            <div className="comm-modal" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="comm-header-row">
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{previewTemplate.name}</h2>
                <button type="button" className="comm-btn-secondary" onClick={() => setPreviewTemplate(null)}>Close</button>
              </div>
              <iframe title="Template Preview" className="comm-preview-iframe" style={{ width: '100%', height: 480 }} srcDoc={previewTemplate.html_content} />
            </div>
          </div>
        )}

        {/* EDIT TEMPLATE MODAL */}
        {editingTemplate && (
          <div className="comm-modal-backdrop" role="dialog" aria-modal="true">
            <form className="comm-modal" onSubmit={handleSaveEditedTemplate} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Edit Template: {editingTemplate.name}</h2>
              <div className="comm-field">
                <label className="comm-label">Template Name</label>
                <input className="comm-input" value={editingTemplate.name} onChange={(e) => setEditingTemplate({ ...editingTemplate, name: e.target.value })} />
              </div>
              <div className="comm-field">
                <label className="comm-label">Subject</label>
                <input className="comm-input" value={editingTemplate.subject} onChange={(e) => setEditingTemplate({ ...editingTemplate, subject: e.target.value })} />
              </div>
              <div className="comm-field">
                <label className="comm-label">HTML Content</label>
                <textarea className="comm-textarea" value={editingTemplate.html_content} onChange={(e) => setEditingTemplate({ ...editingTemplate, html_content: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button type="button" className="comm-btn-secondary" onClick={() => setEditingTemplate(null)}>Cancel</button>
                <button type="submit" className="comm-btn-primary">Save Template</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
