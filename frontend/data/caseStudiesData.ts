export interface CaseStudySummary {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  summary: string;
  patentNote: string;
  href: string;
  domainTags: string[];
  highlights: Array<{ label: string; value: string }>;
}

export const CASE_STUDIES_LIST: CaseStudySummary[] = [
  {
    slug: 'mitra-ai',
    eyebrow: 'SPANYX AI INNOVATION · CASE STUDY',
    title: 'MitraAI — Multimodal AI Mental Wellness Intelligence System',
    subtitle: 'Multimodal AI Mental Wellness Intelligence with Real-Time Emotion Recognition',
    summary:
      'An advanced AI innovation combining computer vision, voice intelligence, emotion recognition, persistent memory, and predictive analytics to enable adaptive, context-aware human-AI interactions across global markets.',
    patentNote:
      'Published Indian patent application · Application No. 202621109227 A · Published 30 October 2026',
    href: '/case-studies/mitra-ai',
    domainTags: [
      'Multimodal AI',
      'Computer Vision',
      'Voice AI & NLP',
      'Persistent Memory',
      'Predictive Analytics',
      'Gesture Accessibility',
    ],
    highlights: [
      { label: 'Input Modalities', value: '4 Channels (Face, Voice, Text, Gesture)' },
      { label: 'Architecture', value: '7-Layer Multimodal Pipeline' },
      { label: 'Patent Application', value: '202621109227 A (Published)' },
      { label: 'Target Regions', value: 'USA, Saudi Arabia, UAE, UK, India' },
    ],
  },
];

export interface StickyTechPillar {
  id: string;
  step: string;
  title: string;
  summary: string;
  details: string[];
  visualTitle: string;
  visualCaption: string;
  diagramType: 'modalities' | 'camera' | 'memory' | 'forecast' | 'personality' | 'voice' | 'gesture';
}

export const MITRA_STICKY_TECH_PILLARS: StickyTechPillar[] = [
  {
    id: 'multimodal-intelligence',
    step: '01',
    title: 'Multimodal Affective-Inference Layer',
    summary:
      'Conventional chatbots rely only on typed words. MitraAI senses across four channels—facial cues, vocal tone, natural language, and hand gestures—and fuses them into a single unified emotional state.',
    details: [
      'Facial Input: With explicit user permission, computer vision extracts visual affective cues for Live Mood Analysis.',
      'Voice Input: Voice emotion recognition reads vocal cadence and acoustic tone alongside spoken words.',
      'Text Input: NLP interprets typed messages, stated feelings, and conversational context.',
      'Gesture Input: Camera-based hand tracking recognizes predefined gestures for non-verbal communication.',
    ],
    visualTitle: 'Four-Channel Multimodal Fusion',
    visualCaption:
      'Face, voice, text, and gesture signals converge into a unified affective-inference representation used by memory, forecasting, and response generation.',
    diagramType: 'modalities',
  },
  {
    id: 'intent-aware-camera',
    step: '02',
    title: 'Intent-Aware Camera Interaction & Consent',
    summary:
      'Not every interaction needs visual sensing. MitraAI keeps the camera off by default and activates visual input only when the conversation calls for it and the user grants explicit permission.',
    details: [
      'Context-triggered visual prompts when showing something, sharing a reaction face-to-face, or using gesture accessibility.',
      'Explicit opt-in gate before any camera stream begins.',
      'Seamless fallback to text or voice whenever the user declines camera access.',
      'Consent-first architecture aligned with global privacy expectations.',
    ],
    visualTitle: 'Permission-Gated Modality Routing',
    visualCaption:
      'Intent detection proposes visual sensing only when helpful; explicit consent controls camera activation.',
    diagramType: 'camera',
  },
  {
    id: 'persistent-memory',
    step: '03',
    title: 'Persistent Emotional Memory Subsystem',
    summary:
      'Stateless AI resets every session. MitraAI retains structured affective history across conversations so prior emotional context, recurring patterns, and longitudinal progress inform every new reply.',
    details: [
      'Cross-session context continuity across text, voice, and gesture interactions.',
      'Longitudinal emotional tracking and identification of recurring mood patterns.',
      'Daily and weekly emotional reporting and structured trend summaries.',
      'User-controlled consent, access, retention, and deletion safeguards for sensitive personal history.',
    ],
    visualTitle: 'Cross-Session Affective Timeline',
    visualCaption:
      'Each session feeds a longitudinal emotional memory store that informs future interactions and trend summaries.',
    diagramType: 'memory',
  },
  {
    id: 'predictive-intelligence',
    step: '04',
    title: 'Longitudinal Trajectory & Predictive Forecasting',
    summary:
      'Recognizing the present moment is useful; understanding direction of travel is actionable. MitraAI computes emotional trajectories from stored history to forecast near-term states.',
    details: [
      'Probability-based near-term emotional state forecasting from historical trajectories.',
      'Early stress and anxiety alert triggers delivered through the AI feedback system.',
      'Daily summaries and tailored activity suggestions aligned with observed mood patterns.',
      'Designed as decision-support signals—not a medical diagnosis or clinical crisis predictor.',
    ],
    visualTitle: 'Trajectory & Early-Alert Forecasting',
    visualCaption:
      'Illustrative trend line showing longitudinal mood trajectory and early stress-alert thresholds.',
    diagramType: 'forecast',
  },
  {
    id: 'adaptive-personality',
    step: '05',
    title: 'Rule-Based Adaptive Personality Engine',
    summary:
      'Generative AI produces fluent text, but emotionally sensitive applications require predictable guardrails. MitraAI separates language generation from explicit behavioural rules.',
    details: [
      'Configurable personality modes—such as structured Professional mode or relaxed Gen Z mode.',
      'Deterministic rules govern tone, communication style, conversational flow, and safety boundaries.',
      'Adaptive response generation composes replies strictly inside rule-engine constraints.',
      'Prevents tone drift across sensitive conversations while preserving personal warmth.',
    ],
    visualTitle: 'Constrained Response Architecture',
    visualCaption:
      'Rule-based tone, style, and safety boundaries wrap generative language output.',
    diagramType: 'personality',
  },
  {
    id: 'voice-and-mitragpt',
    step: '06',
    title: 'Voice AI, MitraGPT & Talk to Mitra',
    summary:
      'MitraGPT (multilingual chat) and Talk to Mitra (spoken voice AI) share one persistent emotional memory and one behavioural rule engine—delivering a unified experience whether users type or speak.',
    details: [
      'Multilingual conversational support engineered for diverse global user bases.',
      'Natural spoken conversational rhythm in Talk to Mitra for hands-free or voice-first engagement.',
      'Live Mood Analysis combining voice cadence and optional facial cues in real time.',
      'Shared memory state across chat and voice sessions with zero context loss.',
    ],
    visualTitle: 'Unified Chat & Voice Intelligence',
    visualCaption:
      'MitraGPT and Talk to Mitra operate on one shared memory and rule engine.',
    diagramType: 'voice',
  },
  {
    id: 'gesture-accessibility',
    step: '07',
    title: 'Gesture Accessibility & Gamified Hand Tracking',
    summary:
      'Voice-first and text-first tools exclude deaf and non-verbal users. MitraAI includes a dedicated gesture mode with temporal-consensus stabilization and a neon hand-tracking relaxation experience.',
    details: [
      'Camera-based hand tracking recognizes a defined gesture vocabulary (good, not okay, stressed, confused, need help).',
      'Temporal-consensus stabilization prevents false triggers from single-frame readings.',
      'Emotion-aware sentence generation converts recognized gestures into full conversational turns with on-screen confirmation.',
      'Neon hand-tracking interaction guides breathing and focus activities while feeding engagement patterns back to the AI.',
    ],
    visualTitle: 'Temporal-Consensus Gesture Pipeline',
    visualCaption:
      'Multi-frame gesture stabilization maps hand signals into verified conversational input.',
    diagramType: 'gesture',
  },
];

export const MITRA_ARCHITECTURE_LAYERS = [
  {
    layer: '1. Input Acquisition',
    responsibility: 'Captures face, voice, text, and gesture inputs subject to explicit user permission.',
    passesOn: 'Raw multimodal inputs',
  },
  {
    layer: '2. Input Processing',
    responsibility: 'Extracts affective cues and structured signals from each active modality.',
    passesOn: 'Per-modality affective signals',
  },
  {
    layer: '3. Affective Inference',
    responsibility: 'Fuses visual, vocal, textual, and gesture signals into a single emotional representation.',
    passesOn: 'Unified emotional state',
  },
  {
    layer: '4. Emotional Memory',
    responsibility: 'Retains longitudinal affective history across sessions with consent and deletion controls.',
    passesOn: 'Historical & current context',
  },
  {
    layer: '5. Trajectory & Forecasting',
    responsibility: 'Computes emotional trajectory and forecasts near-term stress or mood shifts.',
    passesOn: 'Trends, forecasts & early alerts',
  },
  {
    layer: '6. Personality Engine',
    responsibility: 'Applies deterministic tone, style, mode, and safety rules to every interaction.',
    passesOn: 'Behavioural constraints',
  },
  {
    layer: '7. Response Generation',
    responsibility: 'Composes adaptive text, voice, or visual responses within personality-engine rules.',
    passesOn: 'Personalised AI interaction',
  },
];

export const MITRA_COMPARISON_ROWS = [
  {
    category: 'Input Modalities',
    conventional: 'Primarily typed text',
    mitra: 'Face, voice, text, and hand gesture',
  },
  {
    category: 'Emotional Context',
    conventional: 'Inferred mainly from message wording',
    mitra: 'Cross-channel signals fused into one unified emotional state',
  },
  {
    category: 'Memory',
    conventional: 'Often limited to the current session',
    mitra: 'Persistent affective history retained across sessions',
  },
  {
    category: 'Response Adaptation',
    conventional: 'Prompt and conversation window only',
    mitra: 'Rule-based behavioural control over tone, style, and safety',
  },
  {
    category: 'Predictive Intelligence',
    conventional: 'Reactive to the immediate message',
    mitra: 'Longitudinal trajectory analysis and near-term forecasting',
  },
  {
    category: 'Accessibility',
    conventional: 'Relies on reading and typing',
    mitra: 'Dedicated gesture-based mode with temporal stabilization',
  },
  {
    category: 'Engagement',
    conventional: 'Text chat loop',
    mitra: 'Conversational chat, voice AI, and hand-tracking activities',
  },
];

export const MITRA_GLOBAL_MARKET_SOLUTIONS = [
  {
    region: 'United States',
    marketNeed: 'Telehealth engagement gaps, clinician workload, and enterprise employee wellbeing',
    solution:
      'Delivers structured check-ins between sessions, opt-in private employee wellness summaries, and voice-first accessibility for US digital health and SaaS platforms.',
  },
  {
    region: 'Saudi Arabia',
    marketNeed: 'Vision 2030 digital health initiatives, multilingual support, and youth wellness',
    solution:
      'Combines multilingual conversational AI (MitraGPT), voice interaction (Talk to Mitra), and rule-based cultural tone controls for universities and public wellness portals.',
  },
  {
    region: 'United Arab Emirates',
    marketNeed: 'Diverse expat workforce wellbeing, enterprise HR tech, and multilingual care',
    solution:
      'Provides privacy-respecting mood trend summaries and adaptive conversational support tailored for multinational teams and smart healthcare ecosystems in Dubai and Abu Dhabi.',
  },
  {
    region: 'United Kingdom',
    marketNeed: 'Waitlist support between clinical touchpoints and strict NHS/ICO data governance',
    solution:
      'Pairs consent-gated multimodal sensing with explicit retention controls and reflective check-ins designed around UK privacy and accessibility expectations.',
  },
  {
    region: 'Germany & Europe',
    marketNeed: 'Strict GDPR biometric compliance and inclusive digital accessibility standards',
    solution:
      'Enforces opt-in camera activation, explicit data deletion controls, and non-verbal gesture accessibility built for privacy-by-design European digital products.',
  },
  {
    region: 'Canada',
    marketNeed: 'Remote regional access, bilingual engagement, and university student support',
    solution:
      'Offers low-friction voice and text check-ins with longitudinal mood tracking that help distributed communities and campus wellness teams stay connected.',
  },
  {
    region: 'Australia',
    marketNeed: 'Regional telehealth continuity, workplace safety, and preventative check-ins',
    solution:
      'Supports remote and regional populations with voice-led conversational check-ins and early stress-trend alerts between scheduled professional consultations.',
  },
  {
    region: 'India',
    marketNeed: 'Multilingual scale, mobile-first voice access, and accessible student interfaces',
    solution:
      'Pairs multilingual voice AI, lightweight browser computer vision, and gesture-led communication modes for EdTech platforms, universities, and workforce programs.',
  },
];

export const MITRA_PATENT_DETAILS = [
  {
    detail: 'Title',
    info: 'Multimodal Artificial Intelligence-Based Mental Health Support System with Persistent Emotional Memory and Adaptive Therapeutic Interaction',
  },
  { detail: 'Application Number', info: '202621109227 A' },
  { detail: 'Country', info: 'India (Official Journal of the Patent Office, Issue No. 44/2026)' },
  { detail: 'Filing Date', info: '11 September 2026' },
  { detail: 'Publication Date', info: '30 October 2026' },
];

export const MITRA_ENGINEERING_DOMAINS = [
  {
    domain: 'Artificial Intelligence',
    capabilities: 'Multimodal affective inference, generative conversational AI, and predictive analytics',
  },
  {
    domain: 'Computer Vision',
    capabilities: 'Permission-gated facial expression analysis, hand tracking, and gesture stabilization',
  },
  {
    domain: 'Intelligent Interaction',
    capabilities: 'Voice AI (Talk to Mitra), NLP (MitraGPT), adaptive responses, and persistent memory',
  },
  {
    domain: 'Data Intelligence',
    capabilities: 'Emotional pattern analysis, longitudinal trajectory tracking, and near-term forecasting',
  },
  {
    domain: 'Accessibility',
    capabilities: 'Gesture-led communication interfaces and non-verbal sentence generation',
  },
];

export const MITRA_FAQS = [
  {
    question: 'What is MitraAI?',
    answer:
      'MitraAI is a multimodal AI mental wellness system that interprets facial, voice, text, and gesture inputs, retains emotional context across sessions, and adapts its responses. SPANYX presents it as part of its AI innovation portfolio.',
  },
  {
    question: 'What is multimodal emotion recognition?',
    answer:
      'It is the estimation of emotional signals from more than one input, such as facial expression, voice, and language. MitraAI fuses these into a unified emotional state. The result is an estimate, not a certain reading of how someone feels.',
  },
  {
    question: 'Does MitraAI turn on the camera by itself?',
    answer:
      'No camera access occurs without explicit user permission. The interaction concept lets the AI recognize when visual input would help and ask first, while users can always continue with text or voice.',
  },
  {
    question: 'How is persistent emotional memory different from chat history?',
    answer:
      'Chat history is a raw record of messages. Persistent emotional memory retains structured affective context across sessions so that longitudinal patterns and trends can inform later responses.',
  },
  {
    question: 'Can MitraAI predict mental health conditions?',
    answer:
      'No. It forecasts near-term emotional states from past interactions and can issue early stress and anxiety alerts. It does not diagnose medical or mental health conditions.',
  },
  {
    question: 'How does the personality engine work?',
    answer:
      'Explicit deterministic rules control tone, style, communication flow, and safety boundaries, while adaptive response generation composes replies strictly within those limits.',
  },
  {
    question: 'Can deaf or non-verbal people use MitraAI?',
    answer:
      'Yes. A dedicated gesture accessibility mode supports communication through predefined hand gestures with temporal-consensus stabilization and visual confirmation. It is a defined gesture vocabulary, not a full sign language translator.',
  },
  {
    question: 'Is MitraAI patented?',
    answer:
      'A patent application for the invention (Application No. 202621109227 A) was published in India on 30 October 2026. A published patent application is not a granted patent.',
  },
  {
    question: 'Is MitraAI a replacement for therapy?',
    answer:
      'No. It is not a medical device or an emergency service and does not replace qualified professional care.',
  },
  {
    question: 'Can SPANYX build multimodal AI systems for businesses?',
    answer:
      'Yes. SPANYX offers custom AI engineering services, including multimodal AI architectures, AI agents, voice AI, and custom LLM tools tailored to enterprise requirements and compliance needs.',
  },
];
