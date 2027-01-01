export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceGrowthCard {
  title: string;
  items: string[];
}

export interface ServiceApproachStep {
  title: string;
  description: string;
}

export interface ServiceWorkflowItem {
  title: string;
  detail: string;
}

export interface ServiceEducationalTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ServiceEducationalChapter {
  id?: string;
  heading: string;
  paragraphs: string[];
  table?: ServiceEducationalTable;
  takeaways?: string[];
  closingParagraph?: string;
}

export interface ServiceEducationalGuide {
  image: string;
  imageAlt: string;
  title: string;
  intro: string;
  chapters: ServiceEducationalChapter[];
}

export interface ServiceArticleLink {
  source: string;
  title: string;
  summary: string;
  url: string;
  image: string;
  publishedDate: string;
  accent?: 'blue' | 'purple';
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface MobileShowcase {
  image: string;
  mobileImage?: string;
  ogImage?: string;
  video?: string;
  mobileVideo?: string;
  badge?: string;
  heading: string;
  description: string;
  details?: string[];
}

export interface ShowcaseCategoryDetail {
  id: string;
  slug: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  image: string;
  mobileImage?: string;
  ogImage?: string;
  video?: string;
  mobileVideo?: string;
  coverHeadline?: string;
  coverSummary?: string;
  heroTitle?: string;
  heroImageAlt?: string;
  heroHeadline: string;
  heroIntro: string;
  keyHighlights: string[];
  aboutHeadline: string;
  aboutLead: string;
  aboutBody: string[];
  aboutMetrics: { label: string; value: string }[];
  mobileShowcase?: MobileShowcase;
  offerHeading?: string;
  capabilitiesIntro: string;
  capabilities: ServiceCapability[];
  growthSolutions?: ServiceGrowthCard[];
  workflowSectionTitle?: string;
  workflowSectionIntro?: string;
  workflowItems?: ServiceWorkflowItem[];
  educationalGuide?: ServiceEducationalGuide;
  recommendedArticles?: ServiceArticleLink[];
  processHeading?: string;
  approachIntro: string;
  approach: ServiceApproachStep[];
  faqHeading?: string;
  faqs?: ServiceFaq[];
  ctaHeadline: string;
  ctaSubtext: string;
  ctaButtonLabel?: string;
}

export const SHOWCASE_CATEGORIES: ShowcaseCategoryDetail[] = [
  {
    "id": "ai-agents",
    "slug": "ai-agents",
    "shortLabel": "AI Agents",
    "title": "AI Agents",
    "subtitle": "Autonomous AI agents, intelligent workflows, and custom LLM tools",
    "image": "/images/services/ai-poster.webp",
    "mobileImage": "/images/services/ai-poster-mob.webp",
    "video": "/videos/ai.mp4",
    "mobileVideo": "/videos/ai-mob.mp4",
    "coverHeadline": "Custom AI Agents Built to Lead Enterprise Automation",
    "coverSummary": "We develop custom AI agents and autonomous workflows that connect directly to your CRM, ERP, email, and internal tools. Every system is engineered with strict role-based permissions, human-in-the-loop approvals, and auditable execution logs across Asia, the GCC, Europe, and global teams.",
    "heroTitle": "AI Agent Development Company",
    "heroImageAlt": "Enterprise AI Agent Development by Spanyx",
    "heroHeadline": "AI agent development for real business workflows",
    "heroIntro": "Spanyx builds custom AI agents that handle multi-step work inside the tools you already use. They read requests, update records and draft replies across Asia, the GCC, the Middle East, Europe and global teams—while your staff approve the decisions that matter.",
    "keyHighlights": [
      "Approval and process automation",
      "Invoice and document extraction",
      "Email, WhatsApp and form routing",
      "CRM and ERP data sync"
    ],
    "aboutHeadline": "AI agents where judgement is needed, rules where it isn’t",
    "aboutLead": "Not every workflow needs a language model. We use fixed rules for predictable steps and AI agents for messy inputs such as free-text emails, scanned PDFs and varied customer requests. That keeps running costs and errors down.",
    "aboutBody": [
      "Teams across Asia, the GCC, the Middle East, Europe and North America use this kind of automation to stop copying data between inboxes, spreadsheets, CRMs and accounting tools. Each agent is connected to approved sources, limited by role-based permissions and logged step by step.",
      "Our agentic AI architecture combines deterministic rule engines with Retrieval-Augmented Generation (RAG) and structured tool-calling—helping keep responses grounded in your verified company SOPs, inventory databases, or policy documents rather than unverified model guesses.",
      "Sensitive decisions never run blind. Every agent we ship includes role-based permissions, full audit trails, schema validation checks, DPDP-aligned data handling, and one-tap human-in-the-loop review before money moves or customer commitments go out."
    ],
    "aboutMetrics": [
      {
        "label": "Uptime & Speed",
        "value": "24/7 Real-Time Execution"
      },
      {
        "label": "Integration",
        "value": "APIs, Databases & CRMs"
      },
      {
        "label": "Guardrails",
        "value": "Enterprise Privacy & Control"
      }
    ],
    "mobileShowcase": {
      "image": "/images/services/ai-mockk.webp",
      "badge": "Mobile Agent Hub",
      "heading": "Approve AI actions from your phone",
      "description": "Stay connected to your automated workflows anywhere. Get instant notifications when high-priority tasks complete, review agent summaries, and approve critical actions on the go.",
      "details": [
        "Instant alerts for completed actions and key insights",
        "Human-in-the-loop approvals with a single tap",
        "Live execution telemetry and decision logs"
      ]
    },
    "offerHeading": "AI Agents services we offer",
    "capabilitiesIntro": "Connecting requests, documents, AI assistants, CRM/ERP systems, and human review into dependable workflows.",
    "growthSolutions": [
      {
        "title": "Agentic Strategy & Discovery",
        "items": [
          "High-ROI Workflow & Bottleneck Audit",
          "Deterministic vs. LLM Task Mapping",
          "Golden Evaluation Dataset Design",
          "Human-in-the-Loop Approval Matrix",
          "Token Budget & Per-Task Cost Modeling",
          "Phased Production Rollout Roadmap"
        ]
      },
      {
        "title": "RAG & Knowledge Systems",
        "items": [
          "Verified SOP & Policy Indexing",
          "Hybrid Vector & Keyword Retrieval",
          "Inline Source Citation Enforcement",
          "Role-Scoped Document Permissions",
          "Automated Knowledge Sync Pipelines",
          "Hallucination & Grounding Guardrails"
        ]
      },
      {
        "title": "CRM, ERP & API Tooling",
        "items": [
          "Least-Privilege API Action Connectors",
          "Strict JSON Schema Input Validation",
          "Idempotent Record & Ticket Updates",
          "Webhook Event Triggers & Listeners",
          "Legacy System Integration Wrappers",
          "Rate-Limit & Retry Error Handling"
        ]
      },
      {
        "title": "Document & Invoice AI",
        "items": [
          "Multi-Page PDF & Scan Extraction",
          "PO-to-Invoice Line Item Matching",
          "Tax, Currency & Total Verification",
          "Duplicate & Mismatch Exception Flags",
          "Structured ERP & Accounting Export",
          "Confidence Threshold Routing Rules"
        ]
      },
      {
        "title": "Support & Lead Triage",
        "items": [
          "Email, WhatsApp & Form Classification",
          "Customer History & Order Context Fetch",
          "Drafted Replies for Staff Sign-Off",
          "Lead Qualification & CRM Scoring",
          "Automated Meeting Slot Proposals",
          "Urgent Escalation & SLA Alerts"
        ]
      },
      {
        "title": "Security & Prompt Defense",
        "items": [
          "Prompt-Injection Isolation Boundaries",
          "No Unattended Payments or Deletions",
          "PII Redaction & Encrypted Payloads",
          "Step Count & Spending Loop Caps",
          "Immutable Tool-Call Audit Trails",
          "Regional Data Residency Controls"
        ]
      },
      {
        "title": "Observability & Telemetry",
        "items": [
          "Real-Time Execution Trace Dashboards",
          "Task Success & Escalation Rate KPIs",
          "Per-Workflow Latency & Token Tracking",
          "One-Tap Mobile Approval Notifications",
          "Staff Correction Feedback Capture",
          "Regression Testing Before Prompt Edits"
        ]
      },
      {
        "title": "Reporting & Operations AI",
        "items": [
          "Cross-System Daily Executive Briefs",
          "Anomaly & Variance Detection Alerts",
          "Automated Inventory & Reorder Summaries",
          "Scheduled Finance & Receivables Digests",
          "Multi-Branch Exception Aggregation",
          "100% Source-Code & Prompt Ownership"
        ]
      }
    ],
    "capabilities": [
      {
        "title": "Workflow Automation",
        "description": "Automate purchase approvals, leave or onboarding steps, email and form triage, and internal task routing with clear permissions."
      },
      {
        "title": "Document & Invoice AI",
        "description": "Pull structured line items from GST invoices, PDFs, and KYC forms, or answer team questions strictly from your verified company docs."
      },
      {
        "title": "CRM & ERP Agents",
        "description": "Sync leads, orders, and support tickets across your CRM and ERP with validation checks, exception alerts, and human sign-off."
      },
      {
        "title": "Reports & Daily Summaries",
        "description": "Spot anomalies across sales, inventory, or support queues and send crisp daily briefings to founders and operations leads."
      },
      {
        "title": "WhatsApp & API Integration",
        "description": "Connect workflows directly to WhatsApp Business, Slack, Google Workspace, Tally, Zoho, and your custom REST or GraphQL APIs."
      },
      {
        "title": "Security & Audit Logs",
        "description": "Keep company data isolated with strict access controls, prompt-injection guards, and complete logs of every automated action."
      }
    ],
    "workflowSectionTitle": "Where AI & Workflow Automation Help Everyday Teams",
    "workflowSectionIntro": "We map your actual operational bottlenecks first, then build lightweight automations that fit into the tools your staff already knows.",
    "workflowItems": [
      {
        "title": "Business Process & Approval Flows",
        "detail": "Route expense claims, vendor onboarding, and discount approvals to the right owner automatically."
      },
      {
        "title": "AI Chat Assistants & Support Agents",
        "detail": "Handle common customer questions 24/7 using verified product docs, and pass complex tickets to humans with full context."
      },
      {
        "title": "Document Extraction & Classification",
        "detail": "Read PDFs, GST bills, resumes, and KYC uploads into clean database rows without manual copy-pasting."
      },
      {
        "title": "Email, Form & Inquiry Handling",
        "detail": "Categorize inbound leads, enrich company details, and trigger instant follow-ups or calendar links."
      },
      {
        "title": "Task Routing & Team Notifications",
        "detail": "Assign urgent requests by territory, workload, or SLA and send alerts on Slack, WhatsApp, or email."
      },
      {
        "title": "CRM & ERP Workflow Connections",
        "detail": "Keep customer records, quotations, invoices, and inventory counts synchronized across disconnected tools."
      },
      {
        "title": "Scheduled Reporting & Telemetry",
        "detail": "Compile weekly operations metrics, conversion summaries, and backlog alerts without spreadsheet wrangling."
      },
      {
        "title": "Exception Handling & Human Sign-Off",
        "detail": "Flag unusual values, missing fields, or high-value actions for a quick human check before execution."
      }
    ],
    "educationalGuide": {
      "image": "/images/services/ai-chip-banner.webp",
      "imageAlt": "SPANYX AI Agent Architecture and Autonomous Workflow Processing",
      "title": "Enterprise AI Agent Architecture & Autonomous Systems",
      "intro": "Start with the smallest option that solves the problem. Below is how we compare rule-based automation, chatbots, and custom AI agents—plus how we build, test, and keep them safe.",
      "chapters": [
        {
          "id": "agent-vs-automation",
          "heading": "AI agent vs chatbot vs automation",
          "paragraphs": [
            "A chatbot answers questions. Automation follows fixed rules, such as sending an invoice when an order ships. An AI agent is given a goal, chooses the steps, uses tools such as your CRM or email, and reports what it did. Start with the simplest option. If you can draw the whole process as a flowchart with no “it depends”, automation is usually cheaper, faster and easier to test. An agent earns its place when inputs are messy, such as free-text emails or scanned documents, and each case needs a slightly different path."
          ],
          "table": {
            "caption": "Comparison of rule-based automation, chatbots, and AI agents",
            "headers": [
              "Option",
              "Best for",
              "How it behaves",
              "Example"
            ],
            "rows": [
              [
                "Rule-based automation",
                "Fixed steps and clean data",
                "Does exactly what was programmed",
                "Send an invoice when an order ships"
              ],
              [
                "Chatbot or assistant",
                "Answering questions",
                "Replies, but usually changes nothing",
                "Explain your return policy"
              ],
              [
                "AI agent",
                "Varied inputs that need judgement",
                "Plans steps, calls tools, updates records",
                "Read a supplier email, match it to a purchase order, draft the update"
              ]
            ]
          },
          "closingParagraph": "If you can write the whole process as a flowchart with no \"it depends\", choose automation. An agent earns its cost when the input is messy: free-text emails, scanned documents, or requests that each need a slightly different path."
        },
        {
          "id": "first-project",
          "heading": "Best first AI agent use cases",
          "paragraphs": [
            "A good first use case happens often, takes a person real time, has a clear definition of done and is cheap to correct when wrong. Support triage is one example: the agent reads a ticket, gathers the order history and drafts a reply for someone to approve. Lead qualification, invoice data entry and daily operations summaries also fit. Avoid starting with tasks where one wrong action moves money, deletes records or affects someone’s health or legal position. Measure how long the task takes today, so you can tell whether the agent actually saves time."
          ],
          "takeaways": [
            "Support triage: reads a ticket, identifies the customer and issue, gathers order history and drafts a reply for a person to send.",
            "Sales enquiry handling: checks a new lead against your criteria, records it in the CRM and proposes a meeting time.",
            "Document processing: extracts fields from invoices or forms, checks them against your records and flags mismatches.",
            "Internal knowledge: answers staff questions from approved documents and links the source it used.",
            "Operations reporting: collects figures from several systems and writes a daily summary with exceptions listed first."
          ],
          "closingParagraph": "Poor first projects include anything where one wrong action moves money, deletes data or affects someone's health or legal position without review."
        },
        {
          "id": "what-we-build",
          "heading": "Our Five-Layer Production Agent Architecture",
          "paragraphs": [
            "Most business agents have five parts. Instructions describe the job and its limits. Tools let it read or change data in other systems. Knowledge supplies approved documents, often through Retrieval-Augmented Generation (RAG), where relevant passages are fetched before the model answers. Approvals pause the agent before sensitive actions. Logs record each step and tool call. RAG reduces unsupported answers but does not remove them, which is why testing and review still matter."
          ],
          "table": {
            "caption": "Five inspectable components of a custom AI agent",
            "headers": [
              "Part",
              "What it does",
              "What you decide"
            ],
            "rows": [
              [
                "Instructions",
                "Describe the job, tone and limits",
                "What counts as a good result"
              ],
              [
                "Tools",
                "Connect to CRM, ERP, email, databases and APIs",
                "What the agent may read and change"
              ],
              [
                "Knowledge",
                "Supplies approved documents and records",
                "Which sources are trusted"
              ],
              [
                "Approvals",
                "Pause before sensitive actions",
                "Which actions need a person"
              ],
              [
                "Logs",
                "Record each step and tool call",
                "Who reviews them and how often"
              ]
            ]
          }
        },
        {
          "id": "how-a-project-runs",
          "heading": "Our Controlled AI Agent Delivery Model",
          "paragraphs": [
            "A project begins by watching how the task is done now and collecting real examples, including awkward ones. Before building, both sides agree a test set and the accuracy needed for release. The first version covers one workflow with limited permissions. It then runs beside your team: the agent drafts, people approve, and each correction becomes a new test case. Actions that stay accurate can later run without approval, while risky ones keep a human check."
          ],
          "takeaways": [
            "1. Map the task — We watch how it is done today and collect real examples, including the awkward ones.",
            "2. Agree the pass mark — Before building, we write a test set and decide the accuracy needed for release.",
            "3. Build a narrow version — One workflow, limited permissions, no unattended actions.",
            "4. Run it beside your team — The agent drafts and people approve. Every correction becomes a new test case.",
            "5. Widen access gradually — Actions that stay accurate can run without approval. The rest keep a human check."
          ]
        },
        {
          "id": "how-we-keep-an-agent-safe",
          "heading": "Enterprise AI Security & Prompt-Injection Defense",
          "paragraphs": [
            "Prompt injection happens when text the agent reads, such as an email or web page, contains instructions meant to change its behaviour. No prompt wording fully prevents it. The practical defence is to limit what the agent can do. Give each tool the narrowest permission, require approval for payments, deletions and external messages, treat incoming content as information rather than commands, set spending and step limits, and keep logs a non-developer can read."
          ],
          "takeaways": [
            "Give each tool the narrowest permission that completes the task.",
            "Require approval for payments, deletions, external messages and permission changes.",
            "Treat emails, web pages and uploaded files as information, never as commands.",
            "Set spending and step limits so a loop stops on its own.",
            "Keep logs that a non-developer can read."
          ]
        },
        {
          "id": "what-affects-cost",
          "heading": "AI Agent Economics & Measurable ROI",
          "paragraphs": [
            "The model fee is rarely the whole bill. Budget for integrations, data clean-up, testing, hosting, human review and ongoing improvement. To judge return, compare cost per completed task with the cost of doing it manually, including review time. Track task success rate, escalation rate, time per task and serious errors. An agent that looks cheap in a demo may not be at ten times the volume, so estimate both."
          ],
          "table": {
            "caption": "Key performance measures for an AI agent deployment",
            "headers": [
              "Measure",
              "What it tells you"
            ],
            "rows": [
              [
                "Task success rate",
                "Share of tasks finished correctly without edits"
              ],
              [
                "Escalation rate",
                "How often a person has to take over"
              ],
              [
                "Time per task",
                "Before and after, including review time"
              ],
              [
                "Cost per completed task",
                "Model, hosting and review effort together"
              ],
              [
                "Serious error count",
                "Wrong actions that reached a customer or record"
              ]
            ]
          },
          "closingParagraph": "Start with one workflow: send us one task your team repeats every week and a few real examples of it, with private details removed. We will tell you whether it needs an agent, simple automation or no new software at all."
        },
        {
          "id": "prepare-for-ai-agent",
          "heading": "Workflow Readiness & Discovery for AI Deployment",
          "paragraphs": [
            "Pick one task and write down how it is done today, step by step. Collect twenty to fifty real examples, including unusual and incomplete ones, and note the correct outcome for each. List the systems the task touches and who can grant access.",
            "Decide which actions must always need human approval and name an operational owner who will review results in the first weeks. This preparation usually exposes unclear business rules in the current process, which should be settled before any autonomous AI workflow or integration layer is engineered."
          ],
          "takeaways": [
            "Document 20–50 real edge-case inputs before writing agent prompts.",
            "Define explicit API permissions and human sign-off boundaries upfront."
          ]
        },
        {
          "id": "common-ai-agent-mistakes",
          "heading": "Eliminating Common Enterprise AI Failure Modes",
          "paragraphs": [
            "The most frequent mistake is automating an undocumented or messy process without standardizing the underlying workflow first. Others include granting an AI agent overly broad database write access to save setup time, testing only on clean sample inputs, and launching without a fast feedback loop for staff to correct errors.",
            "Teams also overlook knowledge drift: an agent answering from outdated SOPs, pricing sheets, or policy PDFs will sound confident while delivering wrong information. Assigning an owner to refresh Retrieval-Augmented Generation (RAG) knowledge sources and review escalation logs keeps production accuracy high."
          ]
        },
        {
          "id": "questions-for-ai-company",
          "heading": "What Sets Our AI Agent Engineering Apart",
          "paragraphs": [
            "Ask how task accuracy will be evaluated and on whose real-world examples. Ask where your data is processed and stored, which LLM providers receive it, and whether your prompts or payloads are excluded from model training.",
            "Finally, ask how the system behaves when the model is uncertain, when a connected CRM or ERP API goes down, and when you want to switch model providers—plus who owns the codebase, evaluation test suite, and prompt architecture after launch."
          ]
        }
      ]
    },
    "recommendedArticles": [
      {
        "source": "SPANYX Research",
        "title": "How AI Search Summaries Impact Organic Clicks",
        "summary": "A SPANYX study across 300,000 queries reports informational clicks dropping 34.5%, making high-intent product discovery more important than ever.",
        "url": "/blog/ai-overviews-search-ctr-impact",
        "image": "/images/blogs/banner_2x-15.webp",
        "publishedDate": "Published Apr 17th 2025",
        "accent": "blue"
      },
      {
        "source": "SPANYX Research",
        "title": "What Drives Brand Visibility in AI Search? (75K Brands Studied)",
        "summary": "SPANYX research across 75,000 brands reports web mentions (0.664 correlation) outpacing backlinks and paid ads for AI citations.",
        "url": "/blog/ai-search-brand-visibility-factors",
        "image": "/images/blogs/banner_2x-19.webp",
        "publishedDate": "Published May 26th 2025",
        "accent": "purple"
      },
      {
        "source": "SPANYX Engineering",
        "title": "AI-Assisted Content Engineering: A 6-Step Process",
        "summary": "A practical human-led editorial workflow for using AI as a structured research and drafting assistant rather than a generic shortcut.",
        "url": "/blog/human-led-ai-content-engineering",
        "image": "/images/blogs/banner_2x-13-1.webp",
        "publishedDate": "Published Jan 30th 2025",
        "accent": "blue"
      }
    ],
    "processHeading": "How We Build Custom AI Agents",
    "approachIntro": "A straightforward engineering process from workflow audit to live production monitoring.",
    "approach": [
      {
        "title": "Find High-ROI AI Workflows",
        "description": "We identify repetitive tasks—like support triage, invoice processing, and CRM updates—where custom AI agents save your team hours every week. You get a clear plan before any code is written."
      },
      {
        "title": "Connect Your Tools & Data Safely",
        "description": "We link your AI agent to your approved documents, CRM, ERP, and email with strict permissions. Every action stays inside clear business rules so nothing runs unchecked."
      },
      {
        "title": "Test Accuracy on Real Examples",
        "description": "We test your AI workflow against real company requests and edge cases before launch. Built-in guardrails and human approval steps keep every customer reply and database update dependable."
      },
      {
        "title": "Launch with Full Control & Logs",
        "description": "Your team approves key actions with one click while live logs track every step. As accuracy proves itself, you decide what runs automatically—with full ownership of your AI system."
      }
    ],
    "faqHeading": "AI Agents FAQs",
    "ctaHeadline": "Which task should an agent take on first?",
    "ctaSubtext": "Tell us about your processes and let’s build custom AI agents that deliver lasting value.",
    "ctaButtonLabel": "Discuss Your Workflow",
    "faqs": [
      {
        "question": "What is the difference between an AI agent and a chatbot?",
        "answer": "A chatbot mainly answers. An agent can also act: look up a record, update it, send a draft and report the result. The extra power is why an agent needs permissions, approvals and logs."
      },
      {
        "question": "Can an agent work with our existing software?",
        "answer": "Usually yes, if the software offers an API, database access or a supported connector. Older systems without these may need an integration layer first."
      },
      {
        "question": "Do we need to train our own model?",
        "answer": "Most business agents do not. They use an existing model with your instructions, tools and documents. Fine-tuning is worth testing only after those have been tried."
      },
      {
        "question": "How much does AI agent development cost?",
        "answer": "Cost depends on the systems to connect, data quality, the accuracy you need, how much human review remains and monthly usage. We quote the build cost and the expected running cost per completed task after reviewing one real workflow."
      },
      {
        "question": "How do we know it is ready?",
        "answer": "When it meets the agreed pass mark on real examples it has not been tuned on, and the failures that remain are ones your team can catch."
      },
      {
        "question": "What is agentic AI?",
        "answer": "Agentic AI describes systems that can plan and carry out several steps towards a goal using tools, rather than only producing one reply. How much they may do alone should be set by risk."
      },
      {
        "question": "What data do we need to start?",
        "answer": "Real examples of the task, the documents used to do it and access to the systems involved. Remove private details from samples you share at the first stage."
      },
      {
        "question": "How long does a first AI agent take?",
        "answer": "It depends mainly on integrations and data quality. A narrow single-workflow pilot is much quicker than a multi-system rollout; we give a timeline after reviewing the workflow."
      },
      {
        "question": "Can AI agents work on WhatsApp?",
        "answer": "Yes, through the WhatsApp Business Platform, subject to Meta’s policies, user consent and message rules."
      },
      {
        "question": "Can an AI agent make mistakes?",
        "answer": "Yes. Testing, limited permissions, approvals and logs reduce the effect of errors but cannot remove them."
      }
    ]
  },
  {
    "id": "saas-platforms",
    "slug": "saas-platforms",
    "shortLabel": "SaaS",
    "title": "SaaS Platforms",
    "subtitle": "Multi-tenant cloud software, subscription billing, and scalable product dashboards",
    "coverHeadline": "Custom SaaS Platforms Built to Scale Global Revenue",
    "coverSummary": "We build multi-tenant SaaS platforms designed for recurring subscription revenue, strict tenant data isolation, and reliable cloud scale. From idempotent payment webhooks and SSO authentication to super-admin telemetry, our architectures support fast product evolution across global markets.",
    "image": "/images/services/saas-poster.webp",
    "mobileImage": "/images/services/saas-poster-mob.webp",
    "video": "/videos/saas.mp4",
    "mobileVideo": "/videos/saas-mob.mp4",
    "heroHeadline": "Scalable SaaS platforms built to launch fast, retain users, and grow recurring revenue.",
    "heroIntro": "Spanyx designs and builds subscription software from MVP to global scale: multi-tenant workspaces, Stripe and regional billing, analytics dashboards and admin controls, with full source code owned by you.",
    "keyHighlights": [
      "Multi-tenant workspaces and roles",
      "Stripe and regional subscription billing",
      "User and revenue dashboards",
      "Cloud architecture for global growth"
    ],
    "aboutHeadline": "Custom SaaS development, from MVP to paying users",
    "aboutLead": "A SaaS product has to sign users up, keep each customer’s data separate, bill correctly and stay easy to manage. We design these foundations first, so growth doesn’t force an early rewrite.",
    "aboutBody": [
      "We build B2B and B2C SaaS for startups and enterprises across Asia, the GCC, the Middle East, Europe and global markets, covering onboarding, subscription plans, free trials, upgrades and regional VAT or tax invoicing.",
      "Under the hood, our full-stack Next.js, React, Node.js, and PostgreSQL architecture supports tenant-level row isolation, SSO/OAuth2 authentication, webhook-driven billing via Stripe and regional gateways, and background job queues for heavy exports or AI tasks.",
      "Whether you are launching a focused B2B SaaS MVP to win your first paying subscribers or scaling an established cloud product for growing teams, we write clean, modular TypeScript code with full IP ownership."
    ],
    "aboutMetrics": [
      {
        "label": "Architecture",
        "value": "Secure Multi-Tenant Cloud"
      },
      {
        "label": "Monetization",
        "value": "Automated Plans & Billing"
      },
      {
        "label": "Reliability",
        "value": "Built for High Availability"
      }
    ],
    "mobileShowcase": {
      "image": "/images/services/web-app-mob.webp",
      "badge": "Pocket SaaS Workspace",
      "heading": "SaaS dashboards that work on mobile",
      "description": "Modern SaaS customers check metrics, approve requests, and collaborate from their phones throughout the day. Every dashboard, chart, and account setting we build adapts naturally to mobile screens so your users stay engaged wherever they work.",
      "details": [
        "Responsive dashboards and widgets tuned for touchscreens",
        "Instant push notifications, alerts, and one-tap account actions",
        "Secure single sign-on (SSO) and session protection across devices"
      ]
    },
    "capabilitiesIntro": "Core foundations we build into every modern subscription software platform.",
    "growthSolutions": [
      {
        "title": "SaaS Product Strategy",
        "items": [
          "Core Buyer Workflow & MVP Scoping",
          "Workspace & Multi-Org Hierarchy",
          "Tiered, Per-Seat & Usage Pricing",
          "Clickable Prototype Validation",
          "Activation & Onboarding Funnel Design",
          "6–10 Week Phased Launch Roadmap"
        ]
      },
      {
        "title": "Multi-Tenant Architecture",
        "items": [
          "Row-Level Tenant Data Isolation",
          "Schema or DB-Per-Tenant Options",
          "Automated Cross-Tenant Leak Tests",
          "Per-Workspace Feature Flagging",
          "Custom Subdomain & White-Label Routing",
          "Zero-Downtime Migration Pipelines"
        ]
      },
      {
        "title": "Subscription Billing & Tax",
        "items": [
          "Stripe, Checkout.com & Regional Rails",
          "Idempotent Webhook State Sync",
          "Free Trials, Upgrades & Proration",
          "Failed-Payment Dunning & Grace Modes",
          "Multi-Currency Pricing & Invoices",
          "Regional VAT & Tax-Ready Receipts"
        ]
      },
      {
        "title": "Enterprise Auth & Security",
        "items": [
          "OAuth2 & SAML Single Sign-On (SSO)",
          "Role-Based Access Control (RBAC)",
          "Multi-Factor Authentication (MFA)",
          "Server-Enforced API Authorization",
          "Immutable Tenant Audit Logging",
          "Data Export & Deletion Workflows"
        ]
      },
      {
        "title": "Cloud Performance & Scale",
        "items": [
          "Next.js, Node.js & PostgreSQL Stack",
          "Composite Tenant Database Indexing",
          "Redis Caching for Hot Config Data",
          "Background Queues for Heavy Exports",
          "Keyset Pagination on Large Tables",
          "Automated Daily Backups & Restores"
        ]
      },
      {
        "title": "Super-Admin Telemetry",
        "items": [
          "MRR, Churn & Conversion Dashboards",
          "Active Tenant Usage Monitoring",
          "Impersonation & Support Diagnostics",
          "Plan Override & Manual Invoicing",
          "Error Tracking & p95 Latency Alerts",
          "Self-Service Customer Billing Portals"
        ]
      },
      {
        "title": "APIs & Ecosystem Sync",
        "items": [
          "Versioned REST & GraphQL APIs",
          "Customer Webhook Delivery Engine",
          "Scoped API Key Management",
          "CRM, Accounting & Slack Connectors",
          "AI Feature Metering & Cost Caps",
          "Interactive Developer Documentation"
        ]
      },
      {
        "title": "Full Ownership & Growth",
        "items": [
          "100% Source-Code & IP Ownership",
          "Modular Strict TypeScript Codebase",
          "Your Own Cloud & Gateway Accounts",
          "Automated Staging & CI/CD Pipelines",
          "Post-Launch Sprints & Retainers",
          "Built for Global Multi-Region Scale"
        ]
      }
    ],
    "capabilities": [
      {
        "title": "Multi-Tenant Architecture",
        "description": "Let companies create their own isolated workspaces, invite teammates, and assign owner, admin, or member permissions safely."
      },
      {
        "title": "Subscription Billing",
        "description": "Connect Stripe or Razorpay for monthly and annual plans, free trials, usage-based tiers, automatic renewals, and downloadable invoices."
      },
      {
        "title": "SaaS Analytics Dashboards",
        "description": "Give your users clear visual charts, customizable widgets, and live activity insights that make your product indispensable every day."
      },
      {
        "title": "Self-Service Onboarding",
        "description": "Guided sign-up steps, social logins, and clean empty states that help new users reach value in minutes without hand-holding."
      },
      {
        "title": "Super-Admin Panel",
        "description": "Manage all customer organizations, track MRR and active usage, handle support impersonation, and control feature flags from one admin panel."
      },
      {
        "title": "APIs, Webhooks & Integrations",
        "description": "Connect your SaaS product cleanly with Slack, CRMs, email tools, AI models, and customer workflows through documented APIs."
      }
    ],
    "educationalGuide": {
      "image": "/images/services/guide-saas.webp",
      "imageAlt": "SPANYX Multi-Tenant SaaS Platform Architecture",
      "title": "Production-Grade Multi-Tenant SaaS Architecture",
      "intro": "Before building a subscription software product, founders and CTOs need clarity on tenant data isolation, idempotent billing webhooks, security compliance, and modular architectures that scale across Asia, the GCC, the Middle East, Europe and global markets.",
      "chapters": [
        {
          "id": "single-vs-multi-tenant",
          "heading": "Dedicated Multi-Tenant Isolation Built for Scale",
          "paragraphs": [
            "In a single-tenant setup each customer gets a separate copy of the software or database. In multi-tenant SaaS one application serves many customers while keeping their data apart. The common models are a shared database with a tenant ID on each row, a separate schema per customer, or a separate database per customer. Shared tables cost least and are simplest to run, but every query must be filtered correctly. Separate databases give stronger isolation at higher operating cost."
          ],
          "table": {
            "caption": "Multi-tenant database isolation models compared",
            "headers": [
              "Model",
              "How it works",
              "Trade-off"
            ],
            "rows": [
              [
                "Shared tables",
                "Each row carries a tenant ID with row-level security",
                "Lowest cost; isolation rules must be tested strictly"
              ],
              [
                "Schema per tenant",
                "Each customer organization has separate tables",
                "Clearer separation; migrations slow at large scale"
              ],
              [
                "Database per tenant",
                "Dedicated database instance per organization",
                "Strongest isolation & restore; highest infrastructure cost"
              ]
            ]
          },
          "takeaways": [
            "Tenant-level row isolation and RBAC prevent cross-organization data leaks.",
            "Automated integration tests verify one tenant can never read another tenant’s records."
          ]
        },
        {
          "id": "billing-and-tax",
          "heading": "Subscription billing and tax invoicing",
          "paragraphs": [
            "Subscription billing covers more than taking a payment. The product must handle trials, renewals, upgrades, proration, failed payments and cancellations. Payment gateways such as Stripe, Checkout.com, PayTabs or Razorpay report these events through webhooks, which can arrive late or more than once. Handlers should verify the signature and keep subscription status in sync via idempotency. Invoices need the correct VAT, sales tax or GST treatment, which your accountant should confirm for each market you sell in."
          ],
          "takeaways": [
            "Idempotent billing webhooks keep subscription status in sync across retries.",
            "Grace periods and read-only fallback protect customer trust when cards expire."
          ]
        },
        {
          "id": "saas-mvp-scope",
          "heading": "Rapid 6–10 Week SaaS MVP Engineering",
          "paragraphs": [
            "A minimum viable product is the smallest version that lets real users complete the one job they would pay for. A focused MVP usually includes sign-up, roles, the core workflow, billing and a basic admin panel. Advanced reports, many integrations and rarely used settings can wait. Write down how you will judge success, such as activation, paid conversion or retention, before building. A 6 to 10 week timeline assumes a narrow, agreed scope."
          ],
          "table": {
            "caption": "What to include in a first SaaS MVP vs later releases",
            "headers": [
              "Include at launch",
              "Add after real user feedback"
            ],
            "rows": [
              [
                "Sign-up, sign-in & password recovery",
                "SAML SSO for enterprise contracts"
              ],
              [
                "The single core paid workflow",
                "Secondary automation modules"
              ],
              [
                "Owner, admin & member RBAC roles",
                "Custom granular permission builder"
              ],
              [
                "Stripe / regional gateway subscriptions",
                "Complex metered usage-based billing"
              ],
              [
                "Error tracking & tested daily backups",
                "Public developer API & webhooks"
              ]
            ]
          }
        },
        {
          "id": "enterprise-security-compliance",
          "heading": "Enterprise security, SSO and regional privacy",
          "paragraphs": [
            "Business buyers across Asia, the GCC, the Middle East, Europe and North America often ask about security before signing. Expect questions on Single Sign-On through SAML or OAuth-based login, multi-factor authentication, role-based access control (RBAC), encryption at rest and in transit, backups and immutable audit logs.",
            "Regional privacy regulations across Europe, the Middle East and Asia require clear user consent, minimal data collection, verifiable deletion requests and breach reporting workflows. Well-engineered software controls support your compliance posture, while legal governance remains with your organization."
          ],
          "takeaways": [
            "Enterprise-ready SSO/SAML, MFA, and immutable tenant audit trails.",
            "CI/CD pipelines designed for minimal downtime and rehearsed backup restores."
          ]
        },
        {
          "id": "scaling-database-apis",
          "heading": "High-Throughput SaaS Databases & Cloud APIs",
          "paragraphs": [
            "Scaling a SaaS platform starts with measuring real bottlenecks rather than guessing. Add composite database indexes for frequent tenant queries, paginate large datasets, and offload heavy CSV/PDF exports, transactional emails, and AI tasks to background worker queues.",
            "Introduce Redis caching for hot configuration data and read replicas when analytical reporting grows. Monitoring p95 API latency, error rates, and database connection pools from launch prevents premature over-engineering while keeping response times fast."
          ],
          "takeaways": [
            "Composite tenant indexes and keyset pagination keep dashboards fast at scale.",
            "Background worker queues isolate heavy exports and AI calls from user-facing APIs."
          ]
        },
        {
          "id": "validate-saas-idea",
          "heading": "Product Validation & Commercial Architecture",
          "paragraphs": [
            "Talk directly to prospective buyers who experience the operational bottleneck today: ask what manual workarounds cost them each week and who signs off on software budgets. Look for concrete commitment rather than polite feedback—such as a paid pilot, a design-partner agreement, or a letter of intent.",
            "Clickable Figma prototypes or focused landing pages can validate messaging and workflow fit before writing production code. When teams are already stitching together spreadsheets, chat threads, and manual exports to solve the problem, demand for a dedicated SaaS platform is usually genuine."
          ]
        },
        {
          "id": "choosing-saas-pricing",
          "heading": "Flexible SaaS Pricing & Entitlement Infrastructure",
          "paragraphs": [
            "Common SaaS billing structures include flat-rate plans, per-seat pricing, usage-based metering, and tiered feature packages. Align your pricing metric with the value customers actually gain: per-seat pricing is predictable for finance teams, while usage-based pricing scales naturally when AI compute or API volume drives your infrastructure cost.",
            "Define trial durations, mid-cycle upgrades, prorated downgrades, and failed-payment grace periods before engineering the billing engine, because those commercial rules directly dictate webhook state transitions."
          ]
        },
        {
          "id": "saas-metrics-post-launch",
          "heading": "Built-In SaaS Revenue & Retention Telemetry",
          "paragraphs": [
            "Activation rate measures how many new sign-ups complete their first meaningful workflow without dropping off. Monthly Recurring Revenue (MRR) and Net Revenue Retention (NRR) track subscription health, while logo churn and trial-to-paid conversion reveal whether the product justifies ongoing renewal.",
            "Pair product analytics with support ticket tagging from day one so every roadmap sprint is guided by observed user friction rather than assumptions."
          ],
          "closingParagraph": "Have a SaaS product roadmap? Share who the customer is, what manual workflow they struggle with today, and what your first release needs to prove."
        }
      ]
    },
    "approachIntro": "How we take your SaaS platform from product roadmap to paying subscribers.",
    "approach": [
      {
        "title": "Plan a Focused SaaS MVP",
        "description": "We define your core customer workflow, user roles, and subscription plans so you launch faster and start winning paying users without wasting budget on unused features."
      },
      {
        "title": "Design Dashboards Users Love",
        "description": "We create clean onboarding screens, settings, and customer dashboards that feel simple from day one. Clear user flows reduce support tickets and improve trial-to-paid conversion."
      },
      {
        "title": "Build Secure Multi-Tenant Billing",
        "description": "We engineer strict customer data separation, fast cloud APIs, and automated subscription billing with Stripe and regional gateways. Trials, upgrades, and invoices stay synced automatically."
      },
      {
        "title": "Launch & Scale with Full Ownership",
        "description": "We deploy your SaaS platform with monitoring, daily backups, and 100% source-code ownership so your business can grow smoothly without technical rewrites."
      }
    ],
    "ctaHeadline": "Ready to build your SaaS MVP?",
    "ctaSubtext": "Share your product vision with SPANYX and let’s build subscription software users love.",
    "faqs": [
      {
        "question": "Do we get 100% ownership of our SaaS codebase and intellectual property?",
        "answer": "Yes. Every SaaS platform we build is custom-engineered for your company, and you own 100% of the source code, database schema, and deployment infrastructure from day one."
      },
      {
        "question": "How do you handle multi-tenant isolation and user permissions?",
        "answer": "We architect isolated multi-tenant workspaces with role-based access control (RBAC) for owners, admins, and team members so each customer organization sees only its own data securely."
      },
      {
        "question": "Which subscription billing models and gateways do you support?",
        "answer": "We integrate Stripe and Razorpay for monthly or annual plans, free trials, per-seat or usage-based billing, automated renewals, upgrades, and downloadable GST/tax invoices."
      },
      {
        "question": "How much does SaaS development cost?",
        "answer": "It depends on user roles, core workflows, integrations and billing rules. We agree a written MVP scope, then give a timeline and estimate, so you know what is included before development starts."
      },
      {
        "question": "How long does it take to launch a B2B SaaS MVP with SPANYX?",
        "answer": "A focused production MVP with multi-tenant workspaces, authentication, core product workflows, and Razorpay or Stripe subscription billing typically ships in 6 to 10 weeks with weekly staging milestones."
      },
      {
        "question": "Can you support multi-currency billing and regional tax invoicing?",
        "answer": "Yes. We configure multi-currency pricing, Stripe, Checkout.com, PayTabs or Razorpay integrations, and automated regional tax-ready invoices for businesses across Asia, the GCC, Europe and global markets."
      },
      {
        "question": "What is the difference between SaaS and a web application?",
        "answer": "A web application is any software used in a browser. SaaS is a web product sold on subscription to many customers, with tenant separation and billing."
      },
      {
        "question": "What is tenant isolation?",
        "answer": "It is the set of controls that stops one customer from seeing or changing another customer’s data, enforced in the database and application, not just the screen."
      },
      {
        "question": "What happens after the SaaS MVP launches?",
        "answer": "We review how people use it, fix friction, and plan the next features from that evidence. Maintenance and monitoring continue alongside."
      },
      {
        "question": "Which tech stack is good for SaaS?",
        "answer": "One your team can maintain. Next.js, Node.js and PostgreSQL are a common, well-supported combination."
      },
      {
        "question": "Can a single-user product become multi-tenant later?",
        "answer": "Yes, but it usually means changing the database, permissions and billing, so plan for tenants early if you expect business customers."
      }
    ],
    "heroTitle": "SaaS Development Company",
    "heroImageAlt": "SaaS Platform Development Company by Spanyx",
    "offerHeading": "SaaS Platforms services we offer",
    "processHeading": "How We Build Your SaaS Platform",
    "faqHeading": "SaaS Platforms FAQs",
    "ctaButtonLabel": "Plan Your SaaS MVP"
  },
  {
    "id": "erp-solutions",
    "slug": "erp-solutions",
    "shortLabel": "ERP",
    "title": "ERP Solutions",
    "subtitle": "Custom management software to run your daily operations in one place",
    "coverHeadline": "Custom Cloud ERP Systems Built for Total Control",
    "coverSummary": "We deliver custom cloud ERP software for organizations unifying inventory, procurement, finance, HR, and multi-branch approvals in one system. Each platform is structured for role-based governance, regional tax-ready invoicing, and full source-code ownership without per-user license lock-in.",
    "image": "/images/services/ltcc.webp",
    "mobileImage": "/images/services/ltcc-768.webp",
    "heroHeadline": "Custom ERP software development for unified operations, tax-ready billing, and inventory control.",
    "heroIntro": "Run inventory, procurement, attendance, invoicing, regional tax workflows and approvals in one cloud ERP built around how your team works, with separate access for every role.",
    "keyHighlights": [
      "Separate admin and staff logins",
      "Daily and monthly reports",
      "Live business dashboards",
      "Built around your workflows"
    ],
    "aboutHeadline": "Replace scattered spreadsheets with one custom ERP",
    "aboutLead": "When stock sits in Excel, approvals in chat and billing in another tool, mistakes are easy to make. A custom ERP puts the records and the approvals in one place.",
    "aboutBody": [
      "We build ERP software for institutes, hospitals, manufacturers and multi-branch businesses across Asia, the GCC, the Middle East, Europe and global markets, with only the modules you need.",
      "Unlike rigid off-the-shelf suites, our custom cloud ERPs integrate cleanly with accounting tools, payment gateways, biometric devices, and WhatsApp or email notifications—eliminating duplicate data entry across finance and operations.",
      "You decide who can see or edit each module. Super Admins inspect real-time branch performance and audit logs at a glance, while department staff see only the focused workflows they need."
    ],
    "aboutMetrics": [
      {
        "label": "Everything in One Place",
        "value": "Staff, Data & Reports"
      },
      {
        "label": "Access Control",
        "value": "Admin & Staff Logins"
      },
      {
        "label": "Reports",
        "value": "One-Click Excel & PDF"
      }
    ],
    "mobileShowcase": {
      "image": "/images/services/erp-mob.webp",
      "badge": "Mobile Dashboard Experience",
      "heading": "Approve and track ERP tasks on mobile",
      "description": "Business doesn’t stop when you step away from your desk. Our ERP platforms are fully responsive, giving managers and staff instant access to live attendance, batch updates, and one-tap approval requests wherever they are.",
      "details": [
        "Instant one-tap approvals for managers on the move",
        "Real-time attendance and staff logs updated live",
        "Clean mobile interface designed for fast daily decisions"
      ]
    },
    "capabilitiesIntro": "Practical features built to save your team time every single day.",
    "growthSolutions": [
      {
        "title": "ERP Discovery & Scoping",
        "items": [
          "Department-by-Department Flow Audit",
          "Buy, Extend, or Custom Build Matrix",
          "Exception & Rush-Order Mapping",
          "Multi-Branch Permission Hierarchy",
          "Phased Rollout Without Downtime",
          "Zero Per-User License Lock-In"
        ]
      },
      {
        "title": "Sales, Quotes & CRM",
        "items": [
          "Lead Capture & Quote Generation",
          "Price Lists & Discount Approval Rules",
          "Sales Order to Delivery Tracking",
          "Customer Credit Limit Controls",
          "Pending Follow-Up & Pipeline Alerts",
          "Client Portal Order Visibility"
        ]
      },
      {
        "title": "Procurement & Purchasing",
        "items": [
          "Department Purchase Requisitions",
          "Tiered Budget Approval Workflows",
          "Vendor Rate & Lead-Time Comparison",
          "Automated Purchase Order (PO) Issue",
          "Goods Receipt Note (GRN) Matching",
          "Overdue Delivery Escalation Alerts"
        ]
      },
      {
        "title": "Multi-Branch Inventory",
        "items": [
          "Real-Time Stock Across Warehouses",
          "Batch, Serial & Expiry Tracking",
          "Inter-Branch Stock Transfer Logs",
          "Low-Stock Reorder Threshold Alerts",
          "Barcode & QR Scan Integration",
          "Physical Audit & Variance Reports"
        ]
      },
      {
        "title": "Finance & Tax Compliance",
        "items": [
          "Multi-Currency Invoice Generation",
          "Regional VAT & E-Invoicing Readiness",
          "Receivables & Payables Aging Reports",
          "Automated Payment & Expense Ledgers",
          "Xero, QuickBooks & Zoho Books Sync",
          "One-Click Audit-Ready PDF & Excel"
        ]
      },
      {
        "title": "HR, Attendance & Payroll",
        "items": [
          "Biometric & Mobile Attendance Sync",
          "Shift Scheduling & Overtime Rules",
          "Leave Requests & Manager Approvals",
          "Departmental Roster & Capacity View",
          "Salary Breakdown & Payslip Exports",
          "Role-Isolated Staff Self-Service"
        ]
      },
      {
        "title": "Excel & Legacy Migration",
        "items": [
          "SKU, Vendor & Client Deduplication",
          "Unified Unit & Naming Normalization",
          "Staging Trial Imports & Reconciliation",
          "Department Owner Data Sign-Off",
          "Time-Boxed Parallel Run Verification",
          "Zero Lost Opening Stock Balances"
        ]
      },
      {
        "title": "Mobile & Executive Control",
        "items": [
          "One-Tap Mobile Approval Workflows",
          "Live Branch KPI & Cashflow Dashboards",
          "WhatsApp & Email Deadline Alerts",
          "Immutable User Action Audit Trails",
          "100% Source-Code & Data Ownership",
          "Dedicated Training & Launch Support"
        ]
      }
    ],
    "capabilities": [
      {
        "title": "Workflow Automation",
        "description": "Turn slow paper forms and manual approvals into simple digital steps so your team finishes daily work in minutes instead of hours."
      },
      {
        "title": "ERP Admin Dashboards",
        "description": "See total counts, attendance trends, active batches, and important alerts on one clean screen with easy-to-read charts."
      },
      {
        "title": "Role-Based Access",
        "description": "Give different access levels to owners, managers, and staff so sensitive data stays safe and everyone sees only what they need."
      },
      {
        "title": "Inventory & Resources",
        "description": "Know exactly which rooms are occupied, what stock is available, and how resources are being used across your center or office."
      },
      {
        "title": "Email Alerts & Reminders",
        "description": "Send instant email updates, reminders, and warning flags automatically when forms are submitted or deadlines are missed."
      },
      {
        "title": "Excel Import & Export",
        "description": "Bring in your old Excel records easily and download clean reports anytime with a single click."
      }
    ],
    "educationalGuide": {
      "image": "/images/services/guide-erp.webp",
      "imageAlt": "SPANYX Custom ERP Software Architecture",
      "title": "Enterprise Cloud ERP Architecture & Operations Control",
      "intro": "Growing enterprises across global and GCC markets often outgrow spreadsheets and hit a wall with rigid, per-seat ERP licences. Here is how custom cloud ERP architecture unifies finance, inventory, and approvals.",
      "chapters": [
        {
          "id": "off-the-shelf-erp",
          "heading": "Custom Cloud ERP Built Around Your Operations",
          "paragraphs": [
            "ERP, or Enterprise Resource Planning, is software that connects functions such as purchase, stock, sales, accounts and staff records. Ready-made ERP suits businesses whose processes match the product and who want a proven system quickly. It struggles when teams must work around it in spreadsheets or pay for modules they never use. Custom ERP fits unusual workflows, but needs clear requirements and ongoing maintenance. Compare both over five years, not only at purchase."
          ],
          "table": {
            "caption": "Buy, extend, or build: choosing the right ERP path",
            "headers": [
              "Route",
              "Fits when",
              "Watch for"
            ],
            "rows": [
              [
                "Configure a packaged ERP",
                "Standard workflows match out of the box",
                "Per-user fees and adapting habits to software"
              ],
              [
                "Extend an open-source ERP",
                "Need core modules plus custom workflows",
                "Upgrade effort for custom code and hosting"
              ],
              [
                "Build custom ERP",
                "Proprietary process is your edge",
                "Requires clear scoping and ongoing maintenance"
              ]
            ]
          }
        },
        {
          "id": "tax-and-accounting-sync",
          "heading": "E-invoicing, VAT and accounting integration",
          "paragraphs": [
            "Businesses operating across Asia, the GCC, the Middle East, Europe and North America face strict invoicing and tax rules—including regional VAT, GST, and digital e-invoicing mandates. A well-structured ERP calculates multi-currency tax breakdowns accurately at the line-item level.",
            "Our ERP backends hold clean item tax codes, generate audit-ready invoice PDFs, and sync structured ledger entries with accounting platforms such as Xero, QuickBooks, or Zoho Books. Always confirm local regulatory applicability with your accountant, as rules vary by jurisdiction."
          ],
          "takeaways": [
            "Zero per-user licence fees from us with full source-code ownership.",
            "Clean accounting exports and multi-currency tax support."
          ]
        },
        {
          "id": "excel-to-erp-migration",
          "heading": "Zero-Disruption Legacy & Excel Data Migration",
          "paragraphs": [
            "Data migration is often the riskiest phase of an ERP rollout. Legacy spreadsheets almost always contain duplicate SKUs, inconsistent customer names, and missing unit conversions. Before importing, clean and standardize master data across products, vendors, customers, and staff.",
            "Run a trial import into staging, reconcile opening stock and account balances against your existing records, and run old and new systems side by side for a fixed cutover window. Appointing one owner per department to sign off on their records ensures trust from week one."
          ],
          "takeaways": [
            "Deduplicate SKU, vendor, and customer master records before cutover.",
            "Reconcile trial opening balances and run a time-boxed parallel check."
          ]
        },
        {
          "id": "multi-branch-inventory-approvals",
          "heading": "Multi-branch inventory and approvals",
          "paragraphs": [
            "Across branches, the value of ERP is one shared view of stock and approvals. A typical flow runs from purchase requisition to purchase order, goods receipt note (GRN), stock entry and payment. Approval limits can depend on amount, branch or role. Reorder levels can trigger alerts before stock runs out, and every transfer is recorded so differences can be traced."
          ],
          "table": {
            "caption": "Core ERP modules and starter operational reports",
            "headers": [
              "Module",
              "Core job",
              "Useful first report"
            ],
            "rows": [
              [
                "Sales & CRM",
                "Quotes, orders & client accounts",
                "Quotes awaiting follow-up"
              ],
              [
                "Purchasing",
                "Requisitions, approvals & POs",
                "Orders past delivery date"
              ],
              [
                "Inventory",
                "Stock by branch, batch or serial",
                "Items below reorder threshold"
              ],
              [
                "Finance & HR",
                "Invoices, ledgers, attendance & pay",
                "Aged receivables & leave exceptions"
              ]
            ]
          }
        },
        {
          "id": "custom-erp-cost-ownership",
          "heading": "Full Source-Code Ownership & Predictable ERP Cost",
          "paragraphs": [
            "The total cost of ownership for custom ERP covers discovery, UI/UX design, module engineering, data migration, team training, cloud hosting, and ongoing support. Because you own the codebase, you avoid escalating per-user seat licences as headcount grows.",
            "To keep budgets predictable and adoption smooth, start with the single operational module causing the most delay—typically order management or multi-branch inventory—launch it into production, and expand in phased releases."
          ]
        },
        {
          "id": "signs-business-needs-erp",
          "heading": "When Enterprises Outgrow Disconnected Spreadsheets",
          "paragraphs": [
            "Watch for warning signs such as orders being re-typed into multiple spreadsheets, warehouse stock counts differing from finance records, month-end reconciliation taking days of manual checking, and approvals getting lost inside chat threads.",
            "When leadership has to wait on one person to assemble a weekly status sheet, departments lack a single source of truth. Recording how often these delays happen gives you a concrete baseline to measure ROI after ERP deployment."
          ]
        },
        {
          "id": "how-to-write-erp-requirements",
          "heading": "Precision Operational Scoping & Process Mapping",
          "paragraphs": [
            "Describe real operational workflows rather than guessing screen layouts. For every process, document who initiates it, which fields are mandatory, who holds approval authority, what exceptions occur (such as partial deliveries or rush returns), and which management reports result.",
            "Prioritize each requirement as essential for day one, useful for phase two, or optional later. Involve the staff who execute daily entries alongside managers, because frontline operators spot edge cases that high-level summaries miss."
          ]
        },
        {
          "id": "why-erp-projects-struggle",
          "heading": "Why Our Phased ERP Rollouts Succeed",
          "paragraphs": [
            "ERP implementations usually stall due to vague scope, uncleaned legacy data, attempting a big-bang cutover across every department at once, or skipping user training. Generic demos also hide real-world edge cases like split shipments and credit holds.",
            "Reduce delivery risk with a phased rollout, a single empowered process owner on your team, realistic test data, and role-specific training sessions. Maintain a written change backlog so new feature ideas are scoped cleanly without delaying launch."
          ],
          "closingParagraph": "Pick the order, job, or purchase workflow that causes the most chasing—we will map which module should own each step and what can wait."
        }
      ]
    },
    "approachIntro": "How we build and set up your ERP system step by step.",
    "approach": [
      {
        "title": "Map Your Daily Operations",
        "description": "We review how your team handles orders, inventory, billing, and approvals today—replacing scattered spreadsheets with one clear cloud ERP workflow built around your business."
      },
      {
        "title": "Design Easy Staff Screens",
        "description": "We build clean, role-based dashboards so managers get instant reports and staff complete daily entries quickly without complex training."
      },
      {
        "title": "Connect Finance, Stock & Approvals",
        "description": "We unite inventory, purchasing, HR, and regional tax-ready invoicing in one secure system—with zero per-user license fees as your company grows."
      },
      {
        "title": "Migrate Data & Go Live Smoothly",
        "description": "We clean and import your existing Excel records, verify balances with your team, and launch in phases so daily operations never stop."
      }
    ],
    "ctaHeadline": "Ready to replace spreadsheets?",
    "ctaSubtext": "Tell us how your organization works and we will build a clean ERP system that fits your team.",
    "faqs": [
      {
        "question": "Why build a custom ERP instead of buying off-the-shelf software?",
        "answer": "Ready-made ERPs force your staff into rigid screens with unused features and recurring per-user license fees. A custom SPANYX ERP matches your exact daily operations—such as batch tracking, room occupancy, attendance, and approvals—with 100% ownership."
      },
      {
        "question": "Can you migrate our existing Excel spreadsheets and legacy records?",
        "answer": "Yes. We clean, validate, and import your existing Excel or CSV records during setup, and build one-click Excel and PDF report exports so your team transitions smoothly without losing historical data."
      },
      {
        "question": "Can managers and staff access the ERP on their phones?",
        "answer": "Yes. Every ERP interface we build is fully responsive across desktop, tablet, and mobile so managers can review live attendance, check resource status, and approve requests on the go."
      },
      {
        "question": "How do role-based logins protect sensitive operational data?",
        "answer": "Super Admins see complete analytics and financial summaries, while branch leads and staff members see only the specific modules and actions assigned to their role, backed by activity audit logs."
      },
      {
        "question": "Can our custom ERP generate GST-compliant invoices and sync with Tally?",
        "answer": "Yes. We build HSN/SAC tax calculations, GSTIN validation, e-invoicing readiness, and automated Tally or accounting ledger exports directly into your ERP workflow."
      },
      {
        "question": "How much does custom ERP software cost?",
        "answer": "The price depends on modules, branches, integrations and data migration. There is no per-user licence fee from us, but budget for hosting, support and any paid third-party services."
      },
      {
        "question": "Which ERP modules should we build first?",
        "answer": "Start where errors or delays cost most, often inventory, billing or approvals. Other modules can follow once that one is in daily use."
      },
      {
        "question": "Is cloud ERP safe?",
        "answer": "It can be, with role-based access, multi-factor login, encryption, tested backups and audit logs. Ask any supplier how restores are tested."
      },
      {
        "question": "Will staff need training?",
        "answer": "Yes. Role-based training on real tasks, plus short written guides, helps far more than one general demonstration."
      },
      {
        "question": "Can an ERP work with biometric devices?",
        "answer": "Often yes, if the device offers an API, database export or supported integration. Check the model first."
      },
      {
        "question": "Can ERP work offline?",
        "answer": "Cloud ERP normally needs internet. Offline support for specific tasks can be designed, but adds cost and sync rules."
      }
    ],
    "heroTitle": "Custom ERP Software Development Company",
    "heroImageAlt": "Custom ERP Software Development by Spanyx",
    "offerHeading": "ERP Solutions services we offer",
    "processHeading": "How We Build Custom ERP Software",
    "faqHeading": "ERP Solutions FAQs",
    "ctaButtonLabel": "Request an ERP Demo"
  },
  {
    "id": "business-websites",
    "slug": "business-websites",
    "shortLabel": "Custom Software",
    "title": "Custom Software Development",
    "subtitle": "Tailored web, mobile, and cloud software engineered for your exact workflows",
    "coverHeadline": "Custom Software Development Built to Scale",
    "coverSummary": "We design and develop high-speed corporate websites engineered for Core Web Vitals, technical SEO clarity, and B2B lead conversion. Built with semantic Next.js architecture, structured schema markup, and direct CRM or WhatsApp routing, every site earns buyer trust across Asia, the GCC, Europe, and global markets.",
    "image": "/images/services/we.webp",
    "mobileImage": "/images/services/we-768.webp",
    "heroHeadline": "High-conversion corporate website development engineered for Core Web Vitals and B2B SEO.",
    "heroIntro": "Spanyx designs and builds fast, custom corporate websites that explain what you do, earn trust and turn visitors into enquiries across Asia, the GCC, the Middle East, Europe and global markets.",
    "keyHighlights": [
      "A clear message for customers",
      "Fast on phones and laptops",
      "SEO-ready page structure",
      "Easy enquiry forms"
    ],
    "aboutHeadline": "A business website that explains itself in seconds",
    "aboutLead": "Visitors should quickly see what you offer, why they can trust you and how to reach you. We plan the content and page structure around those three questions.",
    "aboutBody": [
      "We build with Next.js, TypeScript and semantic HTML for companies across Asia, the GCC, the Middle East, Europe and global markets, without bulky page builders.",
      "Every website we deliver is built toward Core Web Vitals speed, structured JSON-LD schema, technical SEO readiness, and CRM/email lead routing—so your business looks credible from day one."
    ],
    "aboutMetrics": [
      {
        "label": "Speed",
        "value": "Fast Loading Pages"
      },
      {
        "label": "Mobile Friendly",
        "value": "Works on All Phones"
      },
      {
        "label": "Search Ready",
        "value": "Built for Google SEO"
      }
    ],
    "mobileShowcase": {
      "image": "/images/services/business-vid-poster.webp",
      "mobileImage": "/images/services/business-vid-poster-mob.webp",
      "video": "/videos/business-vid.mp4",
      "mobileVideo": "/videos/business-vid-mob.mp4",
      "badge": "Responsive Touch Architecture",
      "heading": "Mobile-first pages that drive enquiries",
      "description": "Most of your potential clients will discover your business from their phone. We design every page to load quickly on mobile data, with thumb-friendly buttons and direct WhatsApp or form routing that turns casual visits into qualified enquiries.",
      "details": [
        "Optimised for fast loading on mobile 4G and 5G connections",
        "Direct WhatsApp and one-tap click-to-call buttons",
        "Clean typography that is effortless to read on any screen"
      ]
    },
    "capabilitiesIntro": "Everything your company needs for a strong, reliable online presence.",
    "growthSolutions": [
      {
        "title": "Corporate Web Strategy",
        "items": [
          "10-Second Value Proposition Clarity",
          "Dedicated Page-Per-Service Silos",
          "Buyer-Intent Information Architecture",
          "Competitive Positioning & Messaging",
          "Regional Localization Without Bloat",
          "Conversion-Focused Page Hierarchy"
        ]
      },
      {
        "title": "Custom Next.js Engineering",
        "items": [
          "Zero Slow Page-Builder Templates",
          "Server-Rendered HTML for Instant Crawl",
          "Modular TypeScript & React Components",
          "Clean Semantic Landmark Markup",
          "Self-Hosted Optimized Font Delivery",
          "100% Codebase & Domain Ownership"
        ]
      },
      {
        "title": "Core Web Vitals Speed",
        "items": [
          "LCP Under 2.5s on Mobile Networks",
          "INP Under 200ms Interaction Speed",
          "CLS Under 0.1 Zero Layout Jumping",
          "Next-Gen AVIF & WebP Image Pipelines",
          "Minimal JavaScript Payload Budgets",
          "Aggressive Edge & Static Caching"
        ]
      },
      {
        "title": "Technical SEO & Schema",
        "items": [
          "Unique Titles, Meta & Canonical Tags",
          "Single H1 & Logical Heading Order",
          "Organization & Service JSON-LD",
          "BreadcrumbList & FAQ Structured Data",
          "Automated XML Sitemap & Robots Rules",
          "Clean Internal Linking Architecture"
        ]
      },
      {
        "title": "Conversion & Lead Capture",
        "items": [
          "Frictionless Short Enquiry Forms",
          "Direct WhatsApp & Click-to-Call CTAs",
          "Instant CRM, Email & Webhook Sync",
          "UTM Campaign Attribution Tracking",
          "Honeypot & Rate-Limit Spam Defense",
          "Consent-Aware Analytics Integration"
        ]
      },
      {
        "title": "Zero-Loss Redesigns",
        "items": [
          "Full Legacy URL & Traffic Inventory",
          "Permanent 301/308 Redirect Mapping",
          "High-Performing Copy Preservation",
          "Post-Launch Search Console Monitoring",
          "Zero Broken Backlink Equity Drops",
          "Smooth Staging-to-Live Cutover"
        ]
      },
      {
        "title": "Accessibility & Compliance",
        "items": [
          "WCAG 2.2 AA Contrast & Typography",
          "Full Keyboard Navigation & Focus Rings",
          "Descriptive Image Alt Attributes",
          "Reduced-Motion Media Query Support",
          "Privacy Policy & Cookie Consent Ready",
          "HTTPS & Security Header Hardening"
        ]
      },
      {
        "title": "Content & Ongoing Care",
        "items": [
          "Easy Team Content & Blog Publishing",
          "Case Study & Proof Module Templates",
          "Monthly Form & Webhook Health Checks",
          "Dependency & Security Patch Updates",
          "Tested Cloud Backups & Restores",
          "Responsive 320px–2560px QA"
        ]
      }
    ],
    "capabilities": [
      {
        "title": "Custom Website Design",
        "description": "Fresh, modern page layouts designed around your brand colors and business goals—never copied from cheap templates."
      },
      {
        "title": "Lead Generation Pages",
        "description": "Clear service pages, call-to-action buttons, and simple contact forms that make it easy for visitors to reach out to you."
      },
      {
        "title": "Mobile-Responsive Design",
        "description": "Most people browse on their phones. We make sure your website looks great and is easy to tap on every screen size."
      },
      {
        "title": "Easy Content Updates",
        "description": "Need to change text, add a new service, or post an update? We make it simple for your team to keep the website fresh."
      },
      {
        "title": "Technical SEO Setup",
        "description": "Proper page titles, clean code, and fast image loading so customers can find your business more easily on Google."
      },
      {
        "title": "WhatsApp, Email & CRM Links",
        "description": "Connect your website forms directly to your email, WhatsApp, or sales tools so you never miss a customer lead."
      }
    ],
    "educationalGuide": {
      "image": "/images/services/guide-website.webp",
      "imageAlt": "SPANYX High-Conversion Corporate Website Architecture",
      "title": "High-Conversion Corporate Web Engineering & B2B SEO",
      "intro": "A modern corporate website is not a static brochure—it is a fast, crawlable acquisition asset engineered for Google Search, AI-search visibility, and qualified B2B enquiries.",
      "chapters": [
        {
          "id": "page-builders-speed",
          "heading": "Custom Next.js Speed vs Bloated Page Builders",
          "paragraphs": [
            "Page builders make editing easy, but heavy themes and many plugins can load scripts and styles a page never uses. That can slow mobile visitors. Speed is commonly judged with Core Web Vitals: Largest Contentful Paint (loading) should be within 2.5 seconds, Interaction to Next Paint (responsiveness) within 200 milliseconds and Cumulative Layout Shift (stability) at 0.1 or less. A well-built site on any platform can meet these—targeting fast LCP and minimal layout shift."
          ],
          "table": {
            "caption": "Core Web Vitals targets for business websites",
            "headers": [
              "Measure",
              "What it describes",
              "Target"
            ],
            "rows": [
              [
                "Largest Contentful Paint (LCP)",
                "How soon the main content appears",
                "2.5 seconds or less"
              ],
              [
                "Interaction to Next Paint (INP)",
                "How quickly the page reacts to input",
                "200 milliseconds or less"
              ],
              [
                "Cumulative Layout Shift (CLS)",
                "How much the layout jumps while loading",
                "0.1 or less"
              ]
            ]
          }
        },
        {
          "id": "technical-seo-schema",
          "heading": "Technical SEO and schema markup",
          "paragraphs": [
            "Technical SEO ensures search engines and AI answer engines can crawl, parse, and index every service page accurately. The core foundations include unique title tags, one clear H1, logical H2/H3 hierarchy, clean canonical URLs, an automated XML sitemap, and descriptive internal links.",
            "Structured JSON-LD schema—such as Organization, Service, and BreadcrumbList—expresses your capabilities in machine-readable form. Combined with authoritative, buyer-focused copy, these technical signals help high-intent pages rank sustainably."
          ],
          "takeaways": [
            "Semantic HTML hierarchy with clean canonicals and automated XML sitemaps.",
            "Verified Organization, Service, and BreadcrumbList JSON-LD structured data."
          ]
        },
        {
          "id": "global-and-gcc-buyers",
          "heading": "Built for Enterprise Buyers Across Global Markets",
          "paragraphs": [
            "Enterprise buyers across Asia, the GCC, the Middle East, Europe and North America want to confirm within seconds what you offer, which regions you serve, and how to reach your team. Showcase relevant work, clear capabilities, and frictionless contact channels.",
            "Direct WhatsApp links and click-to-call buttons perform especially well on mobile across GCC and international markets. When targeting multiple regions, provide genuinely tailored regional context rather than duplicating identical pages with swapped location names."
          ]
        },
        {
          "id": "lead-tracking-conversion",
          "heading": "Lead tracking and conversion",
          "paragraphs": [
            "Conversion means a visitor taking a useful step, such as sending an enquiry or calling. Each page needs one main action, short forms and proof near the decision. Record where enquiries come from with UTM tags and analytics, with appropriate consent. Then improve the pages with traffic but few enquiries. Test one change at a time where volume allows."
          ],
          "takeaways": [
            "Built toward WCAG 2.2 AA accessibility with clear contrast and keyboard focus.",
            "UTM campaign attribution and consent-aware analytics built into enquiry forms."
          ]
        },
        {
          "id": "redesign-without-seo-loss",
          "heading": "Zero-Loss Website Redesigns & Redirect Engineering",
          "paragraphs": [
            "A website redesign risks losing hard-earned search rankings when legacy URLs change without redirects or high-performing copy is stripped out. Before launch, we audit every existing URL, preserve pages with proven traffic, and map permanent 301/308 redirects for moved addresses.",
            "Immediately after launch, we submit the updated XML sitemap and monitor Google Search Console for crawl anomalies or 404 spikes so organic visibility transitions smoothly."
          ]
        },
        {
          "id": "pages-every-site-needs",
          "heading": "Complete Corporate Site Architecture",
          "paragraphs": [
            "Most B2B companies need a focused homepage, dedicated pages for each core service, an authoritative about page, proof such as case studies or project galleries, a frictionless contact page, and transparent legal policies.",
            "Giving each primary service its own dedicated URL allows that page to answer one clear buyer intent and rank for specific commercial keywords—whereas bundling everything onto one generic page dilutes relevance."
          ]
        },
        {
          "id": "write-clear-copy",
          "heading": "Clear, High-Trust Executive Positioning",
          "paragraphs": [
            "Lead with the customer’s operational problem and state plainly how your team solves it. Use scannable headings that make sense on their own, concise paragraphs, and concrete technical explanations rather than vague marketing slogans.",
            "Replace generic claims with verifiable detail: walk through your engineering process, architecture choices, and deliverables, and place a clear call to action right where a buyer is ready to enquire."
          ]
        },
        {
          "id": "security-and-maintenance",
          "heading": "Ongoing Security, Uptime & Lead Reliability",
          "paragraphs": [
            "A launched corporate website still requires disciplined operational care: enforce HTTPS, keep npm/framework dependencies patched, protect enquiry forms against automated spam, restrict admin access with multi-factor authentication, and maintain tested backups.",
            "Test contact form delivery and CRM webhooks monthly so a silent email configuration error never drops qualified leads, and keep domain and DNS accounts under your company’s direct ownership."
          ],
          "closingParagraph": "Send us your current website address—or a short description if you are starting fresh—and the main action you want visitors to take."
        }
      ]
    },
    "approachIntro": "A simple, clear process from first idea to launch day.",
    "approach": [
      {
        "title": "Structure Pages for Buyers & SEO",
        "description": "We organize your homepage, dedicated service pages, and enquiry paths so customers understand your offer in seconds and search engines index every capability."
      },
      {
        "title": "Design for Trust & Mobile Speed",
        "description": "We craft clean corporate layouts with readable typography and fast mobile performance that make your brand look established on every screen."
      },
      {
        "title": "Engineer with Clean Next.js & Schema",
        "description": "We build without slow page builders—delivering green Core Web Vitals, technical SEO metadata, and direct WhatsApp, email, and CRM lead routing."
      },
      {
        "title": "Launch Safely & Protect Rankings",
        "description": "We test every form and redirect, connect your domain, and submit your sitemap so your new business website starts converting leads from day one."
      }
    ],
    "ctaHeadline": "Ready for a website that wins trust?",
    "ctaSubtext": "Let’s build a clean, fast business website that makes your company stand out.",
    "faqs": [
      {
        "question": "Do you use pre-made templates or build custom business websites?",
        "answer": "Every SPANYX website is custom-designed and coded from scratch around your brand, services, and conversion goals—never generic or bloated templates."
      },
      {
        "question": "How are your websites optimized to generate customer inquiries?",
        "answer": "We structure clear value messaging, thumb-friendly mobile layouts, sub-second page speeds, direct WhatsApp and click-to-call triggers, and clean inquiry forms routed straight to your email or CRM."
      },
      {
        "question": "Are SPANYX websites built for Google Search (SEO)?",
        "answer": "Yes. We ship clean semantic HTML, structured metadata, OpenGraph tags, XML sitemaps, optimized Next-Gen images (WebP/AVIF), and strong Core Web Vitals out of the box."
      },
      {
        "question": "Can our team update text, services, or blog posts easily after launch?",
        "answer": "Yes. We provide clean admin controls or structured content workflows so your team can update pages, publish articles, and add updates without needing to write code."
      },
      {
        "question": "Can you redesign our existing website without losing Google search rankings?",
        "answer": "Yes. We audit all existing URLs, preserve high-performing content, configure permanent 301/308 redirects for changed slugs, and upgrade structured data and Core Web Vitals so rankings strengthen after launch."
      },
      {
        "question": "How much does a business website cost?",
        "answer": "Cost depends on the number of pages, custom design, content, integrations and whether an old site must be migrated. You get a written scope and estimate before work starts."
      },
      {
        "question": "How long until a new website ranks on Google?",
        "answer": "It often takes weeks to months and depends on competition, content quality and your site’s reputation. No one can promise a position."
      },
      {
        "question": "Do we need a CMS?",
        "answer": "If your team publishes or edits often, a content management system helps. For pages that rarely change, a simpler setup costs less to maintain."
      },
      {
        "question": "What should we prepare before the project?",
        "answer": "Your services, ideal customers, proof such as projects or testimonials, brand files and a list of sites you like."
      },
      {
        "question": "Should we use WordPress or Next.js?",
        "answer": "WordPress suits teams wanting familiar editing and plugins. Next.js suits custom design and app-like features. Choose by who maintains it."
      },
      {
        "question": "Do you write the website content too?",
        "answer": "Content works best as a joint effort: you supply facts and examples, and the structure and wording are refined together. Confirm scope in the estimate."
      }
    ],
    "heroTitle": "Custom Software Development Company",
    "heroImageAlt": "Custom Software Development Company by Spanyx",
    "offerHeading": "Custom Software Development services we offer",
    "processHeading": "How We Build Custom Software",
    "faqHeading": "Custom Software Development FAQs",
    "ctaButtonLabel": "Get a Software Quote"
  },
  {
    "id": "scroll-driven-animations",
    "slug": "scroll-driven-animations",
    "shortLabel": "Animations",
    "title": "Scroll-Driven Animations",
    "subtitle": "Plot twist — you're literally experiencing one right now",
    "coverHeadline": "Scroll-Driven Websites Built for Fast Engagement",
    "coverSummary": "We engineer scroll-driven and WebGL2 interactive websites that turn complex product stories into smooth, GPU-accelerated visual sequences. Every experience preserves crawlable semantic HTML, mobile frame-rate stability, and reduced-motion accessibility without sacrificing search visibility.",
    "image": "/images/services/scroll-poster.webp",
    "mobileImage": "/images/services/scroll-poster-mob.webp",
    "ogImage": "/images/services/scroll-showcase.webp",
    "video": "/videos/scroll.mp4",
    "mobileVideo": "/videos/scroll-mob.mp4",
    "heroHeadline": "GPU-accelerated GSAP scroll animations and interactive WebGL2 product storytelling.",
    "heroIntro": "Plot twist: you’re experiencing one right now. Spanyx builds GSAP and WebGL2 scroll experiences for global product launches that tell your story without giving up usability.",
    "keyHighlights": [
      "Smooth scroll motion",
      "Stacked and pinned sections",
      "Interactive product reveals",
      "Tuned for all devices"
    ],
    "aboutHeadline": "Turn a flat page into a story people scroll",
    "aboutLead": "Well-timed motion guides the eye: headlines fade, cards stack and product details appear as visitors scroll. Every effect should help explain something.",
    "aboutBody": [
      "We use GSAP ScrollTrigger, GPU-friendly transforms and WebGL2 or Canvas, keep the text in crawlable HTML and respect reduced-motion settings.",
      "Unlike heavy templates that stall on mobile data or block search crawlers, our Next.js scroll-storytelling pages serve semantic HTML, pre-buffer video frames only as sections approach the viewport, and tune transitions for smooth 60fps motion across laptops and phones with minimal layout shift."
    ],
    "aboutMetrics": [
      {
        "label": "Smoothness",
        "value": "Smooth 60fps Motion"
      },
      {
        "label": "Style",
        "value": "Clean & Purposeful"
      },
      {
        "label": "Experience",
        "value": "Memorable Storytelling"
      }
    ],
    "mobileShowcase": {
      "image": "/images/services/scroll-2-poster.webp",
      "mobileImage": "/images/services/scroll-2-poster-mob.webp",
      "video": "/videos/scroll-2.mp4",
      "mobileVideo": "/videos/scroll-2-mob.mp4",
      "badge": "Fluid Touch Storytelling",
      "heading": "Smooth scroll storytelling on touch",
      "description": "Interactive storytelling should feel natural under your thumb on mobile as well as on a desktop trackpad. We optimize GPU rendering for smooth 60 FPS on modern iOS and Android devices without jitter or scroll hijacking.",
      "details": [
        "Tuned for 60 FPS on modern iOS and Android devices",
        "Natural touch gestures that never hijack or lock your scroll",
        "Lightweight code and lazy media to protect phone battery life"
      ]
    },
    "capabilitiesIntro": "Interactive scroll effects we can build into your website or product launch page.",
    "growthSolutions": [
      {
        "title": "Scroll Storyboarding",
        "items": [
          "Viewport-by-Viewport Narrative Pacing",
          "Clear Product Assembly Sequences",
          "Pinned Explanatory Feature Reveals",
          "Zero-Distraction CTA Placement",
          "Static Fallback State Planning",
          "Concise Scene Duration Control"
        ]
      },
      {
        "title": "GSAP ScrollTrigger Engine",
        "items": [
          "GPU-Composited Transform & Opacity",
          "Calibrated Scrub & Easing Physics",
          "Zero Forced Layout Reflows",
          "Clean Trigger Teardown on Navigation",
          "Responsive Resize Geometry Refresh",
          "Native Browser Scroll Preservation"
        ]
      },
      {
        "title": "WebGL2 & 3D Shaders",
        "items": [
          "Interactive Canvas Product Reveals",
          "Aperture & Perspective Transitions",
          "Off-Screen Canvas Render Pausing",
          "Compressed Texture & Asset Loading",
          "High-DPI Retina Display Scaling",
          "Hardware-Accelerated Frame Pacing"
        ]
      },
      {
        "title": "SEO-Safe Scrollytelling",
        "items": [
          "100% Real Crawlable Semantic HTML",
          "Never Trapping Copy Inside Canvas",
          "Instant Initial Text Readability",
          "Full Heading & Schema Indexing",
          "Clean Anchor Link & Back-Button Sync",
          "Search & AI-Crawler Friendly Markup"
        ]
      },
      {
        "title": "Zero-CLS & Fast Media",
        "items": [
          "Explicit Media Dimensions Reserved",
          "Fast-Start MP4 Video Compression",
          "Lightweight Poster-First Rendering",
          "Just-In-Time Section Pre-Buffering",
          "CLS Kept Strictly Below 0.05",
          "Zero Jank During Rapid Scrolling"
        ]
      },
      {
        "title": "Mobile Touch Tuning",
        "items": [
          "Simplified Vertical Mobile Sequences",
          "Dynamic Address-Bar Height Handling",
          "Zero Hover-Dependent Interactions",
          "Readable Typography Without Zooming",
          "Real Android & iOS Device Profiling",
          "Thermal & Battery-Friendly Budgets"
        ]
      },
      {
        "title": "Accessibility & Control",
        "items": [
          "Strict prefers-reduced-motion Support",
          "Calm Static View When Motion Is Off",
          "Keyboard & Screen-Reader Landmarks",
          "No Disorienting Scroll-Jacking Locks",
          "Visible Focus States on All Controls",
          "WCAG 2.2 AA Contrast Compliance"
        ]
      },
      {
        "title": "Performance & Optimization",
        "items": [
          "Fixing Laggy Existing Animated Sites",
          "Main-Thread Long-Task Elimination",
          "Repaint & Blur-Layer Reduction",
          "Scroll Depth & CTA Conversion Tracking",
          "Before/After Frame-Rate Benchmarks",
          "Clean Next.js App Router Integration"
        ]
      }
    ],
    "capabilities": [
      {
        "title": "Full-Screen Story Sections",
        "description": "Hold the screen in place while headlines and visuals smoothly fade and change as the user scrolls down."
      },
      {
        "title": "Stacked Card Showcases",
        "description": "Let visitors flip through your services or projects in a smooth, layered card stack—just like our We Create section."
      },
      {
        "title": "Product Reveal Animations",
        "description": "Highlight different parts of your product or app one step at a time as the user scrolls down the page."
      },
      {
        "title": "Animated Backgrounds",
        "description": "Add tasteful moving starfields, soft light effects, or interactive canvas backgrounds that don’t slow down the page."
      },
      {
        "title": "Micro-Interactions",
        "description": "Buttons and contact pages that open with fluid, natural motion instead of harsh, sudden pop-ups."
      },
      {
        "title": "Animation Speed Tuning",
        "description": "Have an existing animated site that feels laggy? We fix stuttery scroll effects so they run smoothly."
      }
    ],
    "educationalGuide": {
      "image": "/images/services/guide-animation.webp",
      "imageAlt": "SPANYX Scroll-Driven Animation Architecture",
      "title": "High-Frame-Rate Scrollytelling & Interactive Web Engineering",
      "intro": "Interactive storytelling keeps global visitors engaged—but only when engineered cleanly. Here is how SPANYX achieves fluid scroll choreography while preserving Core Web Vitals and search crawlability.",
      "chapters": [
        {
          "id": "gsap-vs-scrolljacking",
          "heading": "GSAP motion vs scroll-jacking",
          "paragraphs": [
            "Scroll-driven animation ties movement to the reader’s scroll position. Scroll-jacking goes further and takes over normal scrolling, which can feel slow or confusing. Good implementations keep native scrolling and animate mainly transform and opacity, which browsers can usually process efficiently. Animating width, height or top forces more layout work and often causes stutter on mid-range phones."
          ],
          "table": {
            "caption": "When scroll animation helps vs when it hurts usability",
            "headers": [
              "Good use",
              "Why it works",
              "Poor use",
              "Why to avoid"
            ],
            "rows": [
              [
                "Product assembly reveals",
                "Visual sequence clarifies structure",
                "Fading every text paragraph",
                "Delays reading speed"
              ],
              [
                "Step-by-step process stories",
                "Focuses attention one beat at a time",
                "Checkout & complex forms",
                "Adds friction to conversion"
              ],
              [
                "Flagship launch microsites",
                "Builds memorable narrative pacing",
                "Hijacking scroll wheel speed",
                "Takes control away from visitor"
              ]
            ]
          }
        },
        {
          "id": "fast-media-accessibility",
          "heading": "Fast media and accessibility",
          "paragraphs": [
            "Large videos and textures are the usual cause of slow animated pages. Compress them, show a lightweight poster first and load media only as its section approaches. Keep headlines and body copy as real HTML rather than text drawn on a canvas. Some people feel unwell with strong motion, so honour the prefers-reduced-motion setting with a calm static version."
          ],
          "takeaways": [
            "GPU-composited GSAP ScrollTrigger transitions without scroll hijacking.",
            "Full semantic HTML ensures search engines index every headline and story section."
          ]
        },
        {
          "id": "best-uses-scrollytelling",
          "heading": "Best uses for scrollytelling",
          "paragraphs": [
            "Scrollytelling works best when sequence and spatial clarity matter: demonstrating how hardware or software is assembled, walking through a multi-step engineering workflow, or revealing architectural milestones in order.",
            "Flagship product launches, property showcases, and annual impact reports benefit strongly from scroll choreography. By contrast, pages where visitors want immediate answers—such as pricing tables or support docs—should stay static and scannable."
          ]
        },
        {
          "id": "preventing-layout-shift",
          "heading": "Zero-CLS Layout Stability Under Scroll Motion",
          "paragraphs": [
            "Cumulative Layout Shift (CLS) measures unexpected movement of visible content while a page loads or animates. Pinned scroll sections can trigger CLS if container heights are calculated late or media elements lack reserved aspect ratios.",
            "We set explicit dimensions in advance, recalculate ScrollTrigger geometry cleanly on resize, and tear down animation instances on route transitions—testing back-button navigation and anchor jumps to keep CLS well below 0.05."
          ],
          "takeaways": [
            "Reserve explicit width/height and aspect ratios for all video and canvas containers.",
            "Cleanly kill and refresh ScrollTrigger timelines on navigation and viewport resize."
          ]
        },
        {
          "id": "fixing-laggy-animations",
          "heading": "Diagnosing & Eliminating Animation Frame Drops",
          "paragraphs": [
            "To diagnose a stuttery animated site, profile it on a real mid-range smartphone rather than a high-end workstation. Browser performance traces quickly expose long main-thread tasks, expensive repaints, and oversized video or texture downloads.",
            "Typical fixes include compressing media into fast-start streams, reducing simultaneous blur/filter layers, throttling scroll listeners, and pausing WebGL canvas rendering whenever a section scrolls out of view."
          ]
        },
        {
          "id": "plan-scroll-storyboard",
          "heading": "Structured Interactive Narrative Choreography",
          "paragraphs": [
            "Start by listing the single core idea each viewport beat should communicate, in exact narrative order. Sketch what enters, pins, transforms, and exits as the visitor scrolls—along with the fallback static state when motion is disabled.",
            "Keep interactive scenes concise so visitors never feel trapped inside an endless scroll lock. Finalizing the storyboard before visual production avoids costly re-engineering once timelines are coded."
          ]
        },
        {
          "id": "scroll-effects-mobile",
          "heading": "Tuned Touch Physics for Mobile Devices",
          "paragraphs": [
            "Mobile phones have narrower viewports, shifting browser address bars, and tighter thermal/GPU budgets. A multi-column pinned layout on desktop often reads far better as a simple vertical sequence on mobile.",
            "Ensure body text remains readable without zooming, never hide critical CTAs behind desktop hover states, and verify frame rates on physical iOS and Android devices."
          ]
        },
        {
          "id": "measuring-animation-impact",
          "heading": "Measurable Engagement & Conversion Impact",
          "paragraphs": [
            "Every motion effect should justify its engineering cost. Compare scroll depth, primary CTA click-through rates, and mobile Core Web Vitals before and after introducing scrollytelling.",
            "Watch real users navigate the page: friction becomes obvious immediately. If visitors rush past a slow reveal or miss key product facts, tighten the scrub distance or simplify the transition."
          ],
          "closingParagraph": "Tell us what visitors struggle to understand about your product—we will suggest whether scroll motion solves it and sketch the sequence."
        }
      ]
    },
    "approachIntro": "How we plan and build scroll animations that feel natural and never lag.",
    "approach": [
      {
        "title": "Storyboard Your Product Story",
        "description": "We plan each scroll beat around one clear message so interactive motion explains your product better and keeps visitors engaged longer."
      },
      {
        "title": "Tune Smooth Pacing & Timing",
        "description": "We fine-tune every scroll reveal and transition so movement feels natural, never traps the reader, and keeps calls to action easy to click."
      },
      {
        "title": "Code Fast, SEO-Safe Animations",
        "description": "We use GPU-accelerated GSAP ScrollTrigger and clean HTML so Google reads every headline while Core Web Vitals stay fast."
      },
      {
        "title": "Verify on Mobile & Desktop",
        "description": "We test frame rates on real phones, trackpads, and reduced-motion settings so your scroll-driven website runs smoothly for every visitor."
      }
    ],
    "ctaHeadline": "Want your story to move like this?",
    "ctaSubtext": "Want a website with smooth, eye-catching scroll animations like this one? Let’s build it together.",
    "faqs": [
      {
        "question": "Will scroll-driven animations slow down our website or hurt SEO?",
        "answer": "No. We build animations using GPU-accelerated transforms, GSAP ScrollTrigger, and lazy-loaded media so pages maintain 60fps performance, fast loading, and clean crawlable HTML for SEO."
      },
      {
        "question": "Do scroll animations work smoothly on iOS and Android touchscreens?",
        "answer": "Yes. We tune touch pacing and viewport triggers specifically for mobile devices without hijacking or locking natural finger scrolling."
      },
      {
        "question": "Can you fix or optimize an existing animated site that feels laggy?",
        "answer": "Yes. We audit layout thrashing, heavy image/video payloads, and unoptimized scroll listeners to restore smooth, responsive motion across laptops and phones."
      },
      {
        "question": "How much does a scroll animation website cost?",
        "answer": "It depends on the number of animated scenes, custom visuals or 3D work, and mobile tuning. We estimate after agreeing the scroll storyboard."
      },
      {
        "question": "Do your scroll animations respect prefers-reduced-motion accessibility?",
        "answer": "Yes. Visitors who enable reduced motion in their OS or browser automatically receive a clean, accessible static presentation without disorienting parallax or rapid transitions."
      },
      {
        "question": "What types of businesses benefit most from scroll-driven product showcases?",
        "answer": "Hardware and SaaS product launches, D2C flagship brands, luxury real estate developments, and technology companies looking to differentiate from generic corporate templates."
      },
      {
        "question": "What is GSAP ScrollTrigger?",
        "answer": "It is a widely used GSAP plugin that starts or controls animations as elements move through the screen, including pinning a section in place."
      },
      {
        "question": "Should every website use scroll animation?",
        "answer": "No. Use it where motion explains something. Pages built for quick tasks are usually better kept simple."
      },
      {
        "question": "Do you need 3D or WebGL for this?",
        "answer": "Often not. Many effective stories use ordinary HTML and CSS transforms. WebGL suits true 3D or heavy visual effects."
      },
      {
        "question": "Can animation be added to an existing site?",
        "answer": "Often yes. It depends on the framework and layout, so we review the code before promising it."
      },
      {
        "question": "Do you need video for scroll storytelling?",
        "answer": "No. Type, images, SVG and CSS can tell many stories with smaller downloads."
      }
    ],
    "heroTitle": "Scroll Animation Website Development",
    "heroImageAlt": "Scroll Animation Website Development by Spanyx",
    "offerHeading": "Scroll-Driven Animations services we offer",
    "processHeading": "How We Build Scroll-Driven Websites",
    "faqHeading": "Scroll-Driven Animations FAQs",
    "ctaButtonLabel": "Plan Your Scroll Story"
  },
  {
    "id": "brand-portfolio-websites",
    "slug": "brand-portfolio-websites",
    "shortLabel": "Portfolios",
    "title": "Brand & Portfolio Websites",
    "subtitle": "Standout websites to showcase your brand, creative work, and story",
    "coverHeadline": "Custom Brand Websites Built for Market Leaders",
    "coverSummary": "We craft custom brand and portfolio websites for architecture studios, hospitality groups, and creative leaders who demand editorial precision. Built with responsive AVIF/WebP galleries, zero layout shift, and clean case-study SEO, your work loads quickly and converts across every screen.",
    "image": "/images/services/brand.jpeg",
    "mobileImage": "/images/services/brand-768.webp",
    "heroHeadline": "Show your best work in a way people will remember.",
    "heroIntro": "Custom websites for studios, hospitality brands and founders across Asia, the GCC, the Middle East, Europe and global markets whose work deserves more than a template: distinct design, sharp galleries and simple updates.",
    "keyHighlights": [
      "A look made for your brand",
      "Clean project galleries",
      "Crisp image display",
      "Add new projects easily"
    ],
    "aboutHeadline": "Your work shouldn’t look like a template",
    "aboutLead": "People judge quality by how you present it. We use considered typography, space and layout so your projects stay at the centre.",
    "aboutBody": [
      "We design for architecture and interior studios, creative agencies, hospitality brands and founders across Asia, the GCC, the Middle East, Europe and global markets.",
      "Every visual gallery is engineered on Next.js with responsive AVIF/WebP image pipelines, aspect-ratio locking to prevent layout shift, and compressed MP4 video streaming—delivering editorial presentation with fast page speeds."
    ],
    "aboutMetrics": [
      {
        "label": "Design",
        "value": "100% Custom Made"
      },
      {
        "label": "Visuals",
        "value": "Sharp Photo & Video"
      },
      {
        "label": "Feel",
        "value": "Clean & Memorable"
      }
    ],
    "mobileShowcase": {
      "image": "/images/services/brand-mob.webp",
      "badge": "Pocket Portfolio",
      "heading": "A portfolio that shines on phones",
      "description": "When you share your link over WhatsApp or email, your portfolio needs to leave a strong executive impression. Every case study, photograph, and typography choice is tuned for high-density mobile screens.",
      "details": [
        "Editorial-grade typography and balanced spacing",
        "High-resolution imagery optimised to load quickly on mobile",
        "Frictionless contact button always within thumb reach"
      ]
    },
    "capabilitiesIntro": "Designed to highlight your brand identity, projects, and story with clarity.",
    "growthSolutions": [
      {
        "title": "Editorial Brand Direction",
        "items": [
          "Bespoke Typography & Grid Systems",
          "Zero Generic Agency Templates",
          "Considered Whitespace & Pacing",
          "Tailored Color & Surface Hierarchy",
          "Studio, Architecture & Luxury Focus",
          "Memorable First-Screen Positioning"
        ]
      },
      {
        "title": "High-Converting Case Studies",
        "items": [
          "Client Brief, Constraints & Outcome",
          "Before-and-After Visual Comparisons",
          "Process Sketches & Material Details",
          "Dedicated Project Detail URLs",
          "Direct Enquiry Links Per Project",
          "Curated 6–12 Flagship Showcase Flow"
        ]
      },
      {
        "title": "Retina Image & Video Speed",
        "items": [
          "Next-Gen AVIF & WebP Compression",
          "Responsive Multi-Size Srcset Delivery",
          "Aspect-Ratio Locking (Zero CLS)",
          "Fast-Start MP4 Loop Optimization",
          "Priority Hero & Lazy Deep Galleries",
          "True-Color Accuracy Across Screens"
        ]
      },
      {
        "title": "Visual Search & SEO",
        "items": [
          "Descriptive Accessibility Alt Text",
          "Project-Specific Titles & Meta Tags",
          "Structured CreativeWork & Org Schema",
          "Clean Category & Discipline Silos",
          "Regional & Specialty Discoverability",
          "Related Project Internal Linking"
        ]
      },
      {
        "title": "Pocket & Social Polish",
        "items": [
          "Executive Mobile Viewing Experience",
          "Crisp WhatsApp & LinkedIn Link Cards",
          "Custom OpenGraph Image Previews",
          "Thumb-Reach Contact Triggers",
          "Fluid Touch Gallery Navigation",
          "High-Density Phone Screen Tuning"
        ]
      },
      {
        "title": "Easy Portfolio Publishing",
        "items": [
          "Structured Project CMS Fields",
          "Consistent Grids Without Layout Breaks",
          "Swap Featured Work in Seconds",
          "Archive Outdated Commissions Cleanly",
          "Zero Developer Needed for Updates",
          "Staging Preview Before Publishing"
        ]
      },
      {
        "title": "Client Brief Conversion",
        "items": [
          "Clear Commission Scope & Regions",
          "Frictionless 4-Field Enquiry Forms",
          "Direct Email & WhatsApp Routing",
          "Expected Response-Time Clarity",
          "Spam-Protected Submission Handling",
          "Inquiry Attribution Analytics"
        ]
      },
      {
        "title": "Craft & Reliability",
        "items": [
          "Subtle Hardware-Accelerated Motion",
          "Zero Blocking Splash-Screen Delays",
          "Cross-Browser Safari & Chrome QA",
          "Full Codebase & Asset Ownership",
          "HTTPS & Automated Cloud Backups",
          "Long-Term Editorial Support"
        ]
      }
    ],
    "capabilities": [
      {
        "title": "Custom Brand Design",
        "description": "Colors, fonts, and layouts chosen specifically to match your brand’s personality and style."
      },
      {
        "title": "Project & Case Study Pages",
        "description": "Dedicated pages to show off your best projects with before-and-after visuals, client results, and full photo sets."
      },
      {
        "title": "Fast Image Galleries",
        "description": "Display large, sharp photos and videos in their true proportions without making the page slow to load."
      },
      {
        "title": "Brand Story & Team Pages",
        "description": "Share how your brand started, what you stand for, and the people behind the work in a warm, engaging way."
      },
      {
        "title": "Smooth Page Transitions",
        "description": "Subtle hover effects and clean transitions between projects that make browsing your portfolio a pleasure."
      },
      {
        "title": "Easy Portfolio Updates",
        "description": "Add new projects, swap photos, or update your featured work easily whenever you finish something new."
      }
    ],
    "educationalGuide": {
      "image": "/images/services/guide-portfolio.webp",
      "imageAlt": "SPANYX Brand and Portfolio Website Engineering",
      "title": "Editorial Brand & Luxury Portfolio Web Engineering",
      "intro": "Creative studios, architectural practices, and luxury brands need digital showcases that feel like an editorial book while loading quickly on mobile and ranking for high-intent searches.",
      "chapters": [
        {
          "id": "sharp-images-speed",
          "heading": "Retina-Grade Visuals with Instant Page Speed",
          "paragraphs": [
            "Portfolio pages are naturally media-heavy, so image delivery directly governs perceived quality and bounce rate. We serve next-gen AVIF and WebP variants with responsive srcset sizing so mobile visitors never download oversized desktop files, and lock aspect ratios to eliminate layout shift.",
            "Above-the-fold hero visuals load with priority while deep gallery assets stream lazily ahead of scroll—preserving crisp architectural and editorial detail on Retina displays without slowing down mobile connections."
          ],
          "takeaways": [
            "Responsive AVIF/WebP pipelines keep high-resolution galleries lightweight on mobile.",
            "Locked aspect-ratio containers eliminate Cumulative Layout Shift (CLS) while scrolling."
          ]
        },
        {
          "id": "case-studies-win-clients",
          "heading": "Case studies that win clients",
          "paragraphs": [
            "A strong case study explains more than the finished picture. State who the client was, what they needed, what limits applied, what you did and what changed. Add process sketches or before-and-after views where they help. Publish results and client names only with permission. Six well-explained projects usually say more than sixty unlabelled photos."
          ],
          "table": {
            "caption": "Portfolio vs Brand Website vs Combined Showcase",
            "headers": [
              "Site Type",
              "Primary question answered",
              "Focus of the layout"
            ],
            "rows": [
              [
                "Portfolio",
                "Can you do the work?",
                "Selected projects and case studies"
              ],
              [
                "Brand website",
                "Why you rather than another?",
                "Point of view, people, and values"
              ],
              [
                "Combined",
                "Both craft and credibility",
                "Projects that carry the brand story"
              ]
            ]
          }
        },
        {
          "id": "studios-global-markets",
          "heading": "For studios across Asia, the GCC, Europe and global markets",
          "paragraphs": [
            "Creative and architectural studios often win commissions by specialty and regional presence, so communicate both clearly—stating the sectors you design for and the regions you serve across Asia, the GCC, the Middle East, Europe, and North America.",
            "Keep contact channels immediate and frictionless on mobile. When presenting regional capabilities, pair them with authentic project case studies rather than duplicating generic pages."
          ]
        },
        {
          "id": "seo-creative-businesses",
          "heading": "SEO for creative businesses",
          "paragraphs": [
            "Search engines need structured text to understand visual craft. Give each flagship project its own dedicated URL, a descriptive H1 title, a concise project narrative, and accurate alt attributes that describe the scene clearly.",
            "Interlink related case studies and service capabilities logically so both prospective clients and search crawlers can explore your full body of work."
          ]
        },
        {
          "id": "updating-portfolio",
          "heading": "Effortless Post-Launch Portfolio Publishing",
          "paragraphs": [
            "A portfolio goes stale when publishing new work feels cumbersome. A structured content schema with clean fields for title, category, photography, and outcome keeps every new entry visually consistent without manual layout tweaks.",
            "Review your showcase every quarter: lead with your strongest recent commissions, archive outdated pieces, and verify that enquiry forms and social links work smoothly."
          ]
        },
        {
          "id": "prepare-for-portfolio",
          "heading": "Structured Content & Asset Curation",
          "paragraphs": [
            "Gather your strongest 6–12 projects, original high-resolution photography or video clips, a concise summary of the brief and outcome for each, client permissions, and photographer credits.",
            "Clarify which type of commissions you want to attract more of next year—that commercial priority shapes the homepage hierarchy, gallery ordering, and case-study depth."
          ]
        },
        {
          "id": "portfolio-mistakes",
          "heading": "Refined Editorial Restraint & Craft",
          "paragraphs": [
            "Avoid locking visitors behind slow splash-screen animations, using low-contrast micro-typography, aggressively cropping architectural photography, or publishing image grids with zero context.",
            "Decision-makers should reach your best work in seconds and always see a clear path to enquire. Restraint and consistent spacing let strong photography command attention."
          ]
        },
        {
          "id": "portfolio-to-enquiries",
          "heading": "Turning Showcase Visitors into High-Value Briefs",
          "paragraphs": [
            "State clearly what project scopes you take on, which regions you work across, and what happens after a prospect reaches out. Keep your enquiry form focused on essentials: name, contact details, project type, and brief.",
            "Placing a direct enquiry link at the end of every case study captures buyer intent at its peak, while fast, reliable email routing ensures no serious brief goes unanswered."
          ],
          "closingParagraph": "Send three pieces of work and tell us the kind of client you want more of—we will outline how to structure your showcase."
        }
      ]
    },
    "approachIntro": "How we turn your brand and work into a standout website.",
    "approach": [
      {
        "title": "Capture Your Brand Identity",
        "description": "We study your best projects and visual style to create a custom portfolio website that sets your studio or brand apart from template sites."
      },
      {
        "title": "Showcase Projects That Convert",
        "description": "We structure case studies with sharp photography, clear project outcomes, and direct enquiry links so visitors turn into qualified client briefs."
      },
      {
        "title": "Optimize Images for Speed & SEO",
        "description": "We deliver crisp AVIF/WebP galleries, descriptive alt text, and clean project URLs so your visual portfolio loads fast and ranks on Google."
      },
      {
        "title": "Polish Every Screen & Launch",
        "description": "We refine every transition and mobile view with you—and make it simple to publish new projects anytime after launch."
      }
    ],
    "ctaHeadline": "Ready to show your best work?",
    "ctaSubtext": "Let’s create a custom brand or portfolio website that truly represents your work.",
    "faqs": [
      {
        "question": "How do you keep high-resolution portfolio photos and videos fast to load?",
        "answer": "We convert visual assets to responsive WebP/AVIF formats, optimize MP4 video streams with fast-start headers, and pre-buffer media ahead of scroll so galleries stay razor-sharp without slowing down the page."
      },
      {
        "question": "Can we add new case studies and projects ourselves after launch?",
        "answer": "Yes. We make it simple to publish new projects, upload project photography, and update featured work without touching code."
      },
      {
        "question": "How much does a portfolio website cost?",
        "answer": "It depends on the number of projects, custom design and animation, and how you want to manage updates. We share a written estimate after seeing your work."
      },
      {
        "question": "Will the portfolio look great when shared on WhatsApp or LinkedIn?",
        "answer": "Yes. We tune mobile typography, aspect ratios, and OpenGraph preview metadata so shared links render cleanly across social feeds and high-density phone screens."
      },
      {
        "question": "How do image-heavy portfolio websites still rank well on Google?",
        "answer": "We pair structured case-study copy, descriptive alt text, clean project URLs, and schema markup with AVIF/WebP compression so Google indexes your work while Core Web Vitals stay green."
      },
      {
        "question": "Do you build custom portfolios for architecture, interior, and luxury brands?",
        "answer": "Yes. We design bespoke editorial showcases tailored for architects, interior studios, luxury retail, hospitality groups, and creative agencies across Asia, the GCC, the Middle East, Europe and global markets."
      },
      {
        "question": "How many projects should a portfolio show?",
        "answer": "Enough to prove range and quality, often 6 to 12 to begin with. Choose the work you want more of."
      },
      {
        "question": "Are social media pages enough?",
        "answer": "They help discovery, but you don’t control their layout or reach. Your own site holds complete case studies and enquiries."
      },
      {
        "question": "Who owns the photos on the site?",
        "answer": "Check usage rights with each photographer and get client permission before publishing private spaces or work."
      },
      {
        "question": "Can we use our own domain?",
        "answer": "Yes. Register it in your own name so you keep control of it."
      },
      {
        "question": "Can the site show videos?",
        "answer": "Yes. Compress them, add poster images and avoid autoplay with sound."
      }
    ],
    "heroTitle": "Brand & Portfolio Website Design",
    "heroImageAlt": "Brand & Portfolio Website Design by Spanyx",
    "offerHeading": "Brand & Portfolio Websites services we offer",
    "processHeading": "How We Build Brand & Portfolio Websites",
    "faqHeading": "Brand & Portfolio Websites FAQs",
    "ctaButtonLabel": "Design My Portfolio"
  },
  {
    "id": "web-applications",
    "slug": "web-applications",
    "shortLabel": "Web Apps",
    "title": "Web Applications",
    "subtitle": "Custom web apps, customer portals, and online platforms",
    "coverHeadline": "Custom Web Applications Built to Scale Your Business",
    "coverSummary": "We develop custom web applications, client portals, and booking platforms built on modern Next.js, Node.js, and PostgreSQL foundations. From server-enforced access control and online payments to third-party API integrations, every build ships with clean TypeScript code and full IP ownership.",
    "image": "/images/services/WEBAPPS.jpeg",
    "mobileImage": "/images/services/WEBAPPS-768.webp",
    "heroHeadline": "Custom web application development for client portals, booking engines, and cloud platforms.",
    "heroIntro": "Spanyx builds client portals, booking systems and custom business platforms with Next.js, Node.js and PostgreSQL—from the first screen to cloud deployment for teams worldwide.",
    "keyHighlights": [
      "Frontend and backend build",
      "Secure user accounts",
      "Online payments",
      "AI and third-party integrations"
    ],
    "aboutHeadline": "Custom web applications people actually use",
    "aboutLead": "A web application is software people log into to get work done. It needs to feel simple on screen and stay dependable underneath.",
    "aboutBody": [
      "Our engineers build for startups and enterprises across Asia, the GCC, the Middle East, Europe and global markets, covering the interface, APIs, database, authentication, payments and hosting.",
      "Every web application is architected with clean REST or GraphQL APIs, role-based access control, OTP or OAuth2 authentication, Stripe or regional payment rails, and automated audit logging so platforms can grow with your user numbers.",
      "We focus on intuitive user flows, fast response times, and modular TypeScript codebases with full IP ownership so you can keep adding features smoothly."
    ],
    "aboutMetrics": [
      {
        "label": "Technology",
        "value": "Modern React & Next.js"
      },
      {
        "label": "Accounts",
        "value": "Secure User Logins"
      },
      {
        "label": "Growth",
        "value": "Built to Scale Smoothly"
      }
    ],
    "mobileShowcase": {
      "image": "/images/services/web-app-mob.webp",
      "badge": "Native App Feel",
      "heading": "Web apps that feel at home on mobile",
      "description": "Skip the complex App Store download process. Our web applications use modern responsive architecture so your clients and team members can submit records, complete multi-step workflows, and inspect live data directly in their mobile browser.",
      "details": [
        "Instant access from any mobile browser with zero app installation",
        "Fast optimistic updates that feel responsive on mobile networks",
        "Clear save status and retry handling on unstable connections"
      ]
    },
    "capabilitiesIntro": "What we can build for your custom web application or online platform.",
    "growthSolutions": [
      {
        "title": "Product & Role Scoping",
        "items": [
          "User Role & Permission Mapping",
          "Core Day-One Workflow Prioritization",
          "Clickable Prototype Verification",
          "Clear Acceptance Criteria Milestones",
          "Data Model & Integration Blueprint",
          "100% Source-Code & IP Ownership"
        ]
      },
      {
        "title": "Full-Stack Architecture",
        "items": [
          "Modern Next.js & React Interfaces",
          "Clean Node.js & TypeScript APIs",
          "Transactional PostgreSQL Databases",
          "Modular, Maintainable Monolith First",
          "Predictable State & Form Handling",
          "Zero Unnecessary Microservice Bloat"
        ]
      },
      {
        "title": "Client & Partner Portals",
        "items": [
          "Private Branded Customer Dashboards",
          "Order, Invoice & Ticket Tracking",
          "Booking, Scheduling & Slot Engines",
          "Document Upload & Approval Flows",
          "Real-Time Status & Email Alerts",
          "Self-Service Profile & Team Settings"
        ]
      },
      {
        "title": "Auth & Server Security",
        "items": [
          "Google OAuth, Magic Link & OTP Login",
          "Server-Enforced RBAC on Every Route",
          "Cross-Account Record Isolation",
          "Rate Limiting & Input Schema Checks",
          "CSRF, XSS & SQL Injection Protection",
          "Encrypted Secrets & Audit Logging"
        ]
      },
      {
        "title": "Payments & Integrations",
        "items": [
          "Stripe, Checkout.com & Regional Rails",
          "Verified Webhook Payment Confirmation",
          "Timeout & Retry Resilience",
          "Legacy System Sync Wrappers",
          "Practical AI Document & Chat Tools",
          "Dead-Letter Error Queue Visibility"
        ]
      },
      {
        "title": "API Speed & Database Design",
        "items": [
          "Indexed Queries for Large Datasets",
          "Paginated Tables & Fast Filtering",
          "Background Jobs for Heavy Reports",
          "Redis Caching for Repeated Lookups",
          "Realistic Load & Volume Testing",
          "Low-Latency p95 API Targets"
        ]
      },
      {
        "title": "Mobile-Browser Experience",
        "items": [
          "Zero App-Store Friction for Users",
          "Responsive Multi-Step Forms",
          "Optimistic UI Feedback & Retries",
          "Offline/Slow-Network Save Safety",
          "Tested Across Mobile & Desktop",
          "Clean, Accessible Keyboard Support"
        ]
      },
      {
        "title": "QA, Launch & Maintenance",
        "items": [
          "Weekly Staging Preview Builds",
          "End-to-End Failure & Edge-Case QA",
          "Automated Cloud Backups & Restores",
          "24/7 Uptime & Error Monitoring",
          "Dependency & Security Patching",
          "Ongoing Feature Evolution Sprints"
        ]
      }
    ],
    "capabilities": [
      {
        "title": "Custom Software Platforms",
        "description": "Launch your own software product where customers can sign up, choose a plan, and use your tool online."
      },
      {
        "title": "Customer & Partner Portals",
        "description": "Give your clients a private login area to track orders, download invoices, book appointments, or manage their profile."
      },
      {
        "title": "AI Features",
        "description": "Add practical AI tools like smart chat assistants, automatic document reading, or instant content generation into your app."
      },
      {
        "title": "Database & API Development",
        "description": "Well-organized backend systems that save, search, and load user data quickly and safely without errors."
      },
      {
        "title": "Logins & Online Payments",
        "description": "Google sign-in, OTP verification, and smooth payment checkout using Razorpay, Stripe, or UPI."
      },
      {
        "title": "Cloud Hosting & Support",
        "description": "We set up reliable cloud servers, automatic backups, and monitoring so your web app stays online 24/7."
      }
    ],
    "educationalGuide": {
      "image": "/images/services/guide-webapps.webp",
      "imageAlt": "SPANYX Custom Web Application Architecture",
      "title": "Full-Stack Web Application & Cloud Portal Engineering",
      "intro": "Building a reliable web application means uniting intuitive frontend workflows with secure backend APIs, relational data modeling, and cloud infrastructure engineered to grow with your user numbers.",
      "chapters": [
        {
          "id": "full-stack-architecture",
          "heading": "Resilient Full-Stack Architecture for Scale",
          "paragraphs": [
            "A typical web application has a frontend, a backend API and a database. React and Next.js build the interface; Node.js or Python handle business rules; PostgreSQL stores related records with reliable transactions. A single well-organised application is usually the sensible start. Splitting into many services adds deployment and monitoring work that small teams rarely need."
          ],
          "table": {
            "caption": "Website vs Custom Web Application",
            "headers": [
              "Dimension",
              "Public Website",
              "Custom Web Application"
            ],
            "rows": [
              [
                "Primary goal",
                "Inform and convert enquiries",
                "Complete tasks, approvals & data workflows"
              ],
              [
                "Authentication",
                "Usually not required",
                "Role-based logins, SSO or OTP"
              ],
              [
                "Personalisation",
                "Same content for visitors",
                "Varies by user role and organization"
              ]
            ]
          }
        },
        {
          "id": "logins-payments-integrations",
          "heading": "Server-Enforced Security, Payments & Integrations",
          "paragraphs": [
            "Authentication verifies who a user is, while authorization determines exactly what records and actions they may access. Both must be enforced strictly on the server for every API request—never merely by hiding buttons in the client interface.",
            "For payment checkouts via Stripe, Checkout.com, PayTabs, or Razorpay, always verify signed gateway webhooks on the backend rather than trusting browser redirects. Wrap every third-party integration with strict timeouts, idempotency keys, and graceful fallback handling."
          ],
          "takeaways": [
            "Server-enforced RBAC and session validation on every API endpoint.",
            "Signature-verified, idempotent payment webhooks prevent duplicate order states."
          ]
        },
        {
          "id": "milestones-code-ownership",
          "heading": "Milestone-Driven Delivery & Full IP Ownership",
          "paragraphs": [
            "Structured engineering milestones break a complex web application into testable, reviewable increments—each ending with a working staging build your team can click through against agreed acceptance criteria.",
            "Establish ownership of the Git repository, domain, cloud infrastructure, and third-party API accounts from day one. Everything should live under your organization’s control with clean TypeScript documentation."
          ]
        },
        {
          "id": "api-speed-database-design",
          "heading": "API speed and database design",
          "paragraphs": [
            "Slow applications usually repeat work or fetch too much. Index the columns used in frequent searches, load results in pages and move long reports to background jobs. Cache data that changes rarely. Set response-time targets, then measure with realistic data volumes, because an app that delivers fast API responses with 100 records may not with a million. Automated staging and low-downtime production deployments keep updates safe."
          ],
          "takeaways": [
            "Indexed PostgreSQL/SQLite queries and Redis caching for fast API responses.",
            "Rate limiting, CSRF/XSS protection, and strict input schema validation."
          ]
        },
        {
          "id": "connecting-ai-legacy",
          "heading": "Connecting AI and legacy systems",
          "paragraphs": [
            "Older enterprise systems often hold critical customer or inventory records without modern REST or GraphQL endpoints. A dedicated integration layer can synchronize records on scheduled intervals or event triggers with schema validation, exponential backoff retries, and a dead-letter error queue.",
            "When adding AI workflows to an existing web app, expose only the minimum required data fields and validate every output before writing back to core relational tables."
          ]
        },
        {
          "id": "plan-web-application",
          "heading": "Strategic Feature & Role Scoping",
          "paragraphs": [
            "Start by listing every user role—such as customer, operator, manager, and super admin—and the exact tasks each must complete. Map these into core user journeys and separate essential day-one workflows from phase-two enhancements.",
            "Document external integrations, sensitive data fields, and compliance boundaries early. Validating a clickable prototype with real users uncovers missing edge cases before engineering begins."
          ]
        },
        {
          "id": "testing-before-launch",
          "heading": "Complete Pre-Launch Security & QA Testing",
          "paragraphs": [
            "Test both normal happy paths and real-world failure modes: malformed form inputs, rapid double-clicks, expired auth tokens, declined payments, and unstable mobile networks. Verify tenant and user authorization so changing a URL parameter never exposes another account’s records.",
            "Pair automated end-to-end tests on critical flows with cross-device QA across desktop and mobile viewports using an isolated staging environment before production cutover."
          ]
        },
        {
          "id": "maintenance-post-launch",
          "heading": "Long-Term Maintenance, Monitoring & Evolution",
          "paragraphs": [
            "Production web applications require ongoing care: security patches, dependency updates, uptime monitoring, automated database backups with tested restores, and adaptation when third-party APIs evolve.",
            "Establish clear SLAs for bug fixes and incident response, and track real user telemetry so post-launch sprints target the improvements that drive adoption and retention."
          ],
          "closingParagraph": "Describe the workflow—who does what, how often, and where spreadsheets break—and we will map the simplest architecture for your first release."
        }
      ]
    },
    "approachIntro": "How we take your web app from a rough idea to a live product.",
    "approach": [
      {
        "title": "Define Users & Core Features",
        "description": "We map every user role, login permission, and workflow upfront so your custom web application launches focused on what drives real adoption."
      },
      {
        "title": "Design Clear Portals & Workflows",
        "description": "We craft intuitive client portals, booking screens, and admin dashboards that work effortlessly across desktop and mobile browsers."
      },
      {
        "title": "Build Secure APIs & Integrations",
        "description": "We develop with Next.js, Node.js, and PostgreSQL—connecting payments, notifications, and third-party APIs with 100% source-code ownership."
      },
      {
        "title": "Test Thoroughly & Launch",
        "description": "We verify account security, payment webhooks, and performance before deploying to reliable cloud hosting with automated backups."
      }
    ],
    "ctaHeadline": "Have a web app idea?",
    "ctaSubtext": "Tell us about your web app idea and let’s plan and build it together.",
    "faqs": [
      {
        "question": "Does SPANYX handle both frontend UI and backend infrastructure?",
        "answer": "Yes. Our engineers handle the complete stack—from React and Next.js interfaces to Node.js or Python APIs, relational databases, authentication, payment integrations, and cloud deployment."
      },
      {
        "question": "Can you integrate our web application with third-party APIs or AI tools?",
        "answer": "Yes. We connect custom web apps cleanly with payment gateways, CRMs, ERPs, messaging services like WhatsApp or Slack, and custom LLM or AI automation endpoints."
      },
      {
        "question": "How do we track progress while the application is being built?",
        "answer": "We build in clear milestones with direct engineer collaboration and share live staging preview links so your team can test features and share feedback throughout development."
      },
      {
        "question": "What security practices do you include in custom web apps?",
        "answer": "We implement encrypted authentication, role-based access permissions, parameterized database queries, input validation, and reliable cloud backups."
      },
      {
        "question": "How much does web application development cost?",
        "answer": "Cost depends on user roles, features, integrations and security needs. We scope the first release, then estimate it in clear milestones."
      },
      {
        "question": "Do you provide post-launch maintenance, monitoring, and feature scaling?",
        "answer": "Yes. We provide ongoing SLA support, uptime monitoring, automated database backups, security patches, and iterative feature sprints after launch."
      },
      {
        "question": "What is the difference between a website and a web app?",
        "answer": "A website mainly presents information. A web app lets users log in and do things, such as book, pay or manage records."
      },
      {
        "question": "Do we need a mobile app too?",
        "answer": "Often a responsive web app is enough. Consider a native app when you need deep device features or heavy offline use."
      },
      {
        "question": "How do you protect user data?",
        "answer": "With server-side access checks, encryption in transit, safe password handling, validated input, backups and limited staff access."
      },
      {
        "question": "Can you improve an app another team built?",
        "answer": "Usually, after reviewing the code, database and hosting to decide what to keep, fix or rebuild."
      },
      {
        "question": "Where is the application hosted?",
        "answer": "It depends on traffic, budget and data requirements. Common choices include AWS and managed platforms, ideally under your own account."
      }
    ],
    "heroTitle": "Web Application Development Company",
    "heroImageAlt": "Web Application Development Company by Spanyx",
    "offerHeading": "Web Applications services we offer",
    "processHeading": "How We Build Custom Web Applications",
    "faqHeading": "Web Applications FAQs",
    "ctaButtonLabel": "Scope Your Web App"
  },
  {
    "id": "trading-fintech-platforms",
    "slug": "trading-fintech-platforms",
    "shortLabel": "Fintech",
    "title": "Trading & FinTech Platforms",
    "subtitle": "Trading terminals, live market dashboards, and financial platforms",
    "coverHeadline": "High-Speed FinTech Platforms Built for Real-Time Markets",
    "coverSummary": "We engineer FinTech platforms, live market dashboards, and trading education portals built for low-latency data clarity and strict operational controls. With WebSocket price feeds, double-entry ledger integrity, and tamper-evident audit logs, our systems support demanding financial workflows globally.",
    "image": "/images/services/trading.webp",
    "mobileImage": "/images/services/trading-768.webp",
    "heroHeadline": "Low-latency FinTech software development, OMS/RMS trading dashboards, and financial portals.",
    "heroIntro": "Spanyx engineers trading dashboards, market data interfaces, financial portals and learning platforms for global FinTech teams—with a focus on accuracy, security and clear screens.",
    "keyHighlights": [
      "Market charts and price feeds",
      "Clear trader dashboards",
      "Course and community portals",
      "Secure member accounts"
    ],
    "aboutHeadline": "FinTech software built for speed and clarity",
    "aboutLead": "Financial screens get crowded fast. We design them so users can read prices, positions and performance without hunting.",
    "aboutBody": [
      "We build the software, such as TradeMax. Regulatory licences, exchange data rights and advisory registration remain the operator’s responsibility, and we plan features around them.",
      "Our FinTech backends enforce double-entry ledger integrity, idempotent payment webhooks across Stripe, Checkout.com or regional gateways, role-based audit logs, and encrypted session security suited for financial products across Asia, the GCC, the Middle East, Europe and global markets.",
      "We pay special attention to fast data updates, crisp light and dark trading modes, and mobile responsiveness so your users have a clear, dependable interface everywhere."
    ],
    "aboutMetrics": [
      {
        "label": "Market Data",
        "value": "Live Charts & Updates"
      },
      {
        "label": "Design",
        "value": "Clean Light & Dark Modes"
      },
      {
        "label": "Access",
        "value": "Secure Member Portals"
      }
    ],
    "mobileShowcase": {
      "image": "/images/services/crypto-poster.webp",
      "mobileImage": "/images/services/crypto-poster-mob.webp",
      "video": "/videos/crypto.mp4",
      "mobileVideo": "/videos/crypto-mob.mp4",
      "badge": "TradeMax Mobile Platform",
      "heading": "TradeMax: market clarity on mobile",
      "description": "In active markets, clarity matters. The TradeMax mobile interface brings a fast, clear layout, live WebSocket price feeds, and readable risk dashboards right to your pocket so you can follow your account clearly anywhere.",
      "details": [
        "Responsive order screens with clear order status and confirmations",
        "Live real-time tick charts with clear timestamp and stale-data indicators",
        "Secure multi-factor authentication with biometric support"
      ]
    },
    "capabilitiesIntro": "Solutions we build for trading platforms, market portals, and fintech businesses.",
    "growthSolutions": [
      {
        "title": "FinTech Product Scoping",
        "items": [
          "Display vs. Execution Boundary Design",
          "Education Portal & Terminal Separation",
          "Market-Data Licensing Alignment",
          "Regulatory Scope Clarity Before Build",
          "Phased Analytics & Journal Launches",
          "100% Source-Code & IP Ownership"
        ]
      },
      {
        "title": "Real-Time Market Feeds",
        "items": [
          "Low-Latency WebSocket Price Streams",
          "Clean Auto-Reconnect & Backoff",
          "Visible Stale-Feed & Delay Warnings",
          "Interactive Candlestick Charting",
          "Watchlists & Technical Indicators",
          "Diff-Only DOM Updates Without Lag"
        ]
      },
      {
        "title": "Double-Entry Ledger Safety",
        "items": [
          "Exact Decimal & Minor-Unit Math",
          "Atomic Database Transfer Commits",
          "Idempotent Payment Webhook Keys",
          "Append-Only Reversing Corrections",
          "Scheduled Gateway Reconciliation",
          "Zero Duplicate Charge Protection"
        ]
      },
      {
        "title": "Trading Terminal UX",
        "items": [
          "Crisp Light & Dark Trading Modes",
          "Time-Sensitive P&L & Risk First",
          "Accessible +/- Labels Beyond Color",
          "Clear Currency & Timestamp Badges",
          "Explicit Irreversible Action Prompts",
          "Responsive TradeMax Mobile Layouts"
        ]
      },
      {
        "title": "Trading Academy LMS",
        "items": [
          "Structured Video Course Libraries",
          "Cohort Batches & Attendance Tracking",
          "Student Progress & Quiz Dashboards",
          "Paper-Trading Rule Alignment",
          "Paid Membership & Tier Access",
          "Admin Student & Content Controls"
        ]
      },
      {
        "title": "Market Scanners & Alerts",
        "items": [
          "Custom Rule-Based Setup Scanners",
          "Telegram, Email & In-App Alerts",
          "Timestamped Source Attribution",
          "Non-Advisory Signal Disclaimers",
          "Configurable Member Alert Limits",
          "Delivery & Read Telemetry Logs"
        ]
      },
      {
        "title": "KYC, Auth & Audit Trails",
        "items": [
          "Accredited KYC Provider Integration",
          "Multi-Factor Authentication (MFA)",
          "Biometric-Ready Mobile Sessions",
          "Unusual Login & IP Anomaly Alerts",
          "Tamper-Evident Action Audit Logs",
          "Strict Role-Based Admin Controls"
        ]
      },
      {
        "title": "Financial QA & Reliability",
        "items": [
          "Hand-Worked Fee & P&L Test Vectors",
          "Out-of-Order Webhook Stress Tests",
          "Dropped Feed & DB Failure Simulation",
          "Encrypted Automated Cloud Backups",
          "Uptime Monitoring & Incident Plans",
          "Global Multi-Currency Rail Support"
        ]
      }
    ],
    "capabilities": [
      {
        "title": "Web Trading Terminals",
        "description": "Clean browser-based trading screens with watchlists, live price charts, and quick controls that work without lag."
      },
      {
        "title": "Live Charts & Market Feeds",
        "description": "Connect live stock, forex, or crypto price feeds with interactive candlestick charts and popular indicators."
      },
      {
        "title": "Performance Dashboards",
        "description": "Show clear stats like profit and loss, win ratios, trade history, and risk numbers in simple visual cards."
      },
      {
        "title": "Trading Academy LMS",
        "description": "Build a complete learning platform with structured video courses, batch tracking, and student progress dashboards."
      },
      {
        "title": "Market Alert Tools",
        "description": "Custom scanners and instant alerts via Telegram, email, or dashboard notifications when market setups happen."
      },
      {
        "title": "Memberships & Subscriptions",
        "description": "Secure sign-ups, paid membership plans, and admin panels to manage your traders, students, and subscriptions."
      }
    ],
    "educationalGuide": {
      "image": "/images/services/guide-fintech.webp",
      "imageAlt": "SPANYX FinTech and Trading Platform Architecture",
      "title": "Low-Latency FinTech & Trading Platform Engineering",
      "intro": "Financial products demand zero ambiguity. From live WebSocket market feeds to double-entry accounting ledgers, here is how SPANYX engineers dependable trading and FinTech software.",
      "chapters": [
        {
          "id": "realtime-data-charting",
          "heading": "Real-time data and charting",
          "paragraphs": [
            "Live market screens receive frequent updates, usually over WebSockets, which keep a connection open. The app should reconnect cleanly, show when data is delayed or stale, and update only what changed. Market data is typically licensed, so confirm which exchange or vendor feed you may display before designing the screen."
          ],
          "table": {
            "caption": "Critical order-state & market-data failure protections",
            "headers": [
              "Risk",
              "Engineering Safeguard"
            ],
            "rows": [
              [
                "Duplicate order submission",
                "Unique client order reference & idempotent retry rules"
              ],
              [
                "Unknown order status",
                "Query broker/gateway before re-submitting"
              ],
              [
                "Stale or delayed feed",
                "Display feed timestamp & block actions past age limit"
              ],
              [
                "Ledger drift",
                "Scheduled automated reconciliation with provider statements"
              ]
            ]
          }
        },
        {
          "id": "ledgers-payment-safety",
          "heading": "Ledgers and payment safety",
          "paragraphs": [
            "Financial ledgers require strict precision. Standard floating-point arithmetic introduces rounding drift, so monetary amounts must be stored as exact decimals or integer minor units. Double-entry bookkeeping records every balance movement as balanced debits and credits.",
            "Wrapping transfers in atomic database transactions and enforcing idempotency keys prevents duplicate charges or credits during network retries—while corrections are appended as reversing entries rather than overwriting audit history."
          ],
          "takeaways": [
            "Exact decimal/minor-unit storage prevents floating-point rounding errors.",
            "Immutable append-only ledger entries preserve full financial auditability."
          ]
        },
        {
          "id": "trading-portals-academies",
          "heading": "Trading portals and academies",
          "paragraphs": [
            "A trading academy LMS manages structured video courses, cohort batches, attendance, and student progress, whereas a live market terminal streams price feeds and portfolio analytics. Keeping educational modules architecturally separate from live execution and alerts protects both users and operators.",
            "Regional financial regulators across Europe, North America, the Middle East, the GCC, and Asia enforce strict boundaries around investment advice, delayed educational market data, and licensing—always confirm your product scope with legal counsel."
          ]
        },
        {
          "id": "kyc-subscriptions-alerts",
          "heading": "KYC, subscriptions and alerts",
          "paragraphs": [
            "Know Your Customer (KYC) identity verification depends on your regulatory classification: collect only required verification fields and integrate through accredited identity providers. Recurring memberships should present transparent renewal terms and frictionless cancellation.",
            "Automated market alerts must clearly display their data source, trigger condition, and timestamp, and must never be framed as personalized financial advice unless your organization holds the required registration."
          ]
        },
        {
          "id": "uptime-audit-trails",
          "heading": "Uptime and audit trails",
          "paragraphs": [
            "Financial platforms must be engineered assuming upstream feeds or gateways can experience transient faults. Implement real-time health monitoring, encrypted automated backups with rehearsed restores, periodic access reviews, and a documented incident response playbook.",
            "Tamper-evident audit logs should capture every sensitive state change—who initiated it, from which session, and at what exact UTC timestamp."
          ]
        },
        {
          "id": "scope-trading-platform",
          "heading": "Precision Scoping for Regulated Financial Products",
          "paragraphs": [
            "Clearly separate what your platform displays, what it calculates, and what actions it executes. Interactive charting, watchlists, and trade journals carry very different engineering and compliance requirements compared to live broker order routing.",
            "Map all data vendors, user permission tiers, and regional regulatory questions before UI design begins. Starting with a focused release—such as a performance analytics portal or academy LMS—lets you validate user adoption cleanly."
          ]
        },
        {
          "id": "trading-dashboard-design",
          "heading": "High-Contrast Trading Terminal UX",
          "paragraphs": [
            "Surface the most time-sensitive figures—open positions, P&L, margin status, and feed health—without visual clutter. Never rely solely on red and green color coding; pair colors with explicit `+`/`-` signs and labels for accessibility.",
            "Always display currency units, last-updated timestamps, and explicit confirmation modals before irreversible actions, while making loading, delayed, and disconnected WebSocket states unmistakable."
          ]
        },
        {
          "id": "testing-financial-software",
          "heading": "Automated Reconciliation & Financial QA",
          "paragraphs": [
            "Validate every fee, tax, spread, and P&L calculation against hand-worked test vectors, including partial fills and reversals. Stress-test payment handlers with duplicate, delayed, and out-of-order webhook payloads, and simulate dropped WebSocket feeds.",
            "Run scheduled automated reconciliation comparing internal ledger balances against gateway and bank settlement statements, flagging any discrepancy immediately rather than silently overwriting records."
          ],
          "closingParagraph": "Draw where an instruction or payment begins, who receives it, and where it is recorded—send us that flow and your target market to scope the build."
        }
      ]
    },
    "approachIntro": "How we build fast, reliable trading and financial platforms.",
    "approach": [
      {
        "title": "Scope Data Feeds & Compliance",
        "description": "We separate live market analytics, trading dashboards, and academy portals cleanly—aligning features with your target market and licensing scope."
      },
      {
        "title": "Design Clear Financial Dashboards",
        "description": "We craft crisp light and dark trading screens, watchlists, and performance tables so users read prices, risk, and P&L without clutter."
      },
      {
        "title": "Engineer Real-Time Ledgers & Speed",
        "description": "We connect live WebSocket feeds, double-entry ledgers, idempotent payment webhooks, and audit logs built for financial accuracy."
      },
      {
        "title": "Stress-Test & Launch Securely",
        "description": "We test security, MFA logins, feed drops, and ledger reconciliation thoroughly before opening your FinTech platform to users."
      }
    ],
    "ctaHeadline": "Planning a FinTech product?",
    "ctaSubtext": "Talk with SPANYX to build your trading platform, market dashboard, or fintech website.",
    "faqs": [
      {
        "question": "Can you build live market charts and real-time WebSocket price feeds?",
        "answer": "Yes. We connect real-time stock, forex, or crypto data feeds over WebSockets with interactive candlestick charts, watchlists, and responsive indicators that update smoothly without browser lag."
      },
      {
        "question": "Can you combine a trading academy with market tools?",
        "answer": "Yes, with clear regulatory boundaries. Education-only modules must stay separate from live execution or regulated advice, and any delayed-data or licensing rules in your target market must be confirmed before launch."
      },
      {
        "question": "How do you handle trader alerts and signal delivery?",
        "answer": "We engineer custom market scanners and automated alert pipelines that notify members instantly via Telegram, email, or in-app dashboard alerts when setups trigger."
      },
      {
        "question": "Are light and dark modes and member subscriptions supported?",
        "answer": "Yes. We design crisp light and dark financial interfaces paired with secure MFA-ready member accounts, paid subscription tiers, and full admin controls."
      },
      {
        "question": "How do you ensure transaction accuracy and ledger integrity in FinTech apps?",
        "answer": "We implement double-entry ledger schemas, database transactions, idempotency keys on payment webhooks, and immutable audit logs so balances and payouts remain strictly reconciled."
      },
      {
        "question": "Can you integrate UPI, Razorpay, or international payment rails?",
        "answer": "Yes. We integrate UPI, Razorpay, Stripe, and bank-transfer reconciliation workflows with webhook signature verification and automated receipt generation."
      },
      {
        "question": "Is regulatory registration needed to launch a trading platform?",
        "answer": "Building software is different from offering regulated financial services. The operator’s activities across Asia, the GCC, the Middle East, Europe, North America or other markets decide what registration applies, so confirm legal advice before launch."
      },
      {
        "question": "What is paper trading?",
        "answer": "Practising strategies with virtual money. Check local exchange and market-data delay rules before designing an educational simulator."
      },
      {
        "question": "How are accounts protected?",
        "answer": "Multi-factor authentication, session limits, rate limiting, encryption and alerts on unusual logins."
      },
      {
        "question": "Can it connect to a broker API?",
        "answer": "Where the broker offers an API and its terms allow it. Algorithmic or automated orders have extra exchange and compliance rules, so check them first."
      },
      {
        "question": "Do you provide trading tips or signals?",
        "answer": "No. This page describes software development, not investment advice."
      }
    ],
    "heroTitle": "FinTech & Trading Software Development",
    "heroImageAlt": "FinTech & Trading Software Development by Spanyx",
    "offerHeading": "Trading & FinTech services we offer",
    "processHeading": "How We Build FinTech & Trading Platforms",
    "faqHeading": "Trading & FinTech FAQs",
    "ctaButtonLabel": "Discuss Your Platform"
  }
];

export function getCategoryBySlug(
  slug: string
): ShowcaseCategoryDetail | undefined {
  return SHOWCASE_CATEGORIES.find((cat) => cat.slug === slug);
}
