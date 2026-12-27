import React from 'react';
import {
  HOME_COMPARISON_ROWS,
  HOME_DEFINITIONS,
  HOME_HOWTO_STEPS,
} from '@/data/homeAeoData';

export default function AboutAeoOverview() {
  return (
    <section
      className="spx-aeo-section"
      id="what-spanyx-builds"
      aria-labelledby="aeo-what-is-spanyx"
    >
      <div className="spx-aeo-container">
        {/* Direct Definition + Voice-Friendly Answer Block */}
        <div className="spx-aeo-intro-grid">
          <article className="spx-aeo-card">
            <h2 id="aeo-what-is-spanyx" className="spx-aeo-h2">
              What Does SPANYX Build?
            </h2>
            <p id="aeo-what-is-spanyx-answer" className="spx-aeo-p">
              SPANYX is a global custom software and AI engineering company
              headquartered in Pune, India. We build web apps, SaaS platforms,
              enterprise ERP tools, and AI agents for businesses worldwide. Our
              team works directly with founders and managers to ship fast, safe,
              easy-to-use digital products.
            </p>
            <p className="spx-aeo-meta-row">
              <span>By SPANYX Engineering Team</span>
              <span aria-hidden="true">·</span>
              <time dateTime="2026-12-27">Updated December 27, 2026</time>
              <span aria-hidden="true">·</span>
              <a
                href="https://www.instagram.com/spany_x?bqrl=MXVrZ3o3NThyN3lmdA%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow SPANYX on Instagram
              </a>
            </p>
          </article>

          <div className="spx-aeo-card">
            <h3 id="aeo-how-to-start" className="spx-aeo-h3">
              How to Start a Software Project with SPANYX
            </h3>
            <ol className="spx-aeo-ol">
              {HOME_HOWTO_STEPS.map((step) => (
                <li key={step.name}>
                  <strong>{step.name}:</strong> {step.text}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Core Definitions */}
        <div className="spx-aeo-block">
          <h3 id="aeo-definitions-heading" className="spx-aeo-h3">
            Core Software &amp; AI Terms Explained
          </h3>
          <dl className="spx-aeo-dl">
            {HOME_DEFINITIONS.map((item) => (
              <div key={item.term} className="spx-aeo-dl-item">
                <dt>{item.term}</dt>
                <dd>{item.definition}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Comparison Table */}
        <div className="spx-aeo-block">
          <h3 id="aeo-comparison-heading" className="spx-aeo-h3">
            How Does SPANYX Compare to SaaS Tools and Agencies?
          </h3>
          <div className="spx-aeo-table-wrap">
            <table className="spx-aeo-table">
              <thead>
                <tr>
                  <th scope="col">Capability</th>
                  <th scope="col">SPANYX Custom Engineering</th>
                  <th scope="col">Off-the-Shelf SaaS</th>
                  <th scope="col">Typical Outsourcing</th>
                </tr>
              </thead>
              <tbody>
                {HOME_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row">{row.feature}</th>
                    <td>{row.spanyx}</td>
                    <td>{row.saas}</td>
                    <td>{row.outsourcing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
