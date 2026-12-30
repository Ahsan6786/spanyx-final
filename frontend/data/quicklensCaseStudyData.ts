export interface QuickLensPillar {
  id: string;
  title: string;
  summary: string;
  details: string[];
  mockupType: 'erp' | 'analysis' | 'segregation' | 'students' | 'governance';
}

export const QUICKLENS_STICKY_PILLARS: QuickLensPillar[] = [
  {
    id: 'erp-integration',
    title: 'Unified ERP Form Integration',
    summary:
      'All Life Transformation Centre (LTC) forms were integrated directly into MIT-WPU’s ERP system, giving every student reflection a single structured home linked to student and class records.',
    details: [
      'Direct ingestion of 10 to 12 programme forms per student across 5,000 to 10,000 students annually.',
      'Forms automatically linked to verified university student, batch, and class records.',
      'Eliminates scattered spreadsheets, manual exports, and disconnected feedback piles.',
      'Provides the consistent data foundation required for accurate AI comparison and grouping.',
    ],
    mockupType: 'erp',
  },
  {
    id: 'one-click-analysis',
    title: 'One-Click Bulk AI Analysis',
    summary:
      'Connected directly on top of the ERP data layer, QuickLens replaces manual form-by-form reading with a single click that processes tens of thousands of responses in bulk.',
    details: [
      'Replaces 3,000 to 6,000 estimated manual review hours (375 to 750 working days) with one-click execution.',
      'Applies consistent evaluation criteria across 50,000 to 120,000 annual student forms.',
      'Processes qualitative reflections, feedback, and suggestions before the next cohort arrives.',
      'Turns raw student voice into structured, decision-ready summaries for coordinators.',
    ],
    mockupType: 'analysis',
  },
  {
    id: 'class-wise-segregation',
    title: 'Class-Wise Segregation & Group Views',
    summary:
      'Instead of one undifferentiated pile of forms, coordinators view results segmented by class, batch, and programme fields—making cross-group comparisons effortless.',
    details: [
      'Automatic grouping by class, batch, and structured ERP metadata fields.',
      'Side-by-side comparison across cohorts to see what is working and where attention is needed.',
      'Zero manual sorting or error-prone spreadsheet filtering by staff.',
      'Built to support trend tracking across batches and academic years.',
    ],
    mockupType: 'segregation',
  },
  {
    id: 'top-students-problems',
    title: 'Top Students & Problem Statements',
    summary:
      'QuickLens automatically surfaces standout student reflections and the strongest real-world problem statements—helping the university recognise effort and launch actionable projects.',
    details: [
      'Highlights thoughtful, high-effort student responses that might otherwise go unnoticed at scale.',
      'Surfaces recurring and high-impact problem statements noticed by students during the 5-day LTC programme.',
      'Provides coordinators and faculty with ready shortlists for recognition and project follow-ups.',
      'Human-in-the-loop review ensures staff validate every shortlist before recognition or action.',
    ],
    mockupType: 'students',
  },
  {
    id: 'recommendations-governance',
    title: 'Recommendations & Responsible AI',
    summary:
      'Student suggestions for improving campus and LTC services are aggregated cleanly, backed by role-based access control, transparency, and DPDP Act compliance.',
    details: [
      'Collects and organises student recommendations so programme teams can improve services systematically.',
      'Role-based access restricts sensitive student data strictly to authorised staff.',
      'Students are informed that AI assists in analysing responses, with staff sampling for accuracy and fairness.',
      'Aligned with applicable data protection law, including India’s Digital Personal Data Protection (DPDP) Act.',
    ],
    mockupType: 'governance',
  },
];

export const QUICKLENS_STAKEHOLDER_CARDS = [
  {
    role: 'For Students',
    items: [
      'Every reflection across 10 to 12 forms is read and accounted for—not lost in a 120,000-form backlog.',
      'Thoughtful insights and standout contributions are surfaced for faculty recognition.',
      'Practical suggestions for improving LTC services reach decision-makers directly.',
    ],
  },
  {
    role: 'For Programme Coordinators',
    items: [
      'Eliminates 3,000–6,000 hours of manual form reading and error-prone batch sorting.',
      'Class-wise segregation provides an instant view of what is working in each cohort.',
      'Surfaces clear shortlists of standout students and key problem statements in one click.',
    ],
  },
  {
    role: 'For University Leadership',
    items: [
      'Provides timely, structured evidence between cohorts rather than delayed post-term summaries.',
      'Enables data-backed decisions on where to improve LTC operations and student services next.',
      'Creates a scalable foundation for multi-year trend tracking and live batch dashboards.',
    ],
  },
  {
    role: 'Scale & Volume Impact',
    items: [
      'Built for 5,000 to 10,000 students per year submitting 10 to 12 forms each (50,000–120,000 forms/year).',
      'Compresses an estimated 375 to 750 eight-hour working days of manual reading into one click.',
      'Maintains consistent evaluation standards across every class and intake.',
    ],
  },
  {
    role: 'Responsible AI Safeguards',
    items: [
      'Human staff review every AI-generated student shortlist before recognition or formal decisions.',
      'Regular sample audits check for accuracy and prevent bias against shorter or simpler English answers.',
      'Role-based ERP permissions and clear student disclosure align with India’s DPDP Act.',
    ],
  },
  {
    role: 'What to Measure & Road Ahead',
    items: [
      'Track time saved against timed manual samples, staff accuracy audits, and recommendations acted on.',
      'Future-ready for English, Hindi, and Marathi responses plus live class-level dashboards.',
      'Supports early-alert flagging for student support and closing the feedback loop with students.',
    ],
  },
  {
    role: 'ERP-First Data Foundation',
    items: [
      'Putting all forms into the university ERP first made reliable AI grouping and comparison possible.',
      'Automating the heavy reading frees coordinators to spend time deciding and acting on insights.',
      'AI findings support human judgement and accountability rather than replacing staff responsibility.',
    ],
  },
  {
    role: 'Multilingual & Closing the Loop',
    items: [
      'Prepared to support student reflections in English, Hindi, and Marathi across future cohorts.',
      'Enables longitudinal trend tracking to compare programme themes across batches and years.',
      'Helps institutions close the loop by showing students which suggestions led to real campus changes.',
    ],
  },
];

export const QUICKLENS_BEFORE_AFTER_ROWS = [
  {
    area: 'Assessment',
    before: 'Manual form-by-form reading by staff',
    after: 'One-click AI-based bulk analysis',
  },
  {
    area: 'Data Storage',
    before: 'Forms handled individually in disconnected files',
    after: 'Integrated directly into the MIT-WPU ERP system',
  },
  {
    area: 'Sorting',
    before: 'Done by hand, slow and error-prone',
    after: 'Automatic segregation by class and ERP fields',
  },
  {
    area: 'Finding Top Entries',
    before: 'Depends on manually reading every single form',
    after: 'Top students and problem statements surfaced automatically',
  },
  {
    area: 'Effort to Start',
    before: 'A massive multi-week review exercise',
    after: 'One click from the coordinator dashboard',
  },
];

export const QUICKLENS_SCALE_ROWS = [
  {
    cohort: '5,000 students / year',
    formsPerStudent: '10 – 12 forms',
    annualVolume: '50,000 – 60,000 forms',
    manualEffort: '~3,000 hours (375 working days at 3 min/form)',
  },
  {
    cohort: '10,000 students / year',
    formsPerStudent: '10 – 12 forms',
    annualVolume: '100,000 – 120,000 forms',
    manualEffort: '~6,000 hours (750 working days at 3 min/form)',
  },
];

export const QUICKLENS_FAQS = [
  {
    question: 'What is QuickLens and where was it deployed?',
    answer:
      'QuickLens is SPANYX’s ERP-integrated AI form analysis system built for MIT World Peace University (MIT-WPU), Pune, supporting its five-day immersive Life Transformation Centre (LTC) programme at Boribel.',
  },
  {
    question: 'How many student forms does QuickLens handle each year?',
    answer:
      'The LTC programme serves 5,000 to 10,000 students annually, with each student submitting 10 to 12 reflection and feedback forms—resulting in 50,000 to 120,000 forms per year.',
  },
  {
    question: 'Why was ERP integration done before adding AI?',
    answer:
      'AI can only compare, group, and analyse information reliably when it reaches consistent, structured records. Integrating all forms into MIT-WPU’s ERP first linked every response to verified student and class records.',
  },
  {
    question: 'What does the one-click AI analysis output for coordinators?',
    answer:
      'With one click, QuickLens analyses the forms, segregates results by class and other ERP fields, surfaces standout student reflections and strong problem statements, and aggregates student recommendations for service improvements.',
  },
  {
    question: 'How does QuickLens ensure responsible and fair AI usage?',
    answer:
      'Access to student data is restricted by role, students are informed that AI assists in analysis, staff review shortlists before any recognition or decision, and regular audits check for fairness (including against shorter or simpler English answers) in alignment with India’s DPDP Act.',
  },
  {
    question: 'Can this same architecture be adapted for other universities or enterprises?',
    answer:
      'Yes. Any institution or enterprise handling high-volume qualitative forms—such as university feedback, training cohorts, employee surveys, or field inspections—can integrate forms into their ERP and run one-click AI analysis with SPANYX.',
  },
];
