export interface AirbornePillar {
  id: string;
  title: string;
  summary: string;
  details: string[];
  mockupType: 'ask' | 'understand' | 'act' | 'refine' | 'everyday';
}

export const AIRBORNE_STICKY_PILLARS: AirbornePillar[] = [
  {
    id: 'airborne-ask',
    title: 'Voice & Plain-Language Input',
    summary:
      'Speak or type what you want in everyday language—whether drafting an email, building a simple web page, or automating a file task—with no commands to memorise.',
    details: [
      'Voice and text input built for people who think faster than they type.',
      'One unified place to ask whether the job is a message, a file, or a script.',
      'Beginner-friendly first screen with zero crowded toolbars or hidden menus.',
      'Works across both Mac and Windows workflows seamlessly.',
    ],
    mockupType: 'ask',
  },
  {
    id: 'airborne-understand',
    title: 'Working-Backwards Intent Planner',
    summary:
      'Airborne breaks every plain-language request into clear execution steps, bridging what the user asked for with the exact actions needed underneath.',
    details: [
      'Interprets spoken or typed intent without requiring technical terminology.',
      'Translates high-level goals into transparent, step-by-step action plans.',
      'Asks a clarifying follow-up question when a short prompt could mean several things.',
      'Maps actions cleanly across Mac and Windows system behaviors.',
    ],
    mockupType: 'understand',
  },
  {
    id: 'airborne-act',
    title: 'Desktop Task & Code Execution',
    summary:
      'From writing Python photo-renaming scripts and fixing assignment errors to generating a starter landing page, Airborne gets straight to work on your computer.',
    details: [
      'Generates working code and explains errors in plain language.',
      'Creates ready-to-review landing pages, client messages, and utility scripts.',
      'Keeps scattered work in one flow instead of jumping between browser, folders, and editors.',
      'Optimized for efficiency so ongoing usage stays affordable.',
    ],
    mockupType: 'act',
  },
  {
    id: 'airborne-refine',
    title: 'Review, Refine & User Control',
    summary:
      'The user stays in charge at every step. Airborne presents results clearly so you can check, edit, refine in plain words, or reject before any sensitive action runs.',
    details: [
      'Ask for adjustments in plain language without rewriting from scratch.',
      'Transparent visibility into what files or screens are accessed and why.',
      'Built-in review step before sending emails, running scripts, or deleting files.',
      'Prevents silent mistakes in generated text or code.',
    ],
    mockupType: 'refine',
  },
  {
    id: 'airborne-everyday',
    title: 'Accessible Across Everyday Roles',
    summary:
      'Designed as an affordable OpenAI Skydive alternative for students, founders, small business owners, and non-typists who prefer asking over clicking through menus.',
    details: [
      'Lower-cost architecture built within reach of students and solo builders.',
      'Built natively for both macOS and Windows environments.',
      'Handles everyday tasks from festival offers to debugging code.',
      'Roadmapped expansion for deeper multi-step reliability and Indian languages.',
    ],
    mockupType: 'everyday',
  },
];

export const AIRBORNE_SCENARIOS = [
  {
    role: 'The Shop Owner',
    situation: 'Needs to send a festival offer to regular customers but finds writing slow.',
    prompt: '"Write a short, friendly Diwali offer message for my customers. 20% off this week."',
    outcome: 'A ready draft to check, adjust, and send.',
  },
  {
    role: 'The Student',
    situation: 'Has an assignment program that keeps failing and does not understand the error.',
    prompt: '"Tell me why this code fails, explain it simply and fix it."',
    outcome: 'A plain explanation with corrected code to study.',
  },
  {
    role: 'The Founder',
    situation: 'Wants a first landing page without hiring anyone for a rough version.',
    prompt: '"Build a one page website for my app with a headline, three features and a signup button."',
    outcome: 'A starting page that can be refined by asking.',
  },
  {
    role: 'Non-Typists & Beginners',
    situation: 'Typing long instructions and navigating unfamiliar menus slows down daily tasks.',
    prompt: '"Write a Python script that renames all the photos in this folder by date."',
    outcome: 'Speak or ask in plain words and review the working result.',
  },
];

export const AIRBORNE_COMPARISON_ROWS = [
  {
    aspect: 'Input',
    skydive: 'Voice and text',
    airborne: 'Voice and text',
  },
  {
    aspect: 'Platforms',
    skydive: 'Mac and Windows',
    airborne: 'Mac and Windows',
  },
  {
    aspect: 'Cost',
    skydive: 'ChatGPT Pro from $100/mo (₹10,699/mo in India) or Business Premium; EEA/UK/CH excluded',
    airborne: 'Engineered as a lower-cost option for students, freelancers, and small teams',
  },
  {
    aspect: 'Main Idea',
    skydive: 'Computer control inside ChatGPT',
    airborne: 'An easy, affordable AI desktop agent for everyday users and builders',
  },
];

export const AIRBORNE_CHALLENGES_SOLVED = [
  {
    challenge: 'Unclear Requests',
    why: 'A short prompt can mean several things.',
    direction: 'Ask a follow-up question before acting.',
  },
  {
    challenge: 'Mistakes in Output',
    why: 'AI can write wrong text or broken code.',
    direction: 'Make review and correction easy.',
  },
  {
    challenge: 'Privacy',
    why: 'An agent may touch personal files or screens.',
    direction: 'Be open about what is accessed and why.',
  },
  {
    challenge: 'Two Platforms',
    why: 'Mac and Windows behave differently.',
    direction: 'Test each workflow on both operating systems.',
  },
  {
    challenge: 'Running Cost',
    why: 'AI usage costs money for every task.',
    direction: 'Keep tasks efficient so the price stays low.',
  },
];

export const AIRBORNE_FAQS = [
  {
    question: 'Is there a cheaper alternative to OpenAI Skydive?',
    answer:
      'Yes. Airborne is engineered as a lower-cost AI desktop agent option for controlling everyday computer tasks and writing code with plain-language prompts.',
  },
  {
    question: 'Does Airborne work on Windows and Mac?',
    answer:
      'Yes. Airborne is designed and tested for both macOS and Windows workflows.',
  },
  {
    question: 'Do I need to know coding to use Airborne?',
    answer:
      'No. You describe what you want in plain language. If Airborne generates code for you, always review and test it before relying on it.',
  },
  {
    question: 'Is Airborne part of OpenAI or ChatGPT?',
    answer:
      'No. Airborne is an independent product engineered by SPANYX and is not affiliated with or endorsed by OpenAI.',
  },
  {
    question: 'Can I use Airborne without typing?',
    answer:
      'Yes. Airborne is designed so you can speak your request naturally instead of typing long instructions or learning menus.',
  },
  {
    question: 'Can Airborne write and fix code?',
    answer:
      'Yes. Describe what you need or paste an error, and Airborne generates or explains the fix so you can review and test it before using.',
  },
];
