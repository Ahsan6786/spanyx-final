'use client';

import React from 'react';
import type { QuickLensPillar } from '@/data/quicklensCaseStudyData';

const MOCKUP_BY_TYPE: Record<
  QuickLensPillar['mockupType'],
  { src: string; alt: string; caption: string }
> = {
  erp: {
    src: '/images/case-studies/quicklens-mockup-1.jpg',
    alt: 'QuickLens MIT-WPU LTC ERP form integration dashboard on Studio Display',
    caption: 'All 10–12 LTC forms per student unified inside MIT-WPU’s ERP system.',
  },
  analysis: {
    src: '/images/case-studies/quicklens-mockup-2.jpg',
    alt: 'QuickLens one-click bulk AI form analysis interface on Studio Display',
    caption: 'One-click bulk AI analysis across 50,000 to 120,000 annual student forms.',
  },
  segregation: {
    src: '/images/case-studies/quicklens-mockup-3.jpg',
    alt: 'QuickLens class-wise segregation and cohort comparison on Studio Display',
    caption: 'Automatic class-wise segregation and side-by-side cohort comparison.',
  },
  students: {
    src: '/images/case-studies/quicklens-mockup-4.jpg',
    alt: 'QuickLens standout student reflections and surfaced problem statements on Studio Display',
    caption: 'Surfaces standout student reflections and high-impact problem statements.',
  },
  governance: {
    src: '/images/case-studies/quicklens-mockup-5.jpg',
    alt: 'QuickLens student recommendations and DPDP responsible AI governance on Studio Display',
    caption: 'Organises student service recommendations with role-based DPDP safeguards.',
  },
};

const ALL_MOCKUPS = Object.entries(MOCKUP_BY_TYPE) as Array<
  [QuickLensPillar['mockupType'], { src: string; alt: string; caption: string }]
>;

export default function QuickLensDiagram({
  type,
}: {
  type: QuickLensPillar['mockupType'];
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
