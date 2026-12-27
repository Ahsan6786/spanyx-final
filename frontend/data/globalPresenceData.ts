export interface CountryFaqItem {
  question: string;
  answer: string;
}

export interface CountryServiceHighlight {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
}

export interface CountryIndustryHighlight {
  slug: string;
  name: string;
  marketContext: string;
}

export interface CountryLandingData {
  slug: string;
  countryCode: string;
  flag: string;
  countryName: string;
  shortName: string;
  primaryCity: string;
  marketCities: string[];
  timezoneNote: string;
  locale: 'en';
  localizationReadyNote?: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  h1: string;
  heroDescription: string;
  heroVideo?: string;
  heroPoster?: string;
  hubCardDescription: string;
  introHeading: string;
  introParagraphs: string[];
  servicesIntro: string;
  featuredServices: CountryServiceHighlight[];
  industriesIntro: string;
  priorityIndustries: CountryIndustryHighlight[];
  techIntro: string;
  whyWorkPoints: { title: string; description: string }[];
  engagementSteps: { step: string; title: string; description: string }[];
  faqs: CountryFaqItem[];
}

export const GLOBAL_COLLABORATION_PILLARS = [
  {
    title: 'Headquartered in India',
    description:
      'All core engineering, AI research, UI/UX design, and quality assurance are led directly by our senior team in India—giving international businesses dedicated engineering depth without agency markups.',
  },
  {
    title: 'Timezone-Aligned Remote Sprints',
    description:
      'We structure overlapping communication windows for North America, the UK, Europe, the GCC, and APAC so daily standups, architecture reviews, and sprint demos happen in real time.',
  },
  {
    title: 'Full Source-Code & IP Ownership',
    description:
      'Every repository, cloud infrastructure script, AI prompt pipeline, and database schema we build is delivered cleanly to your organization with complete intellectual property ownership.',
  },
  {
    title: 'Direct Senior Engineer Access',
    description:
      'Work directly with the full-stack and AI engineers building your platform—never through layers of non-technical account intermediaries.',
  },
];

export const GLOBAL_TECH_CAPABILITIES = [
  {
    category: 'Frontend & Web Platforms',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'WebGL'],
  },
  {
    category: 'Backend & Enterprise APIs',
    stack: ['Node.js', 'Python', 'FastAPI', 'REST & GraphQL', 'PostgreSQL', 'SQLite'],
  },
  {
    category: 'AI & Agentic Systems',
    stack: ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'LangGraph', 'RAG Pipelines', 'CrewAI'],
  },
  {
    category: 'Cloud, Security & DevOps',
    stack: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'CI/CD'],
  },
];

export const COUNTRY_LANDING_PAGES: CountryLandingData[] = [
  {
    slug: 'newyork',
    countryCode: 'US',
    flag: '🇺🇸',
    countryName: 'United States',
    shortName: 'USA',
    primaryCity: 'New York / Boston',
    marketCities: ['New York', 'Boston', 'San Francisco', 'Austin'],
    timezoneNote: 'EST / CST / PST overlap windows for daily standups and sprint demos',
    locale: 'en',
    metaTitle: 'Custom Software Development Company in USA | SPANYX',
    metaDescription:
      'Custom software, AI, ERP and SaaS development for US companies. Daily Eastern Time overlap, direct engineer access and full source-code ownership.',
    primaryKeyword: 'Software Development Company USA',
    secondaryKeywords: [
      'Software Development Agency USA',
      'Custom Software Development USA',
      'AI Development Company USA',
      'AI Software Development USA',
      'SaaS Development Company USA',
      'Web Development Company USA',
      'Enterprise Software Development USA',
      'Software Development Services USA',
    ],
    h1: 'Software Development Company in the USA',
    heroDescription:
      'Spanyx helps businesses across the United States build intelligent software, AI-powered applications, scalable SaaS platforms and custom digital solutions through reliable technology development and remote engineering partnerships.',
    heroVideo: '/videos/countries/newyork.mp4',
    heroPoster: '/videos/countries/newyork.jpg',
    hubCardDescription:
      'Custom SaaS engineering, AI agents, and enterprise web platforms for growth teams and enterprises across Boston, New York, San Francisco, and Austin.',
    introHeading: 'India-Based Engineering Partner for US Businesses',
    introParagraphs: [
      'US companies from venture-backed startups in Boston and San Francisco to mid-market enterprises in New York and Austin increasingly rely on dedicated remote engineering teams to ship software faster without sacrificing architectural quality. Headquartered in India, Spanyx partners directly with American founders, CTOs, and product leaders to architect production-ready web applications, multi-tenant SaaS products, and enterprise AI workflows.',
      'Rather than acting as an outsourced ticket shop, our engineers integrate into your product cadence—owning system architecture, API design, database modeling, automated testing, and cloud deployment across AWS, Azure, and Google Cloud.',
    ],
    servicesIntro:
      'Explore our core engineering services tailored for US SaaS founders, enterprise IT teams, and digital-first organizations.',
    featuredServices: [
      {
        title: 'AI Development & Agentic Workflows',
        description:
          'Production RAG knowledge bases, autonomous customer support agents, and LLM orchestration integrated with your CRM, Slack, and internal databases.',
        href: '/what-we-create/ai-agents/ai-development',
        linkLabel: 'Explore AI Development',
      },
      {
        title: 'Multi-Tenant SaaS Engineering',
        description:
          'Subscription billing, role-based access control, tenant isolation, and high-throughput Next.js + Node.js dashboards built for rapid US market scaling.',
        href: '/what-we-create/saas-platforms',
        linkLabel: 'Explore SaaS Platforms',
      },
      {
        title: 'Custom Web Applications',
        description:
          'Full-stack enterprise portals, customer-facing web apps, and internal operational tools engineered with strict TypeScript and clean APIs.',
        href: '/what-we-create/web-applications',
        linkLabel: 'Explore Web Applications',
      },
      {
        title: 'Custom ERP & Workflow Automation',
        description:
          'Replace fragmented spreadsheets and manual approvals with unified inventory, finance, HR, and procurement platforms.',
        href: '/what-we-create/erp-solutions',
        linkLabel: 'Explore ERP Solutions',
      },
    ],
    industriesIntro:
      'Spanyx engineers compliance-aware software and AI-enabled platforms for high-growth US sectors.',
    priorityIndustries: [
      {
        slug: 'banking-finance',
        name: 'Banking & Finance',
        marketContext: 'Ledger-accurate FinTech portals, automated reconciliation, and risk analytics.',
      },
      {
        slug: 'medical-doctors',
        name: 'Medical & Doctors',
        marketContext: 'Patient scheduling, telehealth portals, and clinical workflow automation.',
      },
      {
        slug: 'b2b',
        name: 'B2B Enterprise',
        marketContext: 'Multi-tenant procurement portals, distributor dashboards, and CRM integrations.',
      },
      {
        slug: 'real-estate',
        name: 'Real Estate',
        marketContext: 'Property marketplaces, tenant management portals, and automated lead routing.',
      },
    ],
    techIntro:
      'Every US engagement is built on battle-tested, vendor-neutral technologies already proven across Spanyx production deployments.',
    whyWorkPoints: [
      {
        title: 'Significant Engineering Cost Efficiency',
        description:
          'Access senior full-stack, AI, and cloud engineers from our India headquarters at a fraction of US coastal hiring overhead while retaining full code quality.',
      },
      {
        title: 'US Morning Overlap Windows',
        description:
          'Structured overlap with EST and CST mornings ensures live sprint reviews, Slack/Teams responsiveness, and zero communication bottlenecks.',
      },
      {
        title: 'SOC-Ready Architecture & IP Ownership',
        description:
          'Clean RBAC, encrypted data pipelines, private VPC deployments, and 100% source-code ownership transferred directly to your US entity.',
      },
      {
        title: 'AI + Full-Stack Under One Roof',
        description:
          'Ship both the underlying Next.js/PostgreSQL platform and the embedded AI agents together without coordinating separate vendors.',
      },
    ],
    engagementSteps: [
      {
        step: '01',
        title: 'Technical Discovery & Scoping',
        description:
          'We align with your US product team on business goals, system bottlenecks, security requirements, and milestone architecture.',
      },
      {
        step: '02',
        title: 'Architecture & UI/UX Blueprint',
        description:
          'Database schemas, API contracts, cloud topology, and high-fidelity interfaces are finalized before sprint execution begins.',
      },
      {
        step: '03',
        title: 'Agile Sprint Engineering & QA',
        description:
          'Two-week sprints with staging deployments, automated type/integration checks, and live walkthroughs with your stakeholders.',
      },
      {
        step: '04',
        title: 'Production Launch & Long-Term Support',
        description:
          'Zero-downtime deployment to your AWS, Azure, or GCP account followed by monitoring, model tuning, and iterative feature releases.',
      },
    ],
    faqs: [
      {
        question: 'How can US businesses work effectively with an India-based software development company?',
        answer:
          'Spanyx structures dedicated EST/CST overlap hours for daily standups, architecture reviews, and sprint demos. You collaborate directly with senior engineers in Slack, Linear/Jira, and GitHub with transparent weekly deliverables.',
      },
      {
        question: 'Do we retain 100% intellectual property and source code ownership?',
        answer:
          'Yes. All code is committed directly to repositories owned by your US company, and all cloud infrastructure, AI prompts, and design assets belong exclusively to you.',
      },
      {
        question: 'Can Spanyx build both our SaaS platform and custom AI features?',
        answer:
          'Yes. Our teams specialize in combining production Next.js, Node.js, and PostgreSQL web engineering with LLM workflows, RAG knowledge bases, and autonomous AI agents.',
      },
      {
        question: 'What types of US companies does Spanyx typically partner with?',
        answer:
          'We work with seed-to-Series B startups in hubs like Boston, San Francisco, and Austin as well as established enterprises in New York automating internal operations or launching new digital products.',
      },
      {
        question: 'How do you handle data privacy and cloud security for US clients?',
        answer:
          'We deploy inside your private AWS, Azure, or GCP VPC with role-based access control, TLS/AES encryption, and strict separation between client data and third-party LLM training.',
      },
    ],
  },
  {
    slug: 'london',
    countryCode: 'GB',
    flag: '🇬🇧',
    countryName: 'United Kingdom',
    shortName: 'UK',
    primaryCity: 'London',
    marketCities: ['London', 'Manchester', 'Birmingham'],
    timezoneNote: 'Full GMT / BST business-hour overlap for smooth UK collaboration',
    locale: 'en',
    metaTitle: 'Bespoke Software Development Company UK | SPANYX',
    metaDescription:
      'Bespoke software, AI, ERP and SaaS development for UK businesses. Same-day overlap with UK hours, direct engineer access and full code ownership.',
    primaryKeyword: 'Software Development Company UK',
    secondaryKeywords: [
      'Software Development Agency UK',
      'Custom Software Development UK',
      'AI Development Company UK',
      'Software Development Services UK',
      'SaaS Development Company UK',
      'Web Development Company UK',
      'Enterprise Software Development UK',
    ],
    h1: 'Software Development Company in the UK',
    heroDescription:
      'Spanyx delivers custom software development, AI-powered applications, SaaS platforms and enterprise technology solutions to businesses across the United Kingdom.',
    heroVideo: '/videos/countries/london.mp4',
    heroPoster: '/videos/countries/london.jpg',
    hubCardDescription:
      'GDPR-conscious custom software, AI automation, and B2B SaaS engineering for organizations across London, Manchester, and Birmingham.',
    introHeading: 'Dedicated Remote Software & AI Engineering for the UK Market',
    introParagraphs: [
      'Businesses across London, Manchester, and Birmingham face rising domestic engineering costs alongside growing pressure to modernize legacy systems and adopt practical AI automation. Headquartered in India, Spanyx gives UK organizations direct access to senior software architects, full-stack developers, and AI engineers with generous GMT/BST working-hour overlap.',
      'From regulated financial and legal workflows to B2B SaaS products and multi-site enterprise portals, we engineer software that meets UK expectations for reliability, accessibility, and data protection.',
    ],
    servicesIntro:
      'Discover how our India-based engineering teams support UK companies with custom software, AI systems, and scalable web platforms.',
    featuredServices: [
      {
        title: 'Enterprise AI & Document Intelligence',
        description:
          'Automate contract review, compliance triage, and internal knowledge search using private RAG pipelines and grounded LLM assistants.',
        href: '/what-we-create/ai-agents/ai-services-solutions',
        linkLabel: 'Explore AI Services',
      },
      {
        title: 'B2B SaaS & Client Portals',
        description:
          'Multi-tenant SaaS platforms with GBP/multi-currency billing, audit logs, and fast responsive dashboards built on Next.js and TypeScript.',
        href: '/what-we-create/saas-platforms',
        linkLabel: 'Explore SaaS Platforms',
      },
      {
        title: 'FinTech & Trading Platforms',
        description:
          'High-integrity financial dashboards, double-entry ledger systems, and real-time market data interfaces for London FinTech firms.',
        href: '/what-we-create/trading-fintech-platforms',
        linkLabel: 'Explore FinTech Platforms',
      },
      {
        title: 'Bespoke Business Websites',
        description:
          'Core Web Vitals-optimized corporate websites and conversion-focused B2B platforms built for UK search visibility.',
        href: '/what-we-create/business-websites',
        linkLabel: 'Explore Business Websites',
      },
    ],
    industriesIntro:
      'We build sector-specific software and digital platforms aligned with UK operational and compliance workflows.',
    priorityIndustries: [
      {
        slug: 'banking-finance',
        name: 'Banking & Finance',
        marketContext: 'Audit-ready financial portals, reporting automation, and secure client onboarding.',
      },
      {
        slug: 'jobs-recruiters',
        name: 'Jobs & Recruiters',
        marketContext: 'UK recruitment portals, AI candidate matching, and automated compliance checks.',
      },
      {
        slug: 'e-commerce',
        name: 'E-Commerce',
        marketContext: 'High-speed headless storefronts, inventory sync, and personalized customer journeys.',
      },
      {
        slug: 'school-education',
        name: 'School & Education',
        marketContext: 'Learning management platforms, student portals, and academic administration tools.',
      },
    ],
    techIntro:
      'We build UK platforms with maintainable, open-standard stacks engineered for long-term stability and regional cloud hosting.',
    whyWorkPoints: [
      {
        title: 'Direct GMT / BST Overlap',
        description:
          'India and the UK share 4.5 to 5.5 hours of daily business overlap, making live standups, pair debugging, and stakeholder reviews effortless.',
      },
      {
        title: 'UK GDPR-Aligned Data Architecture',
        description:
          'We architect systems with data residency in UK/EU cloud regions, explicit consent controls, role-based access, and audit logging.',
      },
      {
        title: 'Predictable Milestone Delivery',
        description:
          'Transparent sprint planning, clear documentation, and direct communication with the engineers writing your production code.',
      },
      {
        title: 'End-to-End Lifecycle Ownership',
        description:
          'From initial technical discovery to post-launch DevOps, performance tuning, and AI model maintenance.',
      },
    ],
    engagementSteps: [
      {
        step: '01',
        title: 'Discovery & UK Market Alignment',
        description:
          'We review your operational workflows, compliance boundaries, and product roadmap during GMT-friendly discovery sessions.',
      },
      {
        step: '02',
        title: 'System Design & Prototyping',
        description:
          'Interactive wireframes, database architecture, and API specifications are reviewed and approved before development starts.',
      },
      {
        step: '03',
        title: 'Iterative Sprint Engineering',
        description:
          'Weekly staging builds, automated testing, and continuous feedback loops keep your UK stakeholders in full control.',
      },
      {
        step: '04',
        title: 'UK Cloud Deployment & Support',
        description:
          'Production rollout to UK/EU cloud regions (AWS London, Azure UK South) with ongoing SLA-backed maintenance.',
      },
    ],
    faqs: [
      {
        question: 'How does timezone collaboration work between Spanyx in India and UK clients?',
        answer:
          'India (IST) is 4.5 hours ahead of BST and 5.5 hours ahead of GMT, giving UK teams in London, Manchester, and Birmingham a full morning and early-afternoon overlap for live meetings and real-time collaboration.',
      },
      {
        question: 'Can you host our software and AI data inside UK cloud regions for GDPR compliance?',
        answer:
          'Yes. We regularly deploy applications and private AI workloads inside AWS eu-west-2 (London) or Azure UK South so customer data remains within your chosen jurisdiction.',
      },
      {
        question: 'What software development services does Spanyx provide to UK businesses?',
        answer:
          'We engineer custom web applications, multi-tenant SaaS products, enterprise ERP systems, AI chatbots and autonomous agents, and FinTech platforms.',
      },
      {
        question: 'Can Spanyx modernize an existing legacy UK business application?',
        answer:
          'Yes. We audit legacy codebases and databases, design phased migration plans to modern TypeScript, Next.js, and PostgreSQL architectures, and ensure zero operational disruption.',
      },
      {
        question: 'How do we start a software project with Spanyx from the UK?',
        answer:
          'Click Start a Project or Contact Us to schedule a technical discovery call. We will map your requirements, recommend the right architecture, and share a clear milestone plan.',
      },
    ],
  },
  {
    slug: 'dubai',
    countryCode: 'AE',
    flag: '🇦🇪',
    countryName: 'United Arab Emirates',
    shortName: 'UAE',
    primaryCity: 'Dubai',
    marketCities: ['Dubai', 'Abu Dhabi', 'Sharjah'],
    timezoneNote: 'Near-identical GST / IST business hours (1.5-hour difference) for real-time delivery',
    locale: 'en',
    metaTitle: 'Software Development Company in Dubai, UAE | SPANYX',
    metaDescription:
      'Custom software, ERP and AI development for Dubai and UAE businesses. VAT and 2027 e-invoicing readiness, Arabic/English RTL and direct engineer access.',
    primaryKeyword: 'Software Development Company Dubai',
    secondaryKeywords: [
      'Software Development Company UAE',
      'Software Development Agency Dubai',
      'Custom Software Development Dubai',
      'AI Development Company Dubai',
      'AI Development Company UAE',
      'Web Development Company Dubai',
      'SaaS Development Dubai',
      'IT Solutions Company Dubai',
    ],
    h1: 'Software Development Company in Dubai & UAE',
    heroDescription:
      'Spanyx helps businesses across Dubai and the UAE build custom software, AI-powered business applications, scalable SaaS platforms and enterprise technology solutions.',
    heroVideo: '/videos/countries/dubai.mp4',
    heroPoster: '/videos/countries/dubai.jpg',
    hubCardDescription:
      'AI automation, FinTech platforms, enterprise ERP, and scalable SaaS engineering for ambitious businesses in Dubai, Abu Dhabi, and Sharjah.',
    introHeading: 'High-Velocity Software & AI Engineering for Dubai & the UAE',
    introParagraphs: [
      'Dubai, Abu Dhabi, and Sharjah are among the fastest-moving digital economies in the world, with enterprises rapidly adopting AI automation, digital commerce, FinTech rails, and cloud-native operations. Headquartered in India—just 1.5 hours ahead of Gulf Standard Time—Spanyx operates as a real-time engineering partner for UAE businesses.',
      'Whether you are launching a venture-backed SaaS platform in Dubai, automating multi-branch operations across the Emirates, or deploying Arabic-and-English AI customer assistants, our senior engineers build dependable software tailored to UAE business velocity.',
    ],
    servicesIntro:
      'Explore our specialized engineering services powering digital transformation, AI adoption, and enterprise platforms across the UAE.',
    featuredServices: [
      {
        title: 'AI Chatbots & Autonomous Agents',
        description:
          'Multilingual AI assistants integrated with WhatsApp Business, CRM pipelines, and booking systems for 24/7 UAE customer engagement.',
        href: '/what-we-create/ai-agents/ai-chatbot-development',
        linkLabel: 'Explore AI Chatbots',
      },
      {
        title: 'FinTech & Trading Platforms',
        description:
          'Real-time trading terminals, digital wallet ledgers, and compliance-ready financial portals engineered for UAE financial innovators.',
        href: '/what-we-create/trading-fintech-platforms',
        linkLabel: 'Explore FinTech Platforms',
      },
      {
        title: 'Enterprise ERP & Operations',
        description:
          'Unified cloud ERP uniting inventory, procurement, VAT-ready invoicing, HR, and multi-branch approvals in one platform.',
        href: '/what-we-create/erp-solutions',
        linkLabel: 'Explore ERP Solutions',
      },
      {
        title: 'Generative AI & Automation',
        description:
          'Custom document extraction, automated proposal drafting, and enterprise workflow intelligence built on secure private VPCs.',
        href: '/what-we-create/ai-agents/generative-ai-development',
        linkLabel: 'Explore Generative AI',
      },
    ],
    industriesIntro:
      'We build high-performance digital platforms across the UAE’s core commercial and consumer sectors.',
    priorityIndustries: [
      {
        slug: 'real-estate',
        name: 'Real Estate',
        marketContext: 'PropTech marketplaces, off-plan investor portals, and automated broker CRMs for Dubai & Abu Dhabi.',
      },
      {
        slug: 'hotels-restaurants',
        name: 'Hotels & Restaurants',
        marketContext: 'Direct booking engines, hospitality portals, and multi-outlet operational dashboards.',
      },
      {
        slug: 'tours-travel',
        name: 'Tours & Travel',
        marketContext: 'Dynamic itinerary builders, reservation platforms, and AI concierge experiences.',
      },
      {
        slug: 'jewelry-fashion',
        name: 'Jewelry & Fashion',
        marketContext: 'Luxury e-commerce storefronts, bespoke catalog experiences, and omnichannel inventory sync.',
      },
    ],
    techIntro:
      'Built on modern full-stack, cloud-native, and AI-ready architectures proven across high-growth UAE and global deployments.',
    whyWorkPoints: [
      {
        title: 'Full Daily Working-Hour Overlap',
        description:
          'With only a 1.5-hour difference between Dubai (GST) and India (IST), our engineers collaborate with your UAE team throughout the entire workday.',
      },
      {
        title: 'AI & Blockchain-Ready Engineering',
        description:
          'From agentic AI workflows and WhatsApp automation to high-throughput financial ledgers, we engineer modern capabilities without legacy bloat.',
      },
      {
        title: 'UAE Cloud Region Deployments',
        description:
          'Deploy directly to AWS Middle East (UAE) or Azure UAE North for low latency and local data residency.',
      },
      {
        title: 'Zero Agency Handoffs',
        description:
          'You speak directly with the senior engineers designing your database, APIs, and user experience.',
      },
    ],
    engagementSteps: [
      {
        step: '01',
        title: 'Strategy & Technical Scoping',
        description:
          'We align with your Dubai or Abu Dhabi leadership team on commercial targets, integrations, and timeline.',
      },
      {
        step: '02',
        title: 'UX Design & Architecture',
        description:
          'Clean bilingual-ready UI systems, API blueprints, and cloud infrastructure plans are signed off rapidly.',
      },
      {
        step: '03',
        title: 'Sprint Delivery & Testing',
        description:
          'Rapid two-week iterations with live staging previews, performance audits, and security verification.',
      },
      {
        step: '04',
        title: 'Launch & Continuous Scaling',
        description:
          'Production deployment in UAE cloud regions with ongoing feature expansion and AI optimization.',
      },
    ],
    faqs: [
      {
        question: 'Can businesses in Dubai and the UAE hire an India-based AI development company?',
        answer:
          'Yes. Many leading UAE enterprises and startups partner with India-based engineering teams like Spanyx because of the 1.5-hour timezone alignment, deep AI/full-stack talent, and rapid delivery velocity.',
      },
      {
        question: 'Does Spanyx have a physical office in Dubai?',
        answer:
          'Spanyx is headquartered in India and serves businesses across Dubai, Abu Dhabi, and Sharjah through dedicated remote engineering partnerships and real-time GST-aligned collaboration.',
      },
      {
        question: 'Can you integrate WhatsApp, payment gateways, and UAE cloud hosting?',
        answer:
          'Yes. We routinely integrate WhatsApp Business APIs, regional and global payment gateways, CRM/ERP systems, and deploy on AWS UAE (me-central-1) or Azure UAE North.',
      },
      {
        question: 'What types of UAE businesses benefit most from working with Spanyx?',
        answer:
          'Real estate firms, FinTech startups, hospitality groups, B2B distributors, and retail brands looking for custom software, AI chatbots, or scalable SaaS products.',
      },
      {
        question: 'How quickly can we kick off a project in Dubai?',
        answer:
          'Following an initial discovery call and scope alignment, our engineering team can begin architecture and sprint delivery within days.',
      },
    ],
  },
  {
    slug: 'riyadh',
    countryCode: 'SA',
    flag: '🇸🇦',
    countryName: 'Saudi Arabia',
    shortName: 'Saudi Arabia',
    primaryCity: 'Riyadh',
    marketCities: ['Riyadh', 'Jeddah', 'Dammam'],
    timezoneNote: '5.5+ hours of daily AST / IST overlap for real-time enterprise collaboration',
    locale: 'en',
    metaTitle: 'Software Development Company in Saudi Arabia | SPANYX',
    metaDescription:
      'Custom software, Arabic ERP and AI development for Saudi businesses, including ZATCA Phase 2 & Wave 25 e-invoicing readiness and direct engineer access.',
    primaryKeyword: 'Software Development Company Saudi Arabia',
    secondaryKeywords: [
      'Software Development Company Riyadh',
      'Software Development Agency Saudi Arabia',
      'Custom Software Development Saudi Arabia',
      'AI Development Company Saudi Arabia',
      'AI Solutions Company Saudi Arabia',
      'Enterprise Software Development Saudi Arabia',
      'Web Development Company Saudi Arabia',
      'SaaS Development Saudi Arabia',
    ],
    h1: 'Software Development Company in Saudi Arabia',
    heroDescription:
      'Spanyx partners with businesses in Saudi Arabia to develop custom software, AI-powered business solutions, enterprise applications and scalable digital platforms.',
    heroVideo: '/videos/countries/riyadh.mp4',
    heroPoster: '/videos/countries/riyadh.jpg',
    hubCardDescription:
      'Enterprise digital transformation, AI-powered automation, and custom business applications for organizations across Riyadh, Jeddah, and Dammam.',
    introHeading: 'Engineering Digital Transformation for Saudi Arabian Enterprises',
    introParagraphs: [
      'Saudi Arabia is undergoing one of the most ambitious economic and digital transformations in the region, with private enterprises across Riyadh, Jeddah, and Dammam investing heavily in automation, cloud infrastructure, and AI-driven efficiency in alignment with Vision 2030 market momentum. Headquartered in India, Spanyx provides Saudi businesses with dedicated software engineering and AI development capacity.',
      'We build custom enterprise applications, financial technology platforms, bilingual-ready customer portals, and intelligent workflow automation designed to help Saudi organizations scale operations reliably.',
    ],
    servicesIntro:
      'Explore our custom software, AI automation, and enterprise platform capabilities tailored for private-sector growth in Saudi Arabia.',
    featuredServices: [
      {
        title: 'Enterprise Software & ERP Systems',
        description:
          'Custom cloud ERP platforms unifying procurement, multi-site inventory, HR workflows, and executive analytics for Saudi enterprises.',
        href: '/what-we-create/erp-solutions',
        linkLabel: 'Explore ERP Solutions',
      },
      {
        title: 'Agentic AI & Process Automation',
        description:
          'Autonomous AI workflows with human-in-the-loop approvals, document processing, and ERP/CRM integration.',
        href: '/what-we-create/ai-agents/agentic-ai',
        linkLabel: 'Explore Agentic AI',
      },
      {
        title: 'Financial Technology Platforms',
        description:
          'Secure payment portals, ledger systems, and real-time financial analytics engineered for high reliability.',
        href: '/what-we-create/trading-fintech-platforms',
        linkLabel: 'Explore FinTech Platforms',
      },
      {
        title: 'SaaS Product Development',
        description:
          'Launch scalable B2B and B2C SaaS platforms tailored for the growing Saudi and GCC digital economy.',
        href: '/what-we-create/saas-platforms',
        linkLabel: 'Explore SaaS Platforms',
      },
    ],
    industriesIntro:
      'Spanyx delivers custom digital platforms across Saudi Arabia’s fastest-growing commercial industries.',
    priorityIndustries: [
      {
        slug: 'b2b',
        name: 'B2B Enterprise',
        marketContext: 'Supply chain portals, vendor management, and automated enterprise procurement.',
      },
      {
        slug: 'real-estate',
        name: 'Real Estate',
        marketContext: 'Smart property portals, development project dashboards, and investor reporting.',
      },
      {
        slug: 'banking-finance',
        name: 'Banking & Finance',
        marketContext: 'Modern FinTech applications, automated compliance workflows, and financial dashboards.',
      },
      {
        slug: 'medical-doctors',
        name: 'Medical & Doctors',
        marketContext: 'Clinic management platforms, patient portals, and AI appointment assistants.',
      },
    ],
    techIntro:
      'Engineered with proven enterprise stacks supporting high availability, role-based security, and regional cloud hosting.',
    whyWorkPoints: [
      {
        title: 'Aligned With KSA Business Hours',
        description:
          'With only a 2.5-hour difference between Riyadh (AST) and India (IST), your team gets real-time engineering collaboration throughout the week.',
      },
      {
        title: 'Bilingual & RTL-Ready UI Engineering',
        description:
          'We architect clean Next.js frontends structured to support both English and Arabic (RTL) interfaces as your platform scales.',
      },
      {
        title: 'Regional Cloud & Data Residency',
        description:
          'Deployments can be configured for Middle East cloud regions to meet corporate governance and latency expectations.',
      },
      {
        title: 'Senior Engineering Accountability',
        description:
          'Dedicated technical leads, clean documentation, and full source-code ownership for your Saudi organization.',
      },
    ],
    engagementSteps: [
      {
        step: '01',
        title: 'Business & Technical Discovery',
        description:
          'We map your enterprise workflows, integration points, and digital transformation goals with your Riyadh or Jeddah team.',
      },
      {
        step: '02',
        title: 'Architecture & Security Design',
        description:
          'Define database schemas, role-based access controls, and cloud topology before engineering sprints begin.',
      },
      {
        step: '03',
        title: 'Iterative Engineering & QA',
        description:
          'Regular sprint demos, rigorous QA testing, and transparent progress tracking ensure predictable delivery.',
      },
      {
        step: '04',
        title: 'Deployment & Ongoing Evolution',
        description:
          'Smooth production launch with long-term engineering support, security updates, and AI capability expansion.',
      },
    ],
    faqs: [
      {
        question: 'How does Spanyx collaborate with businesses in Riyadh, Jeddah, and Dammam?',
        answer:
          'Spanyx operates from our headquarters in India with 5.5+ hours of daily overlap with Saudi Arabia (AST), enabling live sprint reviews, real-time messaging, and direct access to senior engineers.',
      },
      {
        question: 'Can Spanyx build enterprise software aligned with our Vision 2030 digital initiatives?',
        answer:
          'Yes. While we are an independent private technology company, we help Saudi businesses modernize operations, automate workflows with AI, and launch scalable digital platforms that support private-sector growth.',
      },
      {
        question: 'Do you support Arabic and English interfaces in custom applications?',
        answer:
          'Yes. Our frontend architecture supports bilingual English/Arabic layouts, including clean RTL styling and localized content structures.',
      },
      {
        question: 'What types of AI solutions can Spanyx build for Saudi companies?',
        answer:
          'We build enterprise knowledge assistants (RAG), customer support chatbots, automated document extraction pipelines, and multi-agent operational workflows.',
      },
      {
        question: 'Who owns the software and data once the project is delivered?',
        answer:
          'Your organization retains 100% ownership of the source code, intellectual property, cloud accounts, and all business data.',
      },
    ],
  },
  {
    slug: 'toronto',
    countryCode: 'CA',
    flag: '🇨🇦',
    countryName: 'Canada',
    shortName: 'Canada',
    primaryCity: 'Toronto',
    marketCities: ['Toronto', 'Vancouver', 'Montreal'],
    timezoneNote: 'EST / PST morning overlap for smooth Toronto, Montreal, and Vancouver sprints',
    locale: 'en',
    metaTitle: 'Software Development Company in Canada | SPANYX',
    metaDescription:
      'Custom software, SaaS, ERP and AI development for Canadian businesses. Bilingual EN/FR interfaces, PIPEDA & Law 25 readiness and direct engineer access.',
    primaryKeyword: 'Software Development Company Canada',
    secondaryKeywords: [
      'Software Development Agency Canada',
      'Custom Software Development Canada',
      'AI Development Company Canada',
      'SaaS Development Company Canada',
      'Web Development Company Canada',
      'Enterprise Software Development Canada',
      'Software Development Services Canada',
    ],
    h1: 'Software Development Company in Canada',
    heroDescription:
      'Spanyx provides custom software development, AI engineering, SaaS product development and scalable web applications for businesses across Canada.',
    heroVideo: '/videos/countries/toronto.mp4',
    heroPoster: '/videos/countries/toronto.jpg',
    hubCardDescription:
      'Scalable SaaS platforms, AI-powered applications, and enterprise software engineering for teams in Toronto, Vancouver, and Montreal.',
    introHeading: 'Remote Software & AI Engineering Partner for Canadian Businesses',
    introParagraphs: [
      'Canada’s technology corridors in Toronto, Vancouver, and Montreal are home to thriving SaaS startups, FinTech innovators, and mid-market enterprises seeking dependable engineering capacity. Headquartered in India, Spanyx partners with Canadian organizations to design, build, and scale custom software and AI-powered applications without the delays of local recruitment.',
      'Our senior engineers work as an extension of your product team—delivering clean TypeScript, Next.js, Node.js, and Python systems backed by automated testing and transparent sprint milestones.',
    ],
    servicesIntro:
      'Explore our software engineering and AI services built for Canadian startups, scale-ups, and enterprise teams.',
    featuredServices: [
      {
        title: 'AI Engineering & Copilots',
        description:
          'Custom AI copilots, semantic document search, and automated customer workflows built with strict data boundaries.',
        href: '/what-we-create/ai-agents/ai-development',
        linkLabel: 'Explore AI Development',
      },
      {
        title: 'SaaS Product Engineering',
        description:
          'End-to-end SaaS platforms from MVP architecture to multi-tenant enterprise scaling with subscription billing and analytics.',
        href: '/what-we-create/saas-platforms',
        linkLabel: 'Explore SaaS Platforms',
      },
      {
        title: 'Web Application Development',
        description:
          'Fast, accessible web applications, client portals, and internal dashboards engineered for Canadian businesses.',
        href: '/what-we-create/web-applications',
        linkLabel: 'Explore Web Applications',
      },
      {
        title: 'Business Automation & ERP',
        description:
          'Unify fragmented spreadsheets, approvals, and accounting integrations into a single reliable cloud platform.',
        href: '/what-we-create/erp-solutions',
        linkLabel: 'Explore ERP Solutions',
      },
    ],
    industriesIntro:
      'We engineer dependable digital platforms across key Canadian industries.',
    priorityIndustries: [
      {
        slug: 'banking-finance',
        name: 'Banking & Finance',
        marketContext: 'Financial dashboards, automated reporting, and secure client portals.',
      },
      {
        slug: 'e-commerce',
        name: 'E-Commerce',
        marketContext: 'Modern headless commerce, order management, and AI product discovery.',
      },
      {
        slug: 'school-education',
        name: 'School & Education',
        marketContext: 'EdTech learning platforms, student administration, and virtual assessment tools.',
      },
      {
        slug: 'medical-doctors',
        name: 'Medical & Doctors',
        marketContext: 'Clinic portals, digital intake workflows, and patient scheduling systems.',
      },
    ],
    techIntro:
      'Every Canadian project leverages proven, modern full-stack and AI frameworks with clean documentation.',
    whyWorkPoints: [
      {
        title: 'Scale Engineering Without Hiring Delays',
        description:
          'Launch new products or clear engineering backlogs in weeks rather than spending months recruiting in competitive Canadian talent markets.',
      },
      {
        title: 'PIPEDA-Conscious Architecture',
        description:
          'We design systems with Canadian cloud region hosting (AWS ca-central-1), role-based access, and strict data privacy controls.',
      },
      {
        title: 'Bilingual-Ready Web Architecture',
        description:
          'Clean i18n-ready Next.js structures make it straightforward to support both English and French audiences across Canada.',
      },
      {
        title: 'Direct Communication & Full IP',
        description:
          'Work directly with senior engineers in daily overlap windows and retain 100% ownership of your codebase.',
      },
    ],
    engagementSteps: [
      {
        step: '01',
        title: 'Discovery & Roadmap Definition',
        description:
          'We review your product goals, existing stack, and priorities during EST/PST-friendly sessions.',
      },
      {
        step: '02',
        title: 'Architecture & Sprint Planning',
        description:
          'Clear technical specifications, database models, and sprint milestones are established upfront.',
      },
      {
        step: '03',
        title: 'Iterative Build & Review',
        description:
          'Weekly staging updates, automated tests, and transparent pull requests keep your Canadian team aligned.',
      },
      {
        step: '04',
        title: 'Launch & Continuous Optimization',
        description:
          'Deploy to Canadian cloud regions with ongoing monitoring, maintenance, and feature delivery.',
      },
    ],
    faqs: [
      {
        question: 'How does Spanyx manage collaboration with teams in Toronto, Vancouver, and Montreal?',
        answer:
          'We maintain dedicated morning overlap windows for Eastern and Pacific timezones, using Slack, GitHub, and scheduled video standups so your Canadian team always has direct visibility.',
      },
      {
        question: 'Can our software and AI data be hosted in Canada?',
        answer:
          'Yes. We deploy directly to Canadian cloud regions such as AWS ca-central-1 (Montreal/Calgary) or Azure Canada Central so your data stays within Canada.',
      },
      {
        question: 'Can Spanyx help us build an MVP for a Canadian SaaS startup?',
        answer:
          'Yes. We help founders move from concept to a production-grade multi-tenant SaaS platform with authentication, billing, and clean architecture ready for future scale.',
      },
      {
        question: 'Do you support English and French localization?',
        answer:
          'Yes. Our Next.js applications can be structured with clean internationalization (i18n) routing and content layers for English and French users.',
      },
      {
        question: 'What happens after our software launches?',
        answer:
          'We offer flexible ongoing engineering retainers for new features, cloud monitoring, security patches, and AI model updates.',
      },
    ],
  },
  {
    slug: 'sydney',
    countryCode: 'AU',
    flag: '🇦🇺',
    countryName: 'Australia',
    shortName: 'Australia',
    primaryCity: 'Sydney',
    marketCities: ['Sydney', 'Melbourne', 'Brisbane'],
    timezoneNote: '4.5 to 5.5 hours of AEST / AEDT overlap for same-day sprint collaboration',
    locale: 'en',
    metaTitle: 'Software Development Company in Australia | SPANYX',
    metaDescription:
      'Custom software, AI and ERP development for Australian businesses. Xero and MYOB integrations, Australian Privacy Act readiness and direct engineer access.',
    primaryKeyword: 'Software Development Company Australia',
    secondaryKeywords: [
      'Software Development Agency Australia',
      'Custom Software Development Australia',
      'AI Development Company Australia',
      'AI Solutions Australia',
      'SaaS Development Company Australia',
      'Web Development Company Australia',
      'Enterprise Software Development Australia',
    ],
    h1: 'Software Development Company in Australia',
    heroDescription:
      'Spanyx helps Australian businesses develop custom software, AI-powered applications, scalable SaaS platforms and modern digital products through flexible technology partnerships.',
    heroVideo: '/videos/countries/sydney.mp4',
    heroPoster: '/videos/countries/sydney.jpg',
    hubCardDescription:
      'Custom web applications, AI workflow automation, and SaaS product engineering for businesses in Sydney, Melbourne, and Brisbane.',
    introHeading: 'Same-Day Remote Software & AI Engineering for Australian Businesses',
    introParagraphs: [
      'Businesses in Sydney, Melbourne, and Brisbane need agile technology partners who can deliver modern software and AI automation without timezone friction. Headquartered in India, Spanyx shares a substantial portion of the workday with Australian Eastern Time—enabling same-day code reviews, live sprint demos, and responsive engineering support.',
      'We partner with Australian enterprises, digital agencies, and product founders to build custom web platforms, SaaS applications, ERP workflows, and practical AI integrations.',
    ],
    servicesIntro:
      'Explore our full-stack software and AI development services tailored for the Australian market.',
    featuredServices: [
      {
        title: 'AI Workflow Automation & Agents',
        description:
          'Automate customer triage, quoting, and internal knowledge lookup with grounded AI agents connected to your business tools.',
        href: '/what-we-create/ai-agents',
        linkLabel: 'Explore AI Agents',
      },
      {
        title: 'Custom SaaS Development',
        description:
          'Build resilient, multi-tenant SaaS platforms with clean UX, automated billing, and Australian cloud deployment.',
        href: '/what-we-create/saas-platforms',
        linkLabel: 'Explore SaaS Platforms',
      },
      {
        title: 'Enterprise Web Applications',
        description:
          'Client portals, booking platforms, and operational dashboards engineered with Next.js, TypeScript, and PostgreSQL.',
        href: '/what-we-create/web-applications',
        linkLabel: 'Explore Web Applications',
      },
      {
        title: 'Scroll-Driven Product Experiences',
        description:
          'High-frame-rate interactive product showcases and brand websites built for high conversion.',
        href: '/what-we-create/scroll-driven-animations',
        linkLabel: 'Explore Scroll Animations',
      },
    ],
    industriesIntro:
      'We build tailored digital platforms across Australia’s core service, commerce, and enterprise sectors.',
    priorityIndustries: [
      {
        slug: 'real-estate',
        name: 'Real Estate',
        marketContext: 'Property listing platforms, buyer portals, and automated agent CRM workflows.',
      },
      {
        slug: 'jobs-recruiters',
        name: 'Jobs & Recruiters',
        marketContext: 'Talent marketplaces, candidate screening automation, and employer dashboards.',
      },
      {
        slug: 'food-beverage',
        name: 'Food & Beverage',
        marketContext: 'Wholesale ordering portals, supply chain tracking, and customer loyalty platforms.',
      },
      {
        slug: 'tours-travel',
        name: 'Tours & Travel',
        marketContext: 'Experience booking engines, itinerary planners, and mobile-first travel portals.',
      },
    ],
    techIntro:
      'Modern, maintainable stacks hosted in Sydney or Melbourne cloud regions for optimal speed across Australia.',
    whyWorkPoints: [
      {
        title: 'Same-Day APAC Collaboration',
        description:
          'India (IST) overlaps with Sydney and Melbourne (AEST/AEDT) for 4.5 to 5.5 hours every business day, enabling rapid same-day turnaround.',
      },
      {
        title: 'Sydney Cloud Hosting Ready',
        description:
          'Deploy to AWS ap-southeast-2 (Sydney) or Azure Australia East for low-latency performance and Australian data residency.',
      },
      {
        title: 'Practical, ROI-Focused AI',
        description:
          'We focus on AI systems that solve real operational bottlenecks—automated support, document parsing, and internal search.',
      },
      {
        title: 'Transparent Pricing & Full IP',
        description:
          'Clear milestone commitments, direct senior engineer communication, and 100% source-code ownership.',
      },
    ],
    engagementSteps: [
      {
        step: '01',
        title: 'Australian Discovery Session',
        description:
          'We align with your Sydney, Melbourne, or Brisbane team on scope, integrations, and business outcomes.',
      },
      {
        step: '02',
        title: 'Technical Blueprint & UI Design',
        description:
          'Architecture diagrams, schema designs, and responsive UI prototypes are reviewed together.',
      },
      {
        step: '03',
        title: 'Two-Week Agile Sprints',
        description:
          'Continuous staging deployments and live demos ensure your team sees working software every sprint.',
      },
      {
        step: '04',
        title: 'Production Rollout & Support',
        description:
          'Launch on Australian cloud infrastructure with ongoing monitoring, optimization, and feature updates.',
      },
    ],
    faqs: [
      {
        question: 'How does timezone overlap work between India and Australia?',
        answer:
          'India is 4.5 to 5.5 hours behind Sydney and Melbourne, giving Australian teams a full afternoon overlap for daily standups, demos, and real-time engineering collaboration.',
      },
      {
        question: 'Can you host our application and database in Sydney?',
        answer:
          'Yes. We routinely deploy production infrastructure to AWS Sydney (ap-southeast-2) or Azure Australia East so data remains in Australia with fast local response times.',
      },
      {
        question: 'What types of software does Spanyx build for Australian businesses?',
        answer:
          'We build custom web applications, B2B SaaS products, enterprise ERP portals, AI chatbots and workflow agents, and high-converting corporate websites.',
      },
      {
        question: 'Can Spanyx integrate with Xero, MYOB, Stripe, or existing CRMs?',
        answer:
          'Yes. We engineer reliable REST and GraphQL integrations with accounting platforms, payment gateways, and existing CRM/ERP tools.',
      },
      {
        question: 'How do we begin a project with Spanyx from Australia?',
        answer:
          'Use the Start a Project or Discuss Your Project button to book an initial technical call during your local business hours.',
      },
    ],
  },
  {
    slug: 'berlin',
    countryCode: 'DE',
    flag: '🇩🇪',
    countryName: 'Germany',
    shortName: 'Germany',
    primaryCity: 'Berlin / Munich',
    marketCities: ['Berlin', 'Munich', 'Frankfurt'],
    timezoneNote: '4.5+ hours of daily CET / CEST overlap for structured German engineering sprints',
    locale: 'en',
    localizationReadyNote: 'Structured for future German (de-DE) localization',
    metaTitle: 'Software Development Company in Germany | SPANYX',
    metaDescription:
      'Custom software, ERP and AI development for companies in Germany. GDPR-aware architecture, EU hosting, E-Rechnung readiness and direct engineer access.',
    primaryKeyword: 'Software Development Company Germany',
    secondaryKeywords: [
      'Software Development Agency Germany',
      'Custom Software Development Germany',
      'AI Development Company Germany',
      'Enterprise Software Development Germany',
      'SaaS Development Germany',
      'Web Development Company Germany',
      'Softwareentwicklungsunternehmen',
      'Softwareentwicklung Unternehmen',
    ],
    h1: 'Software Development Company in Germany',
    heroDescription:
      'Spanyx delivers custom software engineering, AI-powered applications, enterprise solutions and scalable SaaS platforms for businesses across Germany.',
    heroVideo: '/videos/countries/berlin.mp4',
    heroPoster: '/videos/countries/berlin.jpg',
    hubCardDescription:
      'Disciplined enterprise software, industrial AI automation, and GDPR-conscious SaaS engineering for teams in Berlin, Munich, and Frankfurt.',
    introHeading: 'Precision Remote Software & AI Engineering for German Businesses',
    introParagraphs: [
      'Germany’s technology hubs in Berlin, Munich, and Frankfurt demand engineering partners who value architectural rigor, long-term maintainability, and strict data privacy. Headquartered in India, Spanyx collaborates with German startups, Mittelstand enterprises, and FinTech teams to build custom software, industrial automation tools, and AI-powered applications.',
      'Our engineering culture emphasizes clean TypeScript, modular APIs, thorough documentation, and GDPR-conscious cloud architectures—delivering dependable software with zero agency handoffs.',
    ],
    servicesIntro:
      'Explore our custom software engineering, enterprise automation, and AI development capabilities structured for German businesses.',
    featuredServices: [
      {
        title: 'Enterprise Software & Industrial Automation',
        description:
          'Custom ERP modules, production workflow dashboards, and API-driven automation engineered for German operational precision.',
        href: '/what-we-create/erp-solutions',
        linkLabel: 'Explore ERP Solutions',
      },
      {
        title: 'AI Engineering & Private RAG',
        description:
          'Private VPC AI systems, technical document intelligence, and grounded enterprise assistants with strict access boundaries.',
        href: '/what-we-create/ai-agents/ai-development',
        linkLabel: 'Explore AI Development',
      },
      {
        title: 'B2B SaaS Platforms',
        description:
          'Scalable multi-tenant SaaS products with EU-hosted databases, role-based permissions, and clean developer APIs.',
        href: '/what-we-create/saas-platforms',
        linkLabel: 'Explore SaaS Platforms',
      },
      {
        title: 'Custom Web Applications',
        description:
          'High-performance web applications and enterprise portals built with Next.js, Node.js, and PostgreSQL.',
        href: '/what-we-create/web-applications',
        linkLabel: 'Explore Web Applications',
      },
    ],
    industriesIntro:
      'Spanyx builds reliable digital platforms across Germany’s core industrial, financial, and digital commerce sectors.',
    priorityIndustries: [
      {
        slug: 'b2b',
        name: 'B2B Enterprise',
        marketContext: 'Mittelstand supplier portals, B2B ordering platforms, and ERP workflow automation.',
      },
      {
        slug: 'banking-finance',
        name: 'Banking & Finance',
        marketContext: 'Frankfurt-ready FinTech interfaces, audit-logged financial ledgers, and analytics.',
      },
      {
        slug: 'e-commerce',
        name: 'E-Commerce',
        marketContext: 'High-speed European storefronts, inventory synchronization, and customer portals.',
      },
      {
        slug: 'health-beauty',
        name: 'Health & Beauty',
        marketContext: 'Digital booking systems, consumer brands, and personalized product platforms.',
      },
    ],
    techIntro:
      'Clean, documented, open-standard stacks engineered for EU data residency and long-term maintainability.',
    whyWorkPoints: [
      {
        title: 'Strong CET / CEST Business Overlap',
        description:
          'India and Germany share 3.5 to 4.5 hours of daily working overlap, supporting structured standups, code reviews, and sprint demos.',
      },
      {
        title: 'EU Data Residency & GDPR Focus',
        description:
          'Deploy applications and AI pipelines inside AWS Frankfurt (eu-central-1) or Azure Germany West Central with strict encryption and access controls.',
      },
      {
        title: 'Localization-Ready Architecture',
        description:
          'While our primary consultation and engineering documentation run in English, every platform can be cleanly localized for German (de-DE) users.',
      },
      {
        title: 'Disciplined Engineering Standards',
        description:
          'Strict TypeScript, modular architecture, automated checks, and full intellectual property ownership.',
      },
    ],
    engagementSteps: [
      {
        step: '01',
        title: 'Technical Discovery & Compliance Review',
        description:
          'We align with your Berlin, Munich, or Frankfurt stakeholders on functional scope, integrations, and EU hosting requirements.',
      },
      {
        step: '02',
        title: 'Architecture & Specification',
        description:
          'Detailed data models, API contracts, and system architecture are documented and approved prior to implementation.',
      },
      {
        step: '03',
        title: 'Structured Sprint Delivery',
        description:
          'Predictable sprint cycles with automated type/integration checks, clean pull requests, and staging reviews.',
      },
      {
        step: '04',
        title: 'EU Deployment & Long-Term Maintenance',
        description:
          'Production deployment in Frankfurt or EU cloud regions with ongoing SLA-aligned engineering support.',
      },
    ],
    faqs: [
      {
        question: 'How does Spanyx collaborate with companies in Berlin, Munich, and Frankfurt?',
        answer:
          'We work in English from our India headquarters with 3.5 to 4.5 hours of daily CET/CEST overlap, providing direct access to senior engineers via Slack, Teams, Jira, and GitHub.',
      },
      {
        question: 'Can our software and AI data be hosted in Frankfurt (EU) for GDPR compliance?',
        answer:
          'Yes. We regularly configure deployments inside AWS eu-central-1 (Frankfurt) or Azure Germany West Central so all application and AI data remains within the European Union.',
      },
      {
        question: 'Can Spanyx build German-language (de-DE) user interfaces?',
        answer:
          'Yes. Our Next.js applications use structured i18n-ready architecture so German-language localization can be added smoothly alongside English.',
      },
      {
        question: 'What industries in Germany does Spanyx support?',
        answer:
          'We build software for B2B Mittelstand enterprises, FinTech companies, SaaS startups, industrial automation teams, and e-commerce businesses.',
      },
      {
        question: 'Does Spanyx have a physical office in Germany?',
        answer:
          'No. Spanyx is headquartered in India and serves German businesses through dedicated remote software engineering partnerships.',
      },
    ],
  },
  {
    slug: 'india',
    countryCode: 'IN',
    flag: '🇮🇳',
    countryName: 'India',
    shortName: 'India',
    primaryCity: 'Pune',
    marketCities: ['Pune', 'Mumbai', 'Bengaluru', 'Delhi NCR'],
    timezoneNote: 'IST (UTC+5:30) · Headquarters & Core Engineering Base',
    locale: 'en',
    metaTitle: 'Software Development Company in India, Pune | SPANYX',
    metaDescription:
      'Pune-based software development company building custom ERP, SaaS, AI and web applications for Indian enterprises with Tally, GST and UPI integration.',
    primaryKeyword: 'software development company in India',
    secondaryKeywords: [
      'custom software development company in India',
      'software development company in Pune',
      'ERP software development India',
      'AI development company India',
      'SaaS development company India',
    ],
    h1: 'Software Development Company in Pune, India',
    heroDescription:
      'Headquartered in Pune, India, SPANYX builds custom ERP platforms, SaaS products, enterprise web applications, and AI agent workflows for businesses across Pune, Mumbai, Bengaluru, and Delhi NCR—with native Tally/SAP, GST e-invoicing, UPI/Razorpay, and DPDP-aligned engineering.',
    hubCardDescription:
      'Our Pune headquarters and core engineering centre delivering custom ERP, SaaS, AI agents, and Tally/GST/UPI integrations across India.',
    introHeading: 'Custom Software Engineering from Pune for Indian Enterprises',
    introParagraphs: [
      'From our engineering headquarters in Pune, SPANYX partners with Indian enterprises, universities, healthcare groups, and high-growth startups across Mumbai, Bengaluru, Hyderabad, and Delhi NCR.',
      'We build systems tailored for Indian operations—including GST e-invoicing, Tally and SAP ERP sync, Razorpay and UPI payment rails, WhatsApp business workflows, and Digital Personal Data Protection (DPDP) Act readiness.',
    ],
    servicesIntro:
      'Full-stack engineering services delivered directly by our Pune-based team with clear sprint milestones and full source-code ownership.',
    featuredServices: [
      {
        title: 'Custom ERP & Tally Integration',
        description:
          'Unified ERP dashboards with GST billing, e-way bills, Tally/SAP sync, and multi-branch inventory tracking.',
        href: '/what-we-create/erp-solutions',
        linkLabel: 'Explore ERP Solutions',
      },
      {
        title: 'AI Agents & WhatsApp Automation',
        description:
          'Grounded RAG assistants, document parsing, and automated WhatsApp/CRM workflows for Indian operations.',
        href: '/what-we-create/ai-agents',
        linkLabel: 'Explore AI Agents',
      },
      {
        title: 'SaaS & Web Platforms',
        description:
          'Multi-tenant SaaS products and high-speed Next.js web applications with Razorpay/UPI checkout.',
        href: '/what-we-create/saas-platforms',
        linkLabel: 'Explore SaaS Platforms',
      },
    ],
    industriesIntro:
      'Serving Indian real estate, education, healthcare, B2B distribution, and FinTech organizations.',
    priorityIndustries: [
      {
        slug: 'school-education',
        name: 'School & Education',
        marketContext: 'University ERP portals, attendance, fee automation, and LMS platforms.',
      },
      {
        slug: 'b2b',
        name: 'B2B Platforms & Wholesale',
        marketContext: 'Distributor portals with GST invoicing, tiered pricing, and Tally sync.',
      },
      {
        slug: 'real-estate',
        name: 'Real Estate',
        marketContext: 'RERA-ready property portals, channel partner CRMs, and automated leasing.',
      },
      {
        slug: 'banking-finance',
        name: 'Banking & Finance',
        marketContext: 'FinTech dashboards, UPI/Razorpay rails, and DPDP-aligned audit logs.',
      },
    ],
    techIntro:
      'Production TypeScript, Next.js, Node.js, Python, PostgreSQL, and AWS architectures engineered in Pune.',
    whyWorkPoints: [
      {
        title: 'Pune Engineering Headquarters',
        description:
          'Collaborate directly with our senior full-stack, ERP, and AI engineers based in Pune, India—with zero outsourcing layers.',
      },
      {
        title: 'GST, Tally & UPI Ready',
        description:
          'Deep experience integrating GST e-invoicing, Tally/SAP accounting, Razorpay/UPI payments, and WhatsApp Business APIs.',
      },
      {
        title: 'DPDP-Aligned Security & IP Ownership',
        description:
          'Role-based access control, encrypted audit logs, and 100% source-code ownership transferred to your company.',
      },
      {
        title: 'Transparent Milestone Delivery',
        description:
          'Written project scopes, predictable sprint demos, and long-term maintenance without hidden agency markups.',
      },
    ],
    engagementSteps: [
      {
        step: '01',
        title: 'Discovery & Scope Definition',
        description:
          'We map your operational workflows, GST/ERP integration needs, and technical architecture in a written scope.',
      },
      {
        step: '02',
        title: 'Sprint-Based Engineering',
        description:
          'Weekly demos directly with the Pune engineering team building your platform.',
      },
      {
        step: '03',
        title: 'QA, Launch & Support',
        description:
          'Automated testing, cloud deployment, and ongoing SLA-backed maintenance.',
      },
    ],
    faqs: [
      {
        question: 'Where is SPANYX headquartered in India?',
        answer:
          'SPANYX is headquartered in Pune, Maharashtra, India, and serves businesses across Pune, Mumbai, Bengaluru, Hyderabad, Delhi NCR, and international markets.',
      },
      {
        question: 'Can SPANYX integrate custom ERP software with Tally and GST e-invoicing?',
        answer:
          'Yes. We build custom ERP platforms that sync with Tally and SAP accounting, automate GST e-invoicing, and connect with Razorpay/UPI payment gateways.',
      },
      {
        question: 'Do clients receive full source-code ownership?',
        answer:
          'Yes. Every repository, database schema, and cloud configuration built for your project is delivered with 100% client IP ownership.',
      },
    ],
  },
];

export function getCountryBySlug(slug: string): CountryLandingData | undefined {
  return COUNTRY_LANDING_PAGES.find((c) => c.slug === slug);
}
