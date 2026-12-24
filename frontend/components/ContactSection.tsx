'use client';

import React, { useState } from 'react';
import { COUNTRY_DIAL_CODES } from '@/data/countryDialCodes';

const WHAT_HAPPENS_NEXT = [
  'A focused conversation about your business goals, systems, and priorities',
  'A closer look at what’s slowing your product, operations, or growth down',
  'An initial view of how SPANYX’s AI, SaaS, ERP, and full-stack teams can help',
  'Clear next steps and senior engineers aligned for your follow-up',
];

export default function ContactSection() {
  const [countryDial, setCountryDial] = useState('+91');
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
        setSubmitSuccess(true);
        form.reset();
        setCountryDial('+91');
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
          </div>

          {/* Right White Sharp Form Card */}
          <div className="spx-contact-panel-right">
            <div className="spx-contact-form-head">
              <h3 className="spx-contact-form-heading">CONTACT US</h3>
              <p className="spx-contact-form-sub">
                Share your goals and our senior engineering specialists will map the right technical next step.
              </p>
            </div>

            <form className="spx-contact-form" onSubmit={handleSubmit} noValidate>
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
                      value={countryDial}
                      onChange={(e) => setCountryDial(e.target.value)}
                    >
                      {COUNTRY_DIAL_CODES.map((c) => (
                        <option key={`${c.code}-${c.dial}`} value={c.dial}>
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

              <button
                type="submit"
                className="spx-contact-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'BOOKING DEMO...' : 'BOOK A DEMO'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
