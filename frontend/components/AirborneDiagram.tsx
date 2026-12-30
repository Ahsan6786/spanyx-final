'use client';

import React from 'react';
import type { AirbornePillar } from '@/data/airborneCaseStudyData';

const MOCKUP_BY_TYPE: Record<
  AirbornePillar['mockupType'],
  { src: string; alt: string; caption: string }
> = {
  ask: {
    src: '/images/case-studies/airborne-mockup-1.jpg',
    alt: 'Airborne voice and plain-language desktop prompt interface on Studio Display',
    caption: 'Speak or type any request in everyday language with zero menus to learn.',
  },
  understand: {
    src: '/images/case-studies/airborne-mockup-2.jpg',
    alt: 'Airborne working-backwards intent and step planner on MacBook Pro',
    caption: 'Breaks plain prompts into transparent, reviewable execution steps.',
  },
  act: {
    src: '/images/case-studies/airborne-mockup-3.jpg',
    alt: 'Airborne automated code generation and error explanation on Studio Display',
    caption: 'Writes scripts, builds starter pages, and explains code errors clearly.',
  },
  refine: {
    src: '/images/case-studies/airborne-mockup-4.jpg',
    alt: 'Airborne draft review and plain-language refinement workflow on Studio Display',
    caption: 'Refine results in plain words with explicit confirmation before sensitive actions.',
  },
  everyday: {
    src: '/images/case-studies/airborne-mockup-5.jpg',
    alt: 'Airborne beginner-friendly Mac and Windows launcher on Studio Display',
    caption: 'Built for students, founders, and small business owners on Mac and Windows.',
  },
};

const ALL_MOCKUPS = Object.entries(MOCKUP_BY_TYPE) as Array<
  [AirbornePillar['mockupType'], { src: string; alt: string; caption: string }]
>;

export default function AirborneDiagram({
  type,
}: {
  type: AirbornePillar['mockupType'];
}) {
  const active = MOCKUP_BY_TYPE[type];

  return (
    <figure className="spx-airborne-mockup-figure">
      <div className="spx-airborne-mockup-stage">
        {ALL_MOCKUPS.map(([key, item]) => (
          <img
            key={key}
            src={item.src}
            alt={item.alt}
            loading="eager"
            decoding="async"
            className={`spx-airborne-mockup-img${key === type ? ' is-active' : ''}`}
           width={1200} height={800}/>
        ))}
      </div>
      <figcaption className="spx-mitra-mockup-caption">{active.caption}</figcaption>
    </figure>
  );
}
