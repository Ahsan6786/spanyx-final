'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import AdminLayout from '@/components/admin/AdminLayout';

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
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');

  // Recipient selection state
  const [selectionMode, setSelectionMode] = useState<'all' | 'individual' | 'custom' | 'filtered'>('individual');
  const [selectedContactIds, setSelectedContactIds] = useState<string[]>([]);
  const [customEmailInput, setCustomEmailInput] = useState('');
  const [customEmails, setCustomEmails] = useState<string[]>([]);
  const [customEmailError, setCustomEmailError] = useState('');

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

    const res = await fetch(`/api/admin/communication/contacts?${qs.toString()}`);
    const data = await res.json();
    if (data.success) {
      setContacts(data.contacts || []);
      setContactSummary(data.summary || { total: 0, eligible: 0, suppressed: 0 });
      setFilterOptions(data.filters || { sources: [], services: [] });
    }
  };

  const loadTemplatesAndCampaigns = async () => {
    const [tplRes, cmpRes] = await Promise.all([
      fetch('/api/admin/communication/templates'),
      fetch('/api/admin/communication/campaigns'),
    ]);
    const tplData = await tplRes.json();
    const cmpData = await cmpRes.json();

    if (tplData.success) {
      const list: TemplateItem[] = tplData.templates || [];
      setTemplates(list);
      if (list.length > 0 && !htmlContent) {
        const first = list[0];
        setSelectedTemplateId(first.id);
        setSubject(first.subject);
        setPreviewText(first.preview_text || '');
        setHtmlContent(first.html_content);
        setTextContent(first.text_content || '');
      }
    }

    if (cmpData.success) {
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

        {/* TAB 1: CAMPAIGN COMPOSER + RECIPIENT SELECTION + LIVE PREVIEW */}
        {activeTab === 'composer' && (
          <div className="comm-grid-2">
            {/* Left Column: Details, Recipients & Editor */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="comm-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Campaign Details</h2>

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
                  <label className="comm-label">Email Subject</label>
                  <input className="comm-input" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Enter subject line..." />
                </div>

                <div className="comm-field">
                  <label className="comm-label">Preview Text</label>
                  <input className="comm-input" value={previewText} onChange={(e) => setPreviewText(e.target.value)} placeholder="Optional inbox preheader text..." />
                </div>
              </div>

              {/* Recipient Selection */}
              <div className="comm-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="comm-header-row">
                  <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Recipients</h2>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#1d5cff' }}>
                    {resolvedRecipientCount} Selected
                  </span>
                </div>

                <div className="comm-tabs comm-tabs--main">
                  {[
                    { id: 'all', label: 'All Contacts' },
                    { id: 'individual', label: 'Individual' },
                    { id: 'custom', label: 'Custom Emails' },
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

                    <div className="comm-table-wrap" style={{ maxHeight: 240, overflowY: 'auto' }}>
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
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input
                        className="comm-input"
                        placeholder="Enter comma or space separated email addresses..."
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
                    </div>
                    {customEmailError && <div style={{ color: '#dc2626', fontSize: 12.5 }}>{customEmailError}</div>}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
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
                  </div>
                )}
              </div>

              {/* Content Editor */}
              <div className="comm-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div className="comm-header-row">
                  <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Email Content</h2>
                </div>
                <textarea className="comm-textarea" value={htmlContent} onChange={(e) => setHtmlContent(e.target.value)} />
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

            {/* Right Column: Live Desktop / Mobile Preview */}
            <div className="comm-card" style={{ position: 'sticky', top: 20 }}>
              <div className="comm-header-row" style={{ marginBottom: 12 }}>
                <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Live Email Preview</h2>
                <div className="comm-tabs comm-tabs--main">
                  <button type="button" className={`comm-tab-btn ${previewDevice === 'desktop' ? 'is-active' : ''}`} onClick={() => setPreviewDevice('desktop')}>
                    Desktop
                  </button>
                  <button type="button" className={`comm-tab-btn ${previewDevice === 'mobile' ? 'is-active' : ''}`} onClick={() => setPreviewDevice('mobile')}>
                    Mobile
                  </button>
                </div>
              </div>
              <div style={{ fontSize: 12.5, color: '#64748b', marginBottom: 10 }}>
                <strong>Subject:</strong> {subject || '(No subject)'}
              </div>
              <div className="comm-preview-frame-wrap">
                <iframe
                  title="Email Live Preview"
                  className="comm-preview-iframe"
                  style={{ width: previewDevice === 'mobile' ? '375px' : '100%' }}
                  srcDoc={livePreviewHtml}
                />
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
