'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import DynamicIslandNav from '@/components/DynamicIslandNav';
import SdpMobileMenuButton from '@/components/SdpMobileMenuButton';
import Footer from '@/components/Footer';
import WhatsAppCtaButton from '@/components/WhatsAppCtaButton';
import RelatedBlogsSection from '@/components/RelatedBlogsSection';
import HomeCaseStudiesShowcase from '@/components/HomeCaseStudiesShowcase';
import ContactOverlay, { ContactOverlayHandle } from '@/components/ContactOverlay';
import { INDUSTRIES_SUMMARY } from '@/data/industriesSummary';

const CHATBOT_CAPABILITIES = [
  {
    id: 'consulting',
    title: 'AI Chatbot Consulting & Discovery',
    desc: 'We audit your customer support transcripts, sales funnels, and escalation paths to design a conversational AI roadmap with measurable ticket-deflection and conversion targets.',
    deliverables: ['Intent & Funnel Audit', 'Channel & Latency Plan', 'ROI & Token Budgeting'],
  },
  {
    id: 'custom-dev',
    title: 'Custom AI Chatbot Development',
    desc: 'Purpose-built conversational assistants grounded in your verified documentation, pricing rules, and APIs—eliminating rigid decision trees and generic third-party widgets.',
    deliverables: ['Streaming Chat UI', 'Grounded RAG Pipeline', 'Deterministic Tool Calls'],
  },
  {
    id: 'architecture',
    title: 'Chatbot Architecture & RAG Systems',
    desc: 'Hybrid vector and keyword retrieval paired with strict tenant-level permissions so every response cites verified company records with zero cross-account data leakage.',
    deliverables: ['Hybrid Vector + SQL Search', 'Role-Scoped Access', 'Citation Verification'],
  },
  {
    id: 'ux-design',
    title: 'Conversation Flow & UX Design',
    desc: 'Natural multi-turn dialogue design with structured quick-replies, inline form collection, fallback handling, and smooth warm handoff to live human agents.',
    deliverables: ['Multi-Turn Dialogue Flows', 'Smart Escalation Rules', 'Rich Card & Form UI'],
  },
  {
    id: 'integrations',
    title: 'CRM, ERP & WhatsApp Integration',
    desc: 'Connect your chatbot directly to WhatsApp Business API, Salesforce, HubSpot, Zoho, SAP, Tally, and booking calendars via typed webhooks and REST/GraphQL APIs.',
    deliverables: ['WhatsApp & Web Sync', 'Live CRM Lead Capture', 'Order & Ticket Lookup'],
  },
  {
    id: 'lead-gen',
    title: 'Lead Generation & Commerce Bots',
    desc: 'Qualify inbound prospects in real time, recommend products from live inventory, recover abandoned carts, and schedule sales calls directly inside chat.',
    deliverables: ['Automated Lead Scoring', 'Calendar Auto-Booking', 'Catalog & Cart Sync'],
  },
  {
    id: 'enterprise',
    title: 'Enterprise Internal Chatbots',
    desc: 'Secure internal assistants for HR, IT helpdesks, and operations teams that answer policy questions and trigger approved workflows inside Slack, Teams, or internal portals.',
    deliverables: ['SSO & Audit Logging', 'Policy & SOP Retrieval', 'Ticket Auto-Triage'],
  },
  {
    id: 'voice',
    title: 'Voice & Multilingual Assistants',
    desc: 'Low-latency speech-to-text and multilingual NLU supporting English, Hindi, Arabic, and global languages across web, mobile apps, and telephony.',
    deliverables: ['Whisper Speech Pipeline', 'Multilingual NLU', 'Real-Time Audio Streaming'],
  },
  {
    id: 'support',
    title: '24/7 Monitoring & Optimization',
    desc: 'Continuous telemetry tracking containment rates, fallback triggers, CSAT scores, and automated prompt/model regression testing after launch.',
    deliverables: ['Containment Telemetry', 'Automated Eval Suites', 'Ongoing Prompt Tuning'],
  },
];

const CHATBOT_PILLARS = [
  {
    tag: 'Memory & Grounding',
    title: 'Contextual AI Engines',
    desc: 'Maintain long-horizon conversation memory across multi-turn sessions while pulling live answers strictly from your approved knowledge base and database records.',
    points: ['Multi-turn session state', 'Hybrid vector + SQL lookup', 'Inline source citations', 'Zero policy drift'],
    image: '/images/ai-chatbot/contextual-ai-engines-banner_eRxF.webp',
  },
  {
    tag: 'Real-Time Speech',
    title: 'Voice Recognition & Conversational AI',
    desc: 'Process natural spoken queries accurately in real time—enabling hands-free customer support, appointment booking, and voice-driven mobile workflows.',
    points: ['Whisper ASR streaming', 'Sub-second TTS replies', 'Noise-resilient capture', 'Telephony & WebRTC ready'],
    image: '/images/ai-chatbot/voice-recognition-conversational-banner_eRxF.webp',
  },
  {
    tag: 'Visual & Document AI',
    title: 'Computer Vision & Multimodal Chat',
    desc: 'Allow users to upload PDFs, invoices, product photos, or IDs directly inside chat for instant OCR extraction, visual inspection, and structured CRM entry.',
    points: ['PDF & invoice OCR', 'Product photo matching', 'ID & KYC verification', 'Structured JSON extraction'],
    image: '/images/ai-chatbot/computer-vision-banner-1_eRxF.webp',
  },
  {
    tag: 'Reasoning Core',
    title: 'Large Language Models (LLMs)',
    desc: 'Orchestrate frontier and open-weight LLMs with structured JSON outputs, low-latency streaming, and fallback routing tuned for accuracy and cost control.',
    points: ['Deterministic tool calling', 'Token-streamed responses', 'Tiered model routing', 'Strict schema validation'],
    image: '/images/ai-chatbot/large-language-models-banner_eRxF.webp',
  },
  {
    tag: 'Intent & Entities',
    title: 'Natural Language Processing (NLP & NLU)',
    desc: 'Accurately parse user intent, named entities, slang, and compound requests so conversations feel natural rather than brittle keyword matching.',
    points: ['Compound intent parsing', 'Domain entity extraction', 'Typo & slang tolerance', 'Disambiguation prompts'],
    image: '/images/ai-chatbot/natural-language-processing-banner_eRxF.webp',
  },
  {
    tag: 'Continuous Learning',
    title: 'Machine Learning & Adaptive Routing',
    desc: 'Continuously improve intent classification, lead scoring, and ticket prioritization using historical resolution outcomes and agent feedback.',
    points: ['Automated lead scoring', 'Priority queue routing', 'Outcome feedback loops', 'Drop-off prediction'],
    image: '/images/ai-chatbot/machine-learning-banner1_eRxF.webp',
  },
  {
    tag: 'Structured Context',
    title: 'Knowledge Graphs & Semantic RAG',
    desc: 'Connect structured product hierarchies, policy dependencies, and entity relationships so chatbots answer complex multi-hop questions reliably.',
    points: ['Entity relationship mapping', 'Multi-hop policy queries', 'Catalog compatibility', 'Role-scoped permissions'],
    image: '/images/ai-chatbot/knowledge-graphs-banner_eRxF.webp',
  },
  {
    tag: 'Global Reach',
    title: 'Multilingual AI Models',
    desc: 'Detect user language automatically and respond fluently across English, Hindi, Arabic, and European languages with consistent brand tone.',
    points: ['Auto language detection', 'Code-mixed query support', 'Localized tone control', 'Agent live translation'],
    image: '/images/ai-chatbot/multilingual-ai-model-banner_eRxF.webp',
  },
  {
    tag: 'Alignment & Tone',
    title: 'Reinforcement Learning (RLHF)',
    desc: 'Align chatbot tone, escalation judgment, and domain-specific phrasing through structured human-in-the-loop review and reward tuning.',
    points: ['Brand-voice alignment', 'Escalation calibration', 'Golden-set regression', 'Human reviewer loop'],
    image: '/images/ai-chatbot/reinforcement-learning-banner_eRxF.webp',
  },
  {
    tag: 'Live Escalation',
    title: 'Sentiment & Emotion Analysis',
    desc: 'Detect frustration, urgency, or high-intent buying signals in real time to trigger priority routing or immediate live-agent escalation.',
    points: ['Real-time urgency flags', 'Warm agent handoff', 'AI transcript summary', 'CSAT trend tracking'],
    image: '/images/ai-chatbot/sentiment-analysis-banner-1_eRxF.webp',
  },
];

const CHATBOT_SOLUTIONS = [
  {
    num: '01',
    title: 'Customer Support & Ticket Deflection Bots',
    desc: 'Resolve repetitive billing, order-status, and troubleshooting inquiries 24/7 with verified help-center citations and instant escalation when human judgment is needed.',
  },
  {
    num: '02',
    title: 'Lead Qualification & Sales Assistants',
    desc: 'Engage website and WhatsApp visitors immediately, qualify budget and timeline naturally, book calendar slots, and sync structured lead profiles straight into your CRM.',
  },
  {
    num: '03',
    title: 'WhatsApp & Omnichannel Assistants',
    desc: 'Deliver one consistent conversational experience across web chat, WhatsApp Business, Instagram, and mobile apps backed by a single unified context store.',
  },
  {
    num: '04',
    title: 'Transactional & Payment-Enabled Bots',
    desc: 'Let authenticated customers check invoices, renew subscriptions, trigger refunds, or complete guided checkout flows securely inside chat.',
  },
  {
    num: '05',
    title: 'Healthcare Triage & Appointment Bots',
    desc: 'Guide patients through symptom intake, doctor availability, lab-report status, and rescheduling with privacy-first data handling and clinical escalation rules.',
  },
  {
    num: '06',
    title: 'FinTech & Banking Self-Service Assistants',
    desc: 'Automate KYC status checks, loan-eligibility pre-screening, statement requests, and card-dispute intake inside authenticated, audit-logged sessions.',
  },
  {
    num: '07',
    title: 'HR & Internal IT Helpdesk Copilots',
    desc: 'Answer employee leave, payroll, and onboarding questions from internal handbooks while automatically creating and routing IT access tickets in Jira or ServiceNow.',
  },
  {
    num: '08',
    title: 'E-Commerce Shopping & Order Concierges',
    desc: 'Help shoppers compare products, check sizing or stock availability, recover abandoned carts, and track deliveries directly inside chat.',
  },
  {
    num: '09',
    title: 'Multilingual & Real-Time Translation Bots',
    desc: 'Support global customers and distributed teams with instant language detection, localized responses, and live agent-to-customer message translation.',
  },
  {
    num: '10',
    title: 'Real Estate & Hospitality Booking Bots',
    desc: 'Qualify property buyers, share floor plans, schedule site visits, or handle hotel reservation inquiries across time zones without manual staffing.',
  },
];

const CHATBOT_MODELS = [
  { name: 'Anthropic Claude', color: '#D97757', badgeText: 'CL' },
  { name: 'Google Gemini', color: '#4285F4', badgeText: 'GM' },
  { name: 'Meta Llama 3', color: '#0081FB', badgeText: 'LM' },
  { name: 'Mistral AI', color: '#F97316', badgeText: 'MS' },
  { name: 'Google Gemma', color: '#38BDF8', badgeText: 'GE' },
  { name: 'OpenAI Whisper', color: '#10A37F', badgeText: 'WH' },
  { name: 'LangChain Agents', color: '#22C55E', badgeText: 'LC' },
  { name: 'Microsoft AutoGen', color: '#0EA5E9', badgeText: 'AG' },
  { name: 'BERT & RoBERTa', color: '#F59E0B', badgeText: 'BR' },
  { name: 'Google T5 / FLAN', color: '#8B5CF6', badgeText: 'T5' },
  { name: 'Phi-2', color: '#06B6D4', badgeText: 'P2' },
  { name: 'XLM-RoBERTa', color: '#EC4899', badgeText: 'XL' },
];

function ModelColorIcon({ name, color, badgeText }: { name: string; color: string; badgeText: string }) {
  if (name === 'Anthropic Claude') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'Google Gemini' || name === 'Google Gemma') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" fill={color} />
      </svg>
    );
  }
  if (name === 'Meta Llama 3') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7.5 16.5C5.2 16.5 3.5 14.7 3.5 12C3.5 9.3 5.2 7.5 7.5 7.5C9.6 7.5 11 9.5 12 12C13 14.5 14.4 16.5 16.5 16.5C18.8 16.5 20.5 14.7 20.5 12C20.5 9.3 18.8 7.5 16.5 7.5C14.4 7.5 13 9.5 12 12C11 14.5 9.6 16.5 7.5 16.5Z" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'Mistral AI') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="4" height="4" fill="#FACC15" />
        <rect x="17" y="4" width="4" height="4" fill="#FACC15" />
        <rect x="3" y="8" width="8" height="4" fill="#FB923C" />
        <rect x="13" y="8" width="8" height="4" fill="#FB923C" />
        <rect x="3" y="12" width="18" height="4" fill="#F97316" />
        <rect x="3" y="16" width="4" height="4" fill="#EF4444" />
        <rect x="10" y="16" width="4" height="4" fill="#EF4444" />
        <rect x="17" y="16" width="4" height="4" fill="#EF4444" />
      </svg>
    );
  }
  if (name === 'OpenAI Whisper') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 12V12M8 8V16M12 4V20M16 7V17M20 10V14" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'LangChain Agents') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="7" width="8" height="10" rx="2" stroke={color} strokeWidth="2.2" />
        <rect x="13" y="7" width="8" height="10" rx="2" stroke={color} strokeWidth="2.2" />
        <path d="M9 12H15" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'Microsoft AutoGen') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" fill="#F25022" />
        <rect x="13" y="3" width="8" height="8" fill="#7FBA00" />
        <rect x="3" y="13" width="8" height="8" fill="#00A4EF" />
        <rect x="13" y="13" width="8" height="8" fill="#FFB900" />
      </svg>
    );
  }
  return (
    <span
      style={{
        fontSize: '14px',
        fontWeight: 800,
        letterSpacing: '0.04em',
        color,
        fontFamily: 'var(--font-mono, monospace)',
      }}
    >
      {badgeText}
    </span>
  );
}

const CHATBOT_STACK_TABS = [
  {
    id: 'frontend',
    label: 'Frontend & Chat UI',
    items: [
      { name: 'React', icon: '/images/ai-chatbot/react-tech-new-logo_eRxF.svg' },
      { name: 'Next.js', icon: '/images/ai-chatbot/next-js-tech_eRxF.svg' },
      { name: 'TypeScript', icon: '/images/ai-chatbot/typescript-tech-new-logo_eRxF.svg' },
      { name: 'Vue.js', icon: '/images/ai-chatbot/vuejs-tech-new-logo_eRxF.svg' },
      { name: 'Angular', icon: '/images/ai-chatbot/angular-tech-new-logo_eRxF.svg' },
      { name: 'Svelte', icon: '/images/ai-chatbot/svelte-tech_eRxF.svg' },
      { name: 'Tailwind CSS', icon: '/images/ai-chatbot/tailwind-css-tech-new-logo_eRxF.svg' },
      { name: 'Zustand', icon: '/images/ai-chatbot/zustand-tech_eRxF.svg' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Real-Time APIs',
    items: [
      { name: 'Python', icon: '/images/ai-chatbot/python-tech-new-icon-1_eRxF.svg' },
      { name: 'FastAPI', icon: '/images/ai-chatbot/fast-api-tech-new-logo_eRxF.svg' },
      { name: 'Node.js', icon: '/images/ai-chatbot/node-js-tech-new-logo_eRxF.svg' },
      { name: 'Express.js', icon: '/images/ai-chatbot/express-js-tech-new-logo_eRxF.svg' },
      { name: 'Go', icon: '/images/ai-chatbot/go-tech-new-logo_eRxF.svg' },
      { name: 'WebSockets', icon: '/images/ai-chatbot/websockets-tech-new-logo_eRxF.svg' },
      { name: 'GraphQL', icon: '/images/ai-chatbot/graphql-tech-new-logo_eRxF.svg' },
      { name: 'gRPC', icon: '/images/ai-chatbot/grpc-tech-new-logo_eRxF.svg' },
    ],
  },
  {
    id: 'integrations',
    label: 'CRM, ERP & Messaging',
    items: [
      { name: 'Twilio API', icon: '/images/ai-chatbot/twilio-api-tech_eRxF.svg' },
      { name: 'Salesforce', icon: '/images/ai-chatbot/salesforce-tech-new-icon_eRxF.svg' },
      { name: 'SAP', icon: '/images/ai-chatbot/sap-tech-1_eRxF.svg' },
      { name: 'ServiceNow', icon: '/images/ai-chatbot/servicenow-green-tech_eRxF.svg' },
      { name: 'Stripe API', icon: '/images/ai-chatbot/stripe-api-tech_eRxF.svg' },
      { name: 'Apache Kafka', icon: '/images/ai-chatbot/apache-kafka-tech-new-icon_eRxF.svg' },
      { name: 'REST APIs', icon: '/images/ai-chatbot/rest-api-tech-new-logo_eRxF.svg' },
      { name: 'OpenAPI', icon: '/images/ai-chatbot/openapi-swagger-tech_eRxF.svg' },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI Frameworks & Fine-Tuning',
    items: [
      { name: 'OpenAI API', icon: '/images/ai-chatbot/openai-api-tech-new-logo_eRxF.svg' },
      { name: 'Anthropic API', icon: '/images/ai-chatbot/anthropic-api-tech_eRxF.svg' },
      { name: 'LangChain', icon: '/images/ai-chatbot/langchain-tech-new-logo_eRxF.svg' },
      { name: 'Hugging Face', icon: '/images/ai-chatbot/hugging-face-transformers-tech-new-logo_eRxF.svg' },
      { name: 'PyTorch', icon: '/images/ai-chatbot/pytorch-tech-new-logo_eRxF.svg' },
      { name: 'TensorFlow', icon: '/images/ai-chatbot/tensorflow-tech-new-logo_eRxF.svg' },
      { name: 'LoRA / PEFT', icon: '/images/ai-chatbot/peft-tech-new-logo_eRxF.svg' },
      { name: 'MLflow', icon: '/images/ai-chatbot/mlflow-tech-new-logo_eRxF.svg' },
    ],
  },
  {
    id: 'vector-db',
    label: 'Vector Databases & Cache',
    items: [
      { name: 'Weaviate', icon: '/images/ai-chatbot/weaviate-tech-new-logo_eRxF.svg' },
      { name: 'Pinecone', icon: '/images/ai-chatbot/pinecone-tech-new-logo_eRxF.svg' },
      { name: 'Qdrant', icon: '/images/ai-chatbot/qdrant-tech_eRxF.svg' },
      { name: 'Milvus', icon: '/images/ai-chatbot/milvus-tech-new-logo_eRxF.svg' },
      { name: 'FAISS', icon: '/images/ai-chatbot/faiss-tech_eRxF.svg' },
      { name: 'OpenSearch', icon: '/images/ai-chatbot/opensearch-tech_eRxF.svg' },
      { name: 'MongoDB Atlas', icon: '/images/ai-chatbot/mongo-db-cluster-tech-icon_eRxF.svg' },
      { name: 'Redis', icon: '/images/ai-chatbot/redis-tech-new-icon_eRxF.svg' },
    ],
  },
  {
    id: 'cloud-devops',
    label: 'Cloud, DevOps & Observability',
    items: [
      { name: 'Google Vertex AI', icon: '/images/ai-chatbot/gcp-vertex-ai-tech-new-logo_eRxF.svg' },
      { name: 'Kubernetes', icon: '/images/ai-chatbot/kubernetes-tech-new-logo_eRxF.svg' },
      { name: 'Terraform', icon: '/images/ai-chatbot/terraform-tech-new-logo_eRxF.svg' },
      { name: 'GitHub Actions', icon: '/images/ai-chatbot/github-actions-tech-icon_eRxF.svg' },
      { name: 'Prometheus', icon: '/images/ai-chatbot/prometheus-tech-new-logo_eRxF.svg' },
      { name: 'Grafana', icon: '/images/ai-chatbot/grafana-tech-new-logo_eRxF.svg' },
      { name: 'OpenTelemetry', icon: '/images/ai-chatbot/opentelemetry-tech_eRxF.svg' },
      { name: 'Sentry', icon: '/images/ai-chatbot/sentry-tech-1_eRxF.svg' },
    ],
  },
  {
    id: 'security',
    label: 'Security & Access Control',
    items: [
      { name: 'AES-256 Encryption', icon: '/images/ai-chatbot/aes-256-encryption-tech_eRxF.svg' },
      { name: 'OAuth 2.0', icon: '/images/ai-chatbot/oauth-tech-new-logo_eRxF.svg' },
      { name: 'OpenID Connect', icon: '/images/ai-chatbot/openid-connect-tech_eRxF.svg' },
      { name: 'SAML 2.0 SSO', icon: '/images/ai-chatbot/saml2-tech_eRxF.svg' },
      { name: 'JWT Auth', icon: '/images/ai-chatbot/jwt-authentication-tech_eRxF.svg' },
      { name: 'RBAC', icon: '/images/ai-chatbot/rbac-tech_eRxF.svg' },
      { name: 'ABAC', icon: '/images/ai-chatbot/abac-tech_eRxF.svg' },
      { name: 'SSL / TLS', icon: '/images/ai-chatbot/ssl-tls-tech-new-logo_eRxF.svg' },
    ],
  },
];

const WHY_SPANYX_CHATBOT = [
  {
    title: 'Cloud-Native VPC Deployment',
    desc: 'Deploy inside your own AWS, Azure, or GCP VPC with full data residency and zero third-party model training on your transcripts.',
    icon: '/images/ai-chatbot/cloud-native_eRxF.svg',
  },
  {
    title: 'Compliance-Ready Guardrails',
    desc: 'Built-in PII masking, role-based retrieval filters, and deterministic JSON tool validation from day one.',
    icon: '/images/ai-chatbot/compliance-ready_eRxF.svg',
  },
  {
    title: 'Secure ERP & CRM Integrations',
    desc: 'Connect directly to Salesforce, HubSpot, Zoho, SAP, Odoo, and custom REST/GraphQL backends with OAuth 2.0 and webhook signing.',
    icon: '/images/ai-chatbot/secure-integrations_eRxF.svg',
  },
  {
    title: 'Omnichannel Continuity',
    desc: 'Run one unified conversational brain across Web Chat, WhatsApp Business, iOS, Android, Slack, and Microsoft Teams.',
    icon: '/images/ai-chatbot/omnichannel-deployment_eRxF.svg',
  },
  {
    title: 'Direct Senior Engineering',
    desc: 'Work directly with the full-stack and AI engineers building your RAG pipelines, UI widgets, and evaluation harnesses.',
    icon: '/images/ai-chatbot/product-development-engineering_eRxF.svg',
  },
  {
    title: 'Domain-Specific Accuracy',
    desc: 'Every chatbot is benchmarked against golden test sets derived from your real support tickets and product catalogs before launch.',
    icon: '/images/ai-chatbot/domain_eRxF.svg',
  },
];

const CHATBOT_LIFECYCLE = [
  {
    step: '01',
    title: 'Use-Case & Channel Scoping',
    desc: 'We audit historical support transcripts and sales funnels to define exact containment, accuracy, and escalation metrics.',
  },
  {
    step: '02',
    title: 'Knowledge & API Grounding',
    desc: 'We structure your docs, FAQs, and live CRM/ERP endpoints into clean retrieval indexes with strict permission filters.',
  },
  {
    step: '03',
    title: 'Dialogue & Guardrail Engineering',
    desc: 'We build multi-turn state machines, JSON tool schemas, PII redaction, and hallucination checks before UI polish.',
  },
  {
    step: '04',
    title: 'Omnichannel UI & CRM Integration',
    desc: 'We embed the assistant across your website, WhatsApp, and mobile apps with live agent-handoff and CRM webhooks.',
  },
  {
    step: '05',
    title: 'Automated Evaluation & QA',
    desc: 'We run adversarial prompt-injection tests and golden-dataset accuracy benchmarks across hundreds of real queries.',
  },
  {
    step: '06',
    title: 'Launch & Continuous Tuning',
    desc: 'Post-launch analytics track resolution rates, drop-off points, and token spend so accuracy improves every week.',
  },
];

const CHATBOT_FAQS = [
  {
    q: 'How is an enterprise AI chatbot different from a rule-based bot?',
    a: 'Rule-based bots break whenever a user phrases a question unexpectedly. Our LLM + RAG chatbots understand natural intent, maintain multi-turn context, query live APIs, and cite verified company data—while still enforcing deterministic guardrails for actions like refunds or bookings.',
  },
  {
    q: 'Can the chatbot integrate with WhatsApp, Salesforce, HubSpot, or our ERP?',
    a: 'Yes. We connect directly with WhatsApp Business API, HubSpot, Salesforce, Zoho, Freshdesk, Odoo, SAP, and custom REST/GraphQL backends so leads, tickets, order lookups, and conversation transcripts sync automatically.',
  },
  {
    q: 'How do you stop the chatbot from hallucinating or making up answers?',
    a: 'We enforce strict retrieval grounding (hybrid vector + keyword search), confidence thresholds, and system-level schema checks. If a query falls outside verified documentation, the bot cleanly hands off to a human agent instead of guessing.',
  },
  {
    q: 'Can a human support or sales agent take over the conversation anytime?',
    a: 'Yes. Our chatbots support instant human handoff triggered by user request, negative sentiment detection, or high-value lead scoring rules—passing an AI-generated summary and full transcript directly to your live support desk.',
  },
  {
    q: 'How long does it take to build and launch a custom AI chatbot?',
    a: 'A focused web + knowledge-base assistant typically launches in 3–4 weeks. Omnichannel deployments with WhatsApp, live ERP/CRM tool calling, and multilingual voice support usually take 6–10 weeks.',
  },
  {
    q: 'Which languages and voice capabilities can the chatbot support?',
    a: 'We build multilingual text and voice pipelines supporting English, Hindi, Arabic, and major European/Asian languages—using Whisper ASR and low-latency TTS with automatic language detection.',
  },
  {
    q: 'How do you handle GDPR, HIPAA, SOC 2, and data privacy?',
    a: 'We deploy inside your private cloud VPC, apply PII redaction before model inference, enforce role-based access control on retrieval indexes, and never allow third-party LLM providers to train on your customer conversations.',
  },
  {
    q: 'Can users upload PDFs, screenshots, or invoices inside the chat?',
    a: 'Yes. Our multimodal pipelines process uploaded PDFs, receipts, product photos, and ID documents directly in chat using OCR and vision models to extract structured fields and trigger backend workflows.',
  },
  {
    q: 'How do you control LLM API and token costs at scale?',
    a: 'We use semantic caching for frequent queries, tiered model routing (fast compact models for intent classification, frontier models only for complex reasoning), and strict token budgets per session.',
  },
  {
    q: 'Who owns the chatbot source code, prompts, and conversation data?',
    a: 'You retain 100% ownership of all source code, prompts, vector indexes, fine-tuned weights, and conversation logs—with zero vendor lock-in.',
  },
];

export default function AiChatbotDevelopmentPageContent() {
  const contactOverlayRef = useRef<ContactOverlayHandle>(null);
  const [activeCapId, setActiveCapId] = useState<string>(CHATBOT_CAPABILITIES[0].id);
  const [activePillarIdx, setActivePillarIdx] = useState<number>(0);
  const [activeStackTab, setActiveStackTab] = useState<string>(CHATBOT_STACK_TABS[0].id);
  const [openLifecycleIdx, setOpenLifecycleIdx] = useState<number>(0);
  const [openFaqIndices, setOpenFaqIndices] = useState<Record<number, boolean>>({ 0: true });

  const handleOpenContact = (e?: React.MouseEvent<HTMLElement> | HTMLElement) => {
    if (e && 'preventDefault' in e) {
      e.preventDefault();
      e.stopPropagation();
      contactOverlayRef.current?.openFrom(e.currentTarget);
    } else if (e instanceof HTMLElement) {
      contactOverlayRef.current?.openFrom(e);
    } else {
      const fallbackBtn = (document.getElementById('navContactBtn') ||
        document.querySelector('.btn-contact-nav')) as HTMLElement | null;
      contactOverlayRef.current?.openFrom(fallbackBtn || document.body);
    }
  };

  const activeCap =
    CHATBOT_CAPABILITIES.find((c) => c.id === activeCapId) || CHATBOT_CAPABILITIES[0];
  const activeStack =
    CHATBOT_STACK_TABS.find((t) => t.id === activeStackTab) || CHATBOT_STACK_TABS[0];

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="sdp-page ind-has-top-banner">
      <DynamicIslandNav onOpenContact={(btn) => handleOpenContact(btn)} />

      <header className="sdp-header">
        <div className="sdp-header-inner">
          <div className="sdp-header-left">
            <Link
              href="/what-we-create/ai-agents"
              className="sdp-circle-back-btn"
              title="Back to AI Agent Development"
              aria-label="Back to AI Agent Development"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <div className="sdp-header-right">
            <button
              type="button"
              className="sdp-nav-contact-btn"
              onClick={handleOpenContact}
            >
              <span>Contact Us</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M4 12L12 4M12 4H5.5M12 4V10.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <SdpMobileMenuButton
              onOpenContact={(btn) => contactOverlayRef.current?.openFrom(btn)}
            />
          </div>
        </div>
      </header>

      <main id="main-content" className="sdp-main">
        {/* 1. COVER VIDEO HERO */}
        <section className="ind-cinematic-hero" aria-labelledby="chatbot-hero-title">
          <div className="ind-cinematic-media" aria-hidden="true">
            <video
              className="ind-cinematic-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src="/videos/covers/ai-assisant.mp4" type="video/mp4" />
            </video>
            <div className="ind-cinematic-scrim" />
          </div>

          <div className="ind-cinematic-content sdp-cinematic-content">
            <span className="ind-cinematic-eyebrow">SPANYX Conversational AI</span>
            <h1 className="ind-cinematic-title" id="chatbot-hero-title">
              Production AI Chatbots Engineered Around Your Live Systems
            </h1>
            <div className="spx-banner-actions">
              <button
                type="button"
                className="spx-banner-demo-btn"
                onClick={handleOpenContact}
              >
                Book a Free Demo
              </button>
              <WhatsAppCtaButton variant="banner" label="WhatsApp" />
              <Link href="/xsearch" className="spx-banner-xsearch-btn">
                Use XSearch AI
              </Link>
            </div>
          </div>
        </section>

        {/* 2. 9 CHATBOT CAPABILITIES EXPLORER (BLACK SELECTION, NO ICONS) */}
        <section className="spx-ais-dark-band" aria-labelledby="chatbot-cap-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="chatbot-cap-heading" className="spx-ais-heading-wht">
                Custom AI Chatbot Engineering Services
              </h2>
              <p className="spx-ais-subhead-wht">
                We build verifiable, low-latency assistants wired directly into your CRM, ERP, WhatsApp Business, and internal databases—with zero rigid decision trees.
              </p>
            </div>

            <div className="spx-aidev-explorer">
              <div className="spx-aidev-cap-list" role="tablist" aria-label="Chatbot Services">
                {CHATBOT_CAPABILITIES.map((cap) => {
                  const isActive = cap.id === activeCap.id;
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`spx-aidev-cap-row${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveCapId(cap.id)}
                    >
                      <span className="spx-aidev-cap-title">{cap.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="spx-aidev-cap-detail" role="tabpanel">
                <div className="spx-aidev-cap-detail-head">
                  <h3 className="spx-aidev-cap-detail-title">{activeCap.title}</h3>
                </div>
                <p className="spx-aidev-cap-detail-desc">{activeCap.desc}</p>

                <div className="spx-aidev-deliverables-block">
                  <span className="spx-aidev-deliverables-label">Key Deliverables</span>
                  <div className="spx-aidev-deliverables-grid">
                    {activeCap.deliverables.map((d) => (
                      <div key={d} className="spx-aidev-deliverable-item">
                        <span className="spx-aidev-deliverable-check" aria-hidden="true">✓</span>
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="spx-aidev-detail-actions">
                  <button
                    type="button"
                    className="spx-banner-demo-btn"
                    onClick={handleOpenContact}
                  >
                    Discuss {activeCap.title}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 10 CORE CONVERSATIONAL AI TECHNOLOGIES (CARD + DROPDOWN SPLIT) */}
        <section className="spx-ais-why-section" aria-labelledby="chatbot-pillars-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-why-card">
              <div className="spx-ais-why-left">
                <h2 id="chatbot-pillars-heading" className="spx-ais-why-title">
                  Intelligent Layers Inside Every SPANYX Assistant
                </h2>
                <p className="spx-ais-why-desc">
                  Ten modular AI capabilities combining hybrid retrieval, speech pipelines, document OCR, and sentiment routing so every reply stays fast and accurate.
                </p>
              </div>

              <div className="spx-ais-why-right">
                {CHATBOT_PILLARS.map((pillar, idx) => {
                  const isOpen = activePillarIdx === idx;
                  return (
                    <div
                      key={pillar.title}
                      className={`spx-ais-why-item${isOpen ? ' is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="spx-ais-why-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setActivePillarIdx(idx)}
                      >
                        <span>{pillar.title}</span>
                        <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                      </button>
                      {isOpen && <p className="spx-ais-why-body">{pillar.desc}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. BLACK CTA BANNER #1 */}
        <section className="spx-aidev-cta-section" aria-label="Conversational Commerce and Support">
          <div className="spx-ais-container">
            <div className="spx-aidev-cta-card">
              <div className="spx-aidev-cta-copy">
                <h2 className="spx-aidev-cta-title">
                  Turn Every Customer Conversation Into Resolved Tickets &amp; Qualified Pipeline
                </h2>
                <p className="spx-aidev-cta-desc">
                  Move past rigid scripted widgets. Deploy a grounded AI assistant integrated directly with your CRM, WhatsApp Business, and internal knowledge base.
                </p>
                <button
                  type="button"
                  className="spx-ais-maturity-btn"
                  onClick={handleOpenContact}
                >
                  Book a Chatbot Strategy Session →
                </button>
              </div>
              <div className="spx-aidev-cta-media">
                <img
                  src="/images/ai-chatbot/ai-chatbot-cta2_eRxF.webp"
                  alt="SPANYX Conversational AI Assistant"
                  className="spx-aidev-cta-img"
                  loading="lazy"
                 width={544} height={442}/>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 10 CHATBOT SOLUTIONS (BLACK #000 STICKY STACKING SCROLL) */}
        <section className="spx-ais-solutions-band" aria-labelledby="chatbot-solutions-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-solutions-sticky-header">
              <h2 id="chatbot-solutions-heading" className="spx-ais-heading-black">
                Where SPANYX Chatbots Automate Real Operations
              </h2>
              <p className="spx-ais-subhead-black">
                Purpose-built conversational workflows that resolve support queues, qualify inbound buyers, and trigger authenticated ERP actions.
              </p>
            </div>

            <div className="spx-ais-solutions-list">
              {CHATBOT_SOLUTIONS.map((sol, idx) => (
                <div
                  key={sol.num}
                  className="spx-ais-solution-row"
                  style={{ zIndex: idx + 1 }}
                >
                  <div className="spx-ais-solution-num">{sol.num}</div>
                  <div className="spx-ais-solution-body">
                    <h3 className="spx-ais-solution-name">{sol.title}</h3>
                    <p className="spx-ais-solution-desc">{sol.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. FOUNDATION MODELS & AGENT FRAMEWORKS (DARK COLORED LOGO TILES) */}
        <section className="spx-models-dark-band" aria-labelledby="chatbot-models-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="chatbot-models-heading" className="spx-ais-heading-black">
                Foundation Models &amp; Agent Frameworks We Engineer With
              </h2>
              <p className="spx-ais-subhead-black">
                Vendor-neutral model orchestration—choosing frontier, open-weight, speech, and multi-agent frameworks around your latency, privacy, and cost targets.
              </p>
            </div>

            <div className="spx-models-dark-grid">
              {CHATBOT_MODELS.map((model) => (
                <div key={model.name} className="spx-models-dark-tile">
                  <div className="spx-models-dark-badge">
                    <ModelColorIcon
                      name={model.name}
                      color={model.color}
                      badgeText={model.badgeText}
                    />
                  </div>
                  <h3 className="spx-models-dark-name">{model.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. 16 INDUSTRIES WE SERVE */}
        <section className="spx-ais-dark-industries" aria-labelledby="chatbot-industries-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="chatbot-industries-heading" className="spx-ais-heading-wht">
                Industries We Serve With AI Chatbots
              </h2>
              <p className="spx-ais-subhead-wht">
                Industry-specific conversational assistants tailored to compliance rules, terminology, and customer workflows across 16 sectors.
              </p>
            </div>

            <div className="services-bento-grid industries-bento-grid spx-ais-ind-bento">
              {INDUSTRIES_SUMMARY.map((industry) => (
                <Link
                  key={industry.id}
                  href={`/industries/${industry.id}`}
                  className="services-bento-card"
                  title={`Explore ${industry.name}`}
                >
                  <div className="services-bento-card-inner">
                    <h3 className="services-bento-card-title">{industry.name}</h3>
                    <p className="services-bento-card-desc">{industry.subtitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 8. COMPREHENSIVE CONVERSATIONAL AI TECH STACK (7 CATEGORIES) */}
        <section className="spx-aidev-stack-band" aria-labelledby="chatbot-stack-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="chatbot-stack-heading" className="spx-ais-heading-black">
                Conversational AI Tech Stack &amp; Infrastructure
              </h2>
              <p className="spx-ais-subhead-black">
                Full-stack chat interfaces, streaming APIs, vector databases, enterprise CRM/ERP connectors, and zero-trust security layers.
              </p>
            </div>

            <div className="spx-aidev-stack-tabs" role="tablist" aria-label="Chatbot Stack Categories">
              {CHATBOT_STACK_TABS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={cat.id === activeStack.id}
                  className={`spx-aidev-stack-tab${cat.id === activeStack.id ? ' is-active' : ''}`}
                  onClick={() => setActiveStackTab(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="spx-aidev-stack-grid" role="tabpanel">
              {activeStack.items.map((tech) => (
                <div key={tech.name} className="spx-aidev-stack-card">
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="spx-aidev-stack-icon"
                    loading="lazy"
                   width={1200} height={800}/>
                  <span className="spx-aidev-stack-name">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. WHY ENGINEERING TEAMS CHOOSE SPANYX (BLACK BAND WITH OFF-WHITE CARDS) */}
        <section className="spx-chatbot-why-band" aria-labelledby="chatbot-why-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="chatbot-why-heading" className="spx-ais-heading-black">
                Why Teams Choose SPANYX for AI Chatbot Engineering
              </h2>
              <p className="spx-ais-subhead-black">
                Direct collaboration with our senior full-stack and AI engineers across India and the UAE—shipping maintainable conversational systems with full source-code ownership.
              </p>
            </div>

            <div className="spx-chatbot-why-grid">
              {WHY_SPANYX_CHATBOT.map((item) => (
                <div key={item.title} className="spx-chatbot-why-card">
                  <div className="spx-chatbot-why-icon-wrap">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="spx-chatbot-why-icon"
                      loading="lazy"
                     width={1200} height={800}/>
                  </div>
                  <h3 className="spx-chatbot-why-title">{item.title}</h3>
                  <p className="spx-chatbot-why-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. 6-STEP CHATBOT DEVELOPMENT LIFECYCLE (INTERACTIVE ACCORDION) */}
        <section className="spx-lifecycle-accordion-band" aria-labelledby="chatbot-lifecycle-heading">
          <div className="spx-ais-container">
            <div className="spx-ais-section-header">
              <h2 id="chatbot-lifecycle-heading" className="spx-ais-heading-black">
                Our AI Chatbot Development Process
              </h2>
              <p className="spx-ais-subhead-black">
                A structured six-step delivery process from transcript audit to omnichannel launch and ongoing optimization.
              </p>
            </div>

            <div className="spx-lifecycle-accordion-box">
              {CHATBOT_LIFECYCLE.map((item, idx) => {
                const isOpen = openLifecycleIdx === idx;
                return (
                  <div
                    key={item.step}
                    className={`spx-lifecycle-acc-item${isOpen ? ' is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="spx-lifecycle-acc-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenLifecycleIdx(isOpen ? -1 : idx)}
                    >
                      <span className="spx-lifecycle-acc-left">
                        <span className="spx-lifecycle-acc-num">[{idx + 1}]</span>
                        <span className="spx-lifecycle-acc-title">{item.title}</span>
                      </span>
                      <span className="spx-lifecycle-acc-chevron" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M4 6L8 10L12 6"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </button>
                    <div className="spx-lifecycle-acc-panel" aria-hidden={!isOpen}>
                      <div className="spx-lifecycle-acc-panel-inner">
                        <div className="spx-lifecycle-acc-body">
                          <p className="spx-lifecycle-acc-desc">{item.desc}</p>
                          <div className="spx-lifecycle-acc-icon" aria-hidden="true">
                            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 12. BLACK CTA BANNER #2 */}
        <section className="spx-aidev-cta-section" aria-label="Start Chatbot Project">
          <div className="spx-ais-container">
            <div className="spx-aidev-cta-card">
              <div className="spx-aidev-cta-copy">
                <h2 className="spx-aidev-cta-title">
                  Build a Custom AI Chatbot With Full Source-Code &amp; Data Ownership
                </h2>
                <p className="spx-aidev-cta-desc">
                  Review your support volume, WhatsApp/CRM workflows, and deployment timeline directly with our senior AI engineers.
                </p>
                <button
                  type="button"
                  className="spx-ais-maturity-btn"
                  onClick={handleOpenContact}
                >
                  Schedule a Chatbot Architecture Call →
                </button>
              </div>
              <div className="spx-aidev-cta-media">
                <img
                  src="/images/ai-chatbot/ai-chatbot-cta3_eRxF.webp"
                  alt="SPANYX Enterprise AI Chatbot Architecture"
                  className="spx-aidev-cta-img"
                  loading="lazy"
                 width={544} height={302}/>
              </div>
            </div>
          </div>
        </section>

        {/* 13. STANDARD SPANYX FAQ SECTION (10 FAQs) */}
        <HomeCaseStudiesShowcase />

        <section className="ind-faq-section spx-ais-faq-wrap" aria-labelledby="chatbot-faq-heading">
          <div className="ind-faq-container">
            <div className="ind-faq-header">
              <h2 id="chatbot-faq-heading" className="ind-section-title">
                Frequently Asked Questions
              </h2>
              <p className="ind-section-subtitle">
                Clear answers on CRM integration, hallucination prevention, compliance, languages, and ownership.
              </p>
            </div>

            <div className="ind-faq-columns">
              {[
                CHATBOT_FAQS.slice(0, Math.ceil(CHATBOT_FAQS.length / 2)),
                CHATBOT_FAQS.slice(Math.ceil(CHATBOT_FAQS.length / 2)),
              ].map((colFaqs, colIdx) => {
                const offset = colIdx === 0 ? 0 : Math.ceil(CHATBOT_FAQS.length / 2);
                return (
                  <div key={colIdx} className="ind-faq-col">
                    {colFaqs.map((faq, localIdx) => {
                      const idx = offset + localIdx;
                      const isOpen = Boolean(openFaqIndices[idx]);
                      return (
                        <div
                          key={faq.q}
                          className={`ind-faq-item${isOpen ? ' is-open' : ''}`}
                        >
                          <button
                            type="button"
                            className="ind-faq-button"
                            aria-expanded={isOpen}
                            onClick={() => toggleFaq(idx)}
                          >
                            <span className="ind-faq-question">{faq.q}</span>
                            <span className="ind-faq-icon" aria-hidden="true">
                              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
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
                          <div className="ind-faq-collapse" aria-hidden={!isOpen}>
                            <div className="ind-faq-answer-inner">
                              <div className="ind-faq-answer">
                                <p>{faq.a}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 14. 3 RELEVANT BLOGS ABOVE CONTACT US FORM */}
        <RelatedBlogsSection
          slug="ai-chatbot-development"
          contextLabel="AI Chatbot Development"
        />
      </main>

      <Footer onOpenContact={(btn) => handleOpenContact(btn)} />
      <ContactOverlay ref={contactOverlayRef} />
    </div>
  );
}
