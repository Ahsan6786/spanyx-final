'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { COUNTRY_DIAL_CODES } from '@/data/countryDialCodes';
import { trackLeadConversion } from '@/lib/analytics/gtm';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';

const ROUTE_DEFAULT_COUNTRY: Record<string, string> = {
  '/newyork': 'US',
  '/london': 'GB',
  '/dubai': 'AE',
  '/riyadh': 'SA',
  '/toronto': 'CA',
  '/sydney': 'AU',
  '/berlin': 'DE',
};

const WHAT_HAPPENS_NEXT = [
  'A focused conversation about your business goals, systems, and priorities',
  'A closer look at what’s slowing your product, operations, or growth down',
];

export default function ContactSection() {
  const pathname = usePathname();
  const targetCode = pathname ? ROUTE_DEFAULT_COUNTRY[pathname] : undefined;

  const orderedDialCodes = useMemo(() => {
    if (!targetCode) return COUNTRY_DIAL_CODES;
    const matched = COUNTRY_DIAL_CODES.find((c) => c.code === targetCode);
    if (!matched) return COUNTRY_DIAL_CODES;
    return [matched, ...COUNTRY_DIAL_CODES.filter((c) => c.code !== targetCode)];
  }, [targetCode]);

  const defaultDialKey = useMemo(() => {
    const matched = targetCode
      ? COUNTRY_DIAL_CODES.find((c) => c.code === targetCode)
      : COUNTRY_DIAL_CODES.find((c) => c.code === 'IN');
    return matched ? `${matched.code}:${matched.dial}` : 'IN:+91';
  }, [targetCode]);

  const [countrySelection, setCountrySelection] = useState(defaultDialKey);

  useEffect(() => {
    setCountrySelection(defaultDialKey);
  }, [defaultDialKey]);

  const countryDial = countrySelection.split(':')[1] || '+91';
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    const form = e.currentTarget;
    const formData = new FormData(form);

    const firstName = String(formData.get('firstName') || '').trim();
    const lastName = String(formData.get('lastName') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const rawPhone = String(formData.get('phone') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!firstName || !lastName || !email || !rawPhone) {
      setErrorMessage('Please enter your first name, last name, email, and contact number.');
      return;
    }

    const name = `${firstName} ${lastName}`.trim();
    const phone = `${countryDial} ${rawPhone}`.trim();

    setIsSubmitting(true);

    try {
      let visitorId: string | null = null;
      let sessionId: string | null = null;
      try {
        const vCookie = document.cookie
          .split('; ')
          .find((r) => r.startsWith('spx_vid='));
        if (vCookie) visitorId = vCookie.split('=')[1];
        const sCookie = document.cookie
          .split('; ')
          .find((r) => r.startsWith('spx_sid='));
        if (sCookie) sessionId = sCookie.split('=')[1];
      } catch {}

      const sourcePage =
        typeof window !== 'undefined' ? window.location.pathname + window.location.search : '/';

      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          interested_service: 'Project Demo / Consultation',
          message,
          visitor_id: visitorId,
          session_id: sessionId,
          source_page: sourcePage,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        trackLeadConversion({
          formName: 'inline_contact_demo_form',
          leadType: 'demo_request',
          interestedService: 'Project Demo / Consultation',
        });
        setSubmitSuccess(true);
        form.reset();
        setCountrySelection(defaultDialKey);
        setTimeout(() => {
          setSubmitSuccess(false);
        }, 5000);
      } else {
        setErrorMessage(data.error || 'Failed to send. Please try again.');
      }
    } catch {
      setErrorMessage('Network connection error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="spx-contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="spx-contact-container">
        <div className="spx-contact-panels-grid">
          {/* Left White Sharp Card */}
          <div className="spx-contact-panel-left">
            <h2 id="contact-heading" className="spx-contact-panel-title">
              Ready to Take Your Business to the Next Level?
            </h2>
            <p className="spx-contact-panel-sub">
              Tell us about your business, current technology stack, or operational bottlenecks. On the first call, we’ll explore how SPANYX can help and recommend the right technical next step.
            </p>

            <div className="spx-contact-next-block">
              <span className="spx-contact-next-label">WHAT HAPPENS NEXT</span>
              <ul className="spx-contact-next-list">
                {WHAT_HAPPENS_NEXT.map((item) => (
                  <li key={item} className="spx-contact-next-item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="spx-goodfirms-badge-wrap">
              <div className="spx-goodfirms-badge">
                <img
                  src="/images/badges/goodfirm.webp"
                  alt="GoodFirms Verified Software Development Partner"
                  width={1311}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="spx-goodfirms-badge-img"
                />
              </div>
            </div>
          </div>

          {/* Right White Sharp Form Card */}
          <div className="spx-contact-panel-right">
            <div className="spx-contact-form-head">
              <h3 id="contact-form-heading" className="spx-contact-form-heading">CONTACT US</h3>
              <p className="spx-contact-form-sub">
                Share your goals and our senior engineering specialists will map the right technical next step.
              </p>
            </div>

            <form
              className="spx-contact-form"
              id="contactDemoForm"
              name="contactDemoForm"
              onSubmit={handleSubmit}
              noValidate
              {...({
                toolname: 'bookSpanyxDemo',
                tooldescription:
                  'Book a free custom software, ERP, SaaS, or AI consultation demo with SPANYX.',
              } as React.FormHTMLAttributes<HTMLFormElement>)}
            >
              <div className="spx-contact-form-row">
                <div className="spx-contact-field">
                  <label htmlFor="contact-first-name">
                    FIRST NAME <span className="spx-req">*</span>
                  </label>
                  <input
                    id="contact-first-name"
                    type="text"
                    name="firstName"
                    required
                    autoComplete="given-name"
                    placeholder="Enter First Name"
                    {...({
                      toolparamdescription: 'Client first name.',
                    } as React.InputHTMLAttributes<HTMLInputElement>)}
                  />
                </div>

                <div className="spx-contact-field">
                  <label htmlFor="contact-last-name">
                    LAST NAME <span className="spx-req">*</span>
                  </label>
                  <input
                    id="contact-last-name"
                    type="text"
                    name="lastName"
                    required
                    autoComplete="family-name"
                    placeholder="Enter Last Name"
                    {...({
                      toolparamdescription: 'Client last name.',
                    } as React.InputHTMLAttributes<HTMLInputElement>)}
                  />
                </div>
              </div>

              <div className="spx-contact-form-row">
                <div className="spx-contact-field">
                  <label htmlFor="contact-email">
                    WORK EMAIL ID <span className="spx-req">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="Enter Email ID"
                    {...({
                      toolparamdescription: 'Client work email address.',
                    } as React.InputHTMLAttributes<HTMLInputElement>)}
                  />
                </div>

                <div className="spx-contact-field">
                  <label htmlFor="contact-phone">
                    CONTACT NUMBER <span className="spx-req">*</span>
                  </label>
                  <div className="spx-contact-phone-wrap">
                    <select
                      aria-label="Country Dial Code"
                      className="spx-contact-country-select"
                      value={countrySelection}
                      onChange={(e) => setCountrySelection(e.target.value)}
                      {...({
                        toolparamdescription: 'Country dialing code for the phone number.',
                      } as React.SelectHTMLAttributes<HTMLSelectElement>)}
                    >
                      {orderedDialCodes.map((c) => (
                        <option key={`${c.code}-${c.dial}`} value={`${c.code}:${c.dial}`}>
                          {c.flag} {c.dial} ({c.name})
                        </option>
                      ))}
                    </select>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      required
                      autoComplete="tel-national"
                      placeholder="123 456 789"
                      {...({
                        toolparamdescription: 'Client contact phone number.',
                      } as React.InputHTMLAttributes<HTMLInputElement>)}
                    />
                  </div>
                </div>
              </div>

              <div className="spx-contact-field">
                <label htmlFor="contact-message">COMMENTS</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Enter your message"
                  {...({
                    toolparamdescription: 'Project goals, software requirements, or questions for SPANYX.',
                  } as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
                />
              </div>

              {errorMessage && (
                <div className="spx-contact-error" role="alert">
                  {errorMessage}
                </div>
              )}

              {submitSuccess && (
                <div className="spx-contact-success" role="status">
                  Thank you! Our engineering team will reach out within 24 hours.
                </div>
              )}

              <div className="spx-contact-submit-row">
                <button
                  type="submit"
                  className="spx-contact-submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'BOOKING DEMO...' : 'BOOK A DEMO'}
                </button>
                <WhatsAppCtaButton variant="contact" label="WhatsApp" />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
