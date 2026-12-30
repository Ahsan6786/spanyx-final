'use client';

import React from 'react';
import type { StickyTechPillar } from '@/data/caseStudiesData';

const MOCKUP_BY_TYPE: Record<
  StickyTechPillar['diagramType'],
  { src: string; alt: string; caption: string }
> = {
  modalities: {
    src: '/images/case-studies/mitra-mockup-1.jpg',
    alt: 'MitraAI Live Mood Analysis multimodal interface mockup',
    caption: 'Four-channel affective fusion across face, voice, text, and gesture inputs.',
  },
  camera: {
    src: '/images/case-studies/mitra-mockup-2.jpg',
    alt: 'MitraAI intent-aware camera consent interface mockup',
    caption: 'Consent-first visual sensing that activates only on explicit user opt-in.',
  },
  memory: {
    src: '/images/case-studies/mitra-mockup-3.jpg',
    alt: 'MitraAI persistent emotional memory dashboard mockup',
    caption: 'Persistent emotional memory retaining mood context across every session.',
  },
  forecast: {
    src: '/images/case-studies/mitra-mockup-4.jpg',
    alt: 'MitraAI predictive emotional trajectory workspace mockup',
    caption: 'Longitudinal trajectory modeling for early stress and anxiety forecasting.',
  },
  personality: {
    src: '/images/case-studies/mitra-mockup-5.jpg',
    alt: 'MitraAI adaptive personality engine mobile mockup',
    caption: 'Deterministic rule engine governing tone, style, and safety boundaries.',
  },
  voice: {
    src: '/images/case-studies/mitra-mockup-6.jpg',
    alt: 'MitraAI Talk to Mitra voice AI mobile mockup',
    caption: 'Unified MitraGPT chat and Talk to Mitra voice AI on one shared memory.',
  },
  gesture: {
    src: '/images/case-studies/mitra-mockup-7.jpg',
    alt: 'MitraAI gesture accessibility tablet mockup',
    caption: 'Temporal-consensus hand tracking for accessible, non-verbal interaction.',
  },
};

const ALL_MOCKUPS = Object.entries(MOCKUP_BY_TYPE) as Array<
  [StickyTechPillar['diagramType'], { src: string; alt: string; caption: string }]
>;

export default function MitraAiDiagram({
  type,
}: {
  type: StickyTechPillar['diagramType'];
}) {
  const active = MOCKUP_BY_TYPE[type];

  return (
    <figure className="spx-mitra-mockup-figure">
      <div className="spx-mitra-mockup-stage">
        {ALL_MOCKUPS.map(([key, item]) => (
          <img
            key={key}
            src={item.src}
            alt={item.alt}
            loading="eager"
            decoding="async"
            className={`spx-mitra-mockup-img${key === type ? ' is-active' : ''}`}
           width={1200} height={800}/>
        ))}
      </div>
      <figcaption className="spx-mitra-mockup-caption">{active.caption}</figcaption>
    </figure>
  );
}
