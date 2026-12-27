'use client';

import React, { useState } from 'react';
import { HOME_FAQS } from '@/data/homeAeoData';

export default function HomeAeoSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const halfFaq = Math.ceil(HOME_FAQS.length / 2);

  return (
    <section
      className="ind-faq-section"
      id="faq"
      aria-labelledby="aeo-faq-heading"
    >
      <div className="sdp-container">
        <div className="ind-faq-container">
          <div className="ind-section-header ind-faq-header">
            <h2 id="aeo-faq-heading" className="ind-section-title">
              Frequently Asked Questions About SPANYX
            </h2>
          </div>
          <div className="ind-faq-columns">
            {[HOME_FAQS.slice(0, halfFaq), HOME_FAQS.slice(halfFaq)].map(
              (colFaqs, colIdx) => {
                const offset = colIdx === 0 ? 0 : halfFaq;
                return (
                  <div key={colIdx} className="ind-faq-col">
                    {colFaqs.map((faq, localIdx) => {
                      const idx = offset + localIdx;
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div
                          key={faq.question}
                          className={`ind-faq-item ${isOpen ? 'is-open' : ''}`}
                        >
                          <button
                            type="button"
                            className="ind-faq-button"
                            onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                          >
                            <h3
                              id={`aeo-faq-q-${idx + 1}`}
                              className="ind-faq-question"
                            >
                              {faq.question}
                            </h3>
                            <span className="ind-faq-icon" aria-hidden="true">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <path
                                  d="M4 6L8 10L12 6"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          </button>
                          <div
                            className="ind-faq-collapse"
                            aria-hidden={!isOpen}
                          >
                            <div className="ind-faq-answer-inner">
                              <p className="ind-faq-answer">{faq.answer}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              }
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
