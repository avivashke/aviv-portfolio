export type ProjectCategory =
  | 'AI & Agents'
  | 'SaaS & Operations'
  | 'Marketplaces & Commerce'
  | 'Real-Time & Audio';

export interface Project {
  id: string;
  name: string;
  repoName: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  year: string;
  featured?: boolean;
  repoUrl: string;
  liveUrl?: string;
  accentFrom: string;
  accentTo: string;
  stack: string[];
  highlights: string[];
  architecture: string;
  impact: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  note?: string;
  linkedProjectId?: string;
  summary: string;
  bullets: { label: string; detail: string }[];
}

export const PROFILE = {
  name: 'Aviv Ashkenazi',
  initials: 'AA',
  headline: 'Technical Product & Operations Lead · Full-Stack & AI Systems Builder',
  shortTitle: 'Business & Product Operations · Full-Stack & Cloudflare Edge',
  location: 'Israel · Open to Global Remote',
  availability: 'Open to Senior Product Ops, Solutions Engineering & Full-Stack AI Roles',
  email: 'avivashke95@gmail.com',
  phone: '058-673-5953',
  phoneHref: 'tel:+972586735953',
  github: 'https://github.com/avivashke',
  githubHandle: '@avivashke',
  cvPdfPath: '/Aviv_Ashkenazi_CV.pdf',
  summary:
    'Business-oriented technical leader who bridges end-to-end B2B customer operations with hands-on full-stack and AI engineering. At ClaimAI, I own the entire customer lifecycle—from discovery and negotiation to delivery, retention, and executive partnering—while architecting and shipping the company’s internal CRM and automation platform. Across 8 production repositories, I build zero-cost edge applications, privacy-first AI agents, and resilient web systems on TypeScript, React, Next.js, and Cloudflare.',
  metrics: [
    { value: '8', label: 'Production Repositories', detail: 'TypeScript, React, Next.js & Edge' },
    { value: '6', label: 'Live Cloudflare Apps', detail: 'Workers, Pages, D1, R2, KV & AI' },
    { value: '4', label: 'Spoken Languages', detail: 'Hebrew, English, Spanish & Arabic' },
    { value: 'E2E', label: 'B2B + Code Ownership', detail: 'From Discovery to Deployed Software' },
  ],
  languages: [
    { name: 'Hebrew', level: 'Fluent / Native', pct: 100 },
    { name: 'English', level: 'Fluent', pct: 96 },
    { name: 'Spanish', level: 'Fluent', pct: 94 },
    { name: 'Arabic', level: 'Upper Intermediate (B2)', pct: 74 },
  ],
  education: [
    {
      title: 'Data Analytics Certification',
      institution: 'Elevation',
      status: 'In Progress',
      focus: 'SQL analytics, data modeling, BI reporting, and business decision systems',
    },
    {
      title: 'System Administration',
      institution: 'Bluetech',
      status: 'Completed',
      focus: 'Linux administration, networking, server diagnostics, and infrastructure operations',
    },
    {
      title: 'Capital Market Technical Analysis',
      institution: 'Ganalyst',
      status: 'Completed',
      focus: 'Quantitative chart structure, market cycles, and risk-managed strategy design',
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'jobi-ai',
    name: 'Jobi AI',
    repoName: 'jobi-ai',
    tagline: 'Privacy-first bilingual AI job-application agent on a $0 Cloudflare edge stack',
    summary:
      'A TypeScript pnpm monorepo combining a grounded Career Coach, multi-provider free LLM router with local PII redaction, verified CV Knowledge Base with cross-document conflict detection, Gmail intake, and an optional human-in-the-loop WhatsApp approval bridge.',
    category: 'AI & Agents',
    year: '2026',
    featured: true,
    repoUrl: 'https://github.com/avivashke/jobi-ai',
    liveUrl: 'https://jobi-web-efe.pages.dev',
    accentFrom: '#38bdf8',
    accentTo: '#818cf8',
    stack: ['TypeScript', 'React', 'Hono', 'Cloudflare Workers', 'D1 / R2 / KV', 'Workers AI', 'Zod', 'Tailwind v4'],
    highlights: [
      'Multi-provider free LLM router (Workers AI, Gemini, Groq, OpenRouter, Ollama) with 429 quota backoff and Zod schema repair retries',
      'Local PII redaction pipeline strips emails, phone numbers, IDs, and addresses before any external LLM request',
      'Full Hebrew (RTL) & English (LTR) UI using CSS logical properties, bidi isolates, and deterministic bilingual truthfulness evals',
      'Human-in-the-loop approval cards prevent unverified facts from ever entering the Knowledge Base',
    ],
    architecture:
      'Monorepo split into apps/web (React PWA on Cloudflare Pages), apps/api (Hono Worker backed by D1, R2, KV & Workers AI), packages/shared (Zod schemas, AES-GCM/HMAC-SHA256 Web Crypto, DOCX/PDF/TXT parsers & diff engine), apps/mail-script (Google Apps Script), and apps/wa-bridge.',
    impact:
      'Demonstrates full-stack AI systems architecture, strict privacy & compliance engineering, and zero-cost serverless resilience.',
  },
  {
    id: 'claimai-control-center',
    name: 'ClaimAI Control Center',
    repoName: 'claimai-control-center',
    tagline: 'Unified B2B CRM, product delivery control center & AI spreadsheet studio',
    summary:
      'Built for ClaimAI to unify B2B sales pipelines, 360° customer lifecycle tracking, product roadmap/bug Kanban boards, role-based Google OAuth portals, and a generative AI Table Studio that ingests Excel/CSV exports directly into CRM workflows.',
    category: 'SaaS & Operations',
    year: '2026',
    featured: true,
    repoUrl: 'https://github.com/avivashke/claimai-control-center',
    liveUrl: 'https://claimai-control-center.pages.dev',
    accentFrom: '#f59e0b',
    accentTo: '#f97316',
    stack: ['TypeScript', 'React 19', 'Vite', 'Tailwind CSS', 'Dexie (IndexedDB)', 'Cloudflare Workers & KV', 'Google OAuth 2.0', 'SheetJS'],
    highlights: [
      'Google Identity Services OAuth 2.0 with granular RBAC (Admin, Editor, Viewer) and live Portal Role Simulator',
      'Local-first IndexedDB persistence via Dexie with Cloudflare Worker / KV cloud note sync for instant UI responsiveness',
      'AI Table Studio ingests Excel/CSV/JSON exports, normalizes columns automatically, and syncs leads to CRM in one click',
      'Dual Table & Kanban product delivery control linking customer accounts directly to tickets, SLAs, and release milestones',
    ],
    architecture:
      'React 19 + TypeScript SPA hosted on Cloudflare Pages paired with an edge Worker (cloudflare-worker/) for KV state synchronization and optional Express/Docker backend support.',
    impact:
      'Directly powers real-world customer operations, sales tracking, and cross-functional product prioritization at ClaimAI.',
  },
  {
    id: 'alta-capital',
    name: 'Alta Capital',
    repoName: 'alta-capital',
    tagline: 'Autonomous agent-managed quantitative trading research & walk-forward backtesting desk',
    summary:
      'Five autonomous timeframe research desks discover strategies, run realistic fee/slippage/impact backtests, harden parameters with 4-window walk-forward validation and Monte Carlo bootstrapping, and export bot code for Freqtrade, Jesse, OctoBot, and TradingView Pine Script.',
    category: 'AI & Agents',
    year: '2026',
    featured: true,
    repoUrl: 'https://github.com/avivashke/alta-capital',
    liveUrl: 'https://alta-capital.pages.dev',
    accentFrom: '#10b981',
    accentTo: '#06b6d4',
    stack: ['JavaScript', 'Cloudflare Workers', 'D1', 'Workers AI', 'Cron Triggers', 'WebLLM (WebGPU)', 'Lightweight Charts', 'Docker'],
    highlights: [
      '24/7 autonomous research cycles via Cloudflare Cron Triggers (every 15 minutes) and GitHub Actions',
      'Multi-component execution cost model incorporating maker/taker fees, bid-ask spread, and volatility-adjusted impact cost',
      'Zero-limit AI fallback chain combining LRU multi-provider API pooling, Cloudflare Workers AI, and in-browser WebGPU WebLLM',
      'Automatic semantic versioning (v1.N) upon out-of-sample gains plus code export to 6 algorithmic trading platforms',
    ],
    architecture:
      'Zero-build modular ES frontend + TradingView Lightweight Charts served via Cloudflare Workers Static Assets, backed by D1 SQL persistence, Workers AI, Node autonomous runner, and Docker/Capacitor targets.',
    impact:
      '259+ commits showcasing quantitative engineering, distributed LLM resilience, and autonomous edge scheduling.',
  },
  {
    id: 'colombase',
    name: 'ColomBase',
    repoName: 'diginomadmedellin',
    tagline: 'Trilingual (EN/ES/HE) verified expat services marketplace on Next.js 15 & Cloudflare D1',
    summary:
      'A two-sided marketplace connecting international digital nomads and relocating expats with verified local service providers in Medellín, Colombia—featuring first-party D1 auth, escrow bookings, provider onboarding, admin KPIs, and Playwright E2E coverage.',
    category: 'Marketplaces & Commerce',
    year: '2026',
    featured: true,
    repoUrl: 'https://github.com/avivashke/diginomadmedellin',
    liveUrl: 'https://colombase.pages.dev',
    accentFrom: '#a855f7',
    accentTo: '#ec4899',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Cloudflare Pages', 'Cloudflare D1', 'Tailwind CSS', 'Playwright', 'Vitest'],
    highlights: [
      'Trilingual EN / ES / HE experience with native Hebrew RTL layout, 10 service categories, and 6-filter directory search',
      'First-party workerd-compatible auth: PBKDF2-SHA256 (100k iterations), HMAC-SHA256 HttpOnly cookies, magic links & GDPR export',
      'Full booking, quote & escrow engine with 12% commission split, 14-day auto-release rule, dispute/refund flow & Stripe Connect abstraction',
      'Backed by Architecture Decision Records (DECISIONS.md), 17-table D1 ERD, Vitest unit tests, and Playwright E2E suite',
    ],
    architecture:
      '100% Cloudflare-native Next.js 15 App Router deployment via @cloudflare/next-on-pages with a 17-table Cloudflare D1 relational schema and WhatsApp Meta webhook routing.',
    impact:
      'Production-grade marketplace blueprint demonstrating security engineering, multi-language UX, and full E2E verification.',
  },
  {
    id: 'guitar-pro',
    name: 'Guitar Pro',
    repoName: 'guitar-pro',
    tagline: 'Interactive chord-sheet parser, browser OCR studio & play-along trainer on Workers + D1',
    summary:
      'Import songs from PDF, DOCX, TXT, Markdown, ChordPro, or phone photos via lazy in-browser Tesseract.js OCR; inspect voicings and music theory; transpose/capo on the fly; and practice along with a synchronized chord timeline and 43 built-in jazz charts.',
    category: 'Real-Time & Audio',
    year: '2026',
    repoUrl: 'https://github.com/avivashke/guitar-pro',
    liveUrl: 'https://guitar-pro.avivashke95.workers.dev',
    accentFrom: '#f43f5e',
    accentTo: '#fb923c',
    stack: ['TypeScript', 'React 19', 'Vite 8', 'Hono', 'Cloudflare Workers', 'D1', 'pdfjs-dist', 'Tesseract.js'],
    highlights: [
      'PDF geometry engine groups items by baseline, reconstructs two-column layouts, and strips repeating headers/footers',
      'Lazy client-side OCR pipeline deskews, upscales, contrast-stretches, and binarizes images before Tesseract recognition',
      'Syllable-snapping ChordSheet renderer prevents chords from splitting words and normalizes jazz notation (CΔ7, Bø7, etc.)',
      'Tested with Bun Test against local Miniflare D1 and auto-deployed via GitHub Actions with live health checks',
    ],
    architecture:
      'React 19 + Vite 8 SPA served alongside a Hono edge API on Cloudflare Workers with D1 persistence and HttpOnly guest-session library isolation.',
    impact:
      'Highlights complex client-side document parsing, computer-vision preprocessing, and automated edge CI/CD.',
  },
  {
    id: 'quietfold',
    name: 'Quietfold',
    repoName: 'Dropshipping',
    tagline: 'Edge digital-product storefront generating custom printable PDFs on demand',
    summary:
      'A complete zero-inventory e-commerce storefront for undated printable planners built on Next.js 15 and OpenNext for Cloudflare Workers—generating A4 and US Letter PDFs dynamically at the edge with signed download links and automated AgentMail support.',
    category: 'Marketplaces & Commerce',
    year: '2026',
    repoUrl: 'https://github.com/avivashke/Dropshipping',
    liveUrl: 'https://quietfold.avivashke95.workers.dev',
    accentFrom: '#eab308',
    accentTo: '#22c55e',
    stack: ['Next.js 15', 'TypeScript', 'Tailwind v4', 'OpenNext', 'Cloudflare Workers', 'pdf-lib', 'Stripe', 'AgentMail'],
    highlights: [
      'Programmatic edge PDF generator (pdf-lib) creates crisp A4 and US Letter planners on demand with zero static file storage',
      'Cryptographically signed download tokens and verified Stripe / Lemon Squeezy fulfillment webhooks',
      'Zero-key demo checkout mode lets visitors test the complete purchase-to-PDF-download path immediately',
      'Signature-verified AgentMail support webhook automates customer reply workflows',
    ],
    architecture:
      'Next.js 15 App Router compiled to Cloudflare Workers via @opennextjs/cloudflare with API routes for checkout, webhooks, and streaming PDF delivery.',
    impact:
      'Showcases modern edge e-commerce architecture, programmatic PDF engineering, and turnkey webhook security.',
  },
  {
    id: 'esmeh',
    name: 'Esmeh',
    repoName: 'Esmeh',
    tagline: 'Installable WebRTC pet-monitor PWA with talk-back & spectral distress detection',
    summary:
      'Turns an old Android tablet into a 24/7 WebRTC home pet camera paired with iOS/Android viewer phones via one-scan QR pairing, two-way low-latency talk-back, adaptive bark/whine spectral alerts, and Cloudflare Durable Objects signaling.',
    category: 'Real-Time & Audio',
    year: '2026',
    repoUrl: 'https://github.com/avivashke/Esmeh',
    accentFrom: '#14b8a6',
    accentTo: '#3b82f6',
    stack: ['TypeScript', 'React 18', 'Vite PWA', 'WebRTC', 'Web Audio API', 'Cloudflare Durable Objects', 'Vitest'],
    highlights: [
      'Direct WebRTC peer-to-peer video/audio with optional Cloudflare Realtime TURN / Metered TURN relay for cellular CGNAT',
      'Adaptive Web Audio spectral analyzer detects repeated barking, whining, and anomalies, triggering snapshot capture & ntfy.sh push alerts',
      'AES-256-GCM encrypted QR pairing and stateful Cloudflare Durable Objects (RoomDO) signaling server',
      'Remote controls for front/rear camera switching, speaker gain boost, battery monitoring, and OLED anti-burn-in mode',
    ],
    architecture:
      'Installable Vite React PWA communicating with a Cloudflare Worker + SQLite-backed Durable Object (RoomDO) for room state and WebRTC signaling.',
    impact:
      'Demonstrates real-time WebRTC networking, browser signal processing, cryptography, and stateful edge primitives.',
  },
  {
    id: 'vs-shifts',
    name: 'VS Shifts',
    repoName: 'VS_Shifts',
    tagline: 'Full-stack employee shift scheduling, Recharts analytics & automated cron reporting',
    summary:
      'Built to streamline technical support operations—combining weekly/monthly/yearly shift calendars, employee availability management, Recharts coverage analytics, Excel/CSV import-export, Google OAuth, and automated node-cron email reporting.',
    category: 'SaaS & Operations',
    year: '2024',
    repoUrl: 'https://github.com/avivashke/VS_Shifts',
    accentFrom: '#6366f1',
    accentTo: '#0ea5e9',
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Node.js', 'MySQL', 'Sequelize / Prisma', 'Recharts', 'node-cron'],
    highlights: [
      'Multi-horizon shift scheduling (weekly, monthly, yearly) with automated state persistence and validation',
      'Shift comparison analytics and visual dashboards powered by Recharts',
      'Automated recurring operational email reports driven by node-cron, nodemailer, and Google APIs',
      'Spreadsheet import/export pipeline built on SheetJS (xlsx), PapaParse, and FileSaver',
    ],
    architecture:
      'React + Tailwind frontend paired with Node.js scheduling/reporting services and a MySQL relational schema modeled in Sequelize and Prisma.',
    impact:
      'Originated from real support-operations scheduling needs at VoiceSpin—bridging operational pain points with full-stack automation.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Business & Product Operations Lead',
    company: 'ClaimAI',
    period: '2026 – Present',
    note: 'Outsourced engagement via Pisga Cyber',
    linkedProjectId: 'claimai-control-center',
    summary:
      'End-to-end ownership of the B2B customer lifecycle, internal CRM & automation engineering, product prioritization, and executive partnering with the CEO.',
    bullets: [
      {
        label: 'Full Customer Lifecycle Ownership',
        detail:
          'Own B2B discovery, commercial negotiation, implementation, onboarding, technical coordination, support, customer success, retention, and billing/collections.',
      },
      {
        label: 'Smart Internal CRM & Automation',
        detail:
          'Architected and built ClaimAI’s internal CRM & delivery control center (ClaimAI Control Center) with automated workflows spanning sales, onboarding, and retention.',
      },
      {
        label: 'Product Prioritization & Specification',
        detail:
          'Own the development priority backlog—translating customer feedback into structured product specs, coordinating with engineering, and shaping the roadmap.',
      },
      {
        label: 'Technical Coordination & Support',
        detail:
          'Lead technical support and defect triage; analyze root causes and drive issues to resolution alongside the engineering team.',
      },
      {
        label: 'Team Leadership & Executive Partnering',
        detail:
          'Train and manage the customer retention team, coordinate business partnerships and technical integrations, and partner directly with the CEO on cross-functional execution.',
      },
    ],
  },
  {
    role: 'Programming & Systems Instructor · Business Development',
    company: 'Pisga Cyber',
    period: '2023 – Present',
    summary:
      'Delivering technical instruction in programming, web applications, and system administration while independently expanding client engagements and community initiatives.',
    bullets: [
      {
        label: 'Technical Curriculum Instruction',
        detail:
          'Instructed a government programming curriculum in schools covering software development, system administration, and modern web applications.',
      },
      {
        label: 'Interactive Learning Systems',
        detail:
          'Designed hands-on training materials and workshops translating complex technical concepts and system workflows into clear, practical exercises.',
      },
      {
        label: 'Business Development & Social Impact',
        detail:
          'Independently recruited new clients and led projects including Future Project—a university-preparation center for refugee high-school graduates in South Tel Aviv.',
      },
      {
        label: 'Outsourced Operations Leadership',
        detail:
          'Represent Pisga Cyber as an embedded Business & Product Operations Lead at ClaimAI.',
      },
    ],
  },
  {
    role: 'Technical Support Engineer',
    company: 'VoiceSpin',
    period: '2023 – 2024',
    note: 'Concurrent with Pisga Cyber',
    linkedProjectId: 'vs-shifts',
    summary:
      'Hands-on SQL diagnostics, Linux & Asterisk VoIP troubleshooting, custom BI reporting, and Bash workflow automation for B2B communications customers.',
    bullets: [
      {
        label: 'SQL & Incident Investigation',
        detail:
          'Diagnosed complex application and data issues using SQL queries and deep log analysis.',
      },
      {
        label: 'Linux, Networking & VoIP PBX',
        detail:
          'Troubleshot Linux production environments, network/communications incidents, and maintained Asterisk-based PBX infrastructure.',
      },
      {
        label: 'Analytics, Reporting & Automation',
        detail:
          'Built custom SQL customer reports in Grafana and JasperReports, and wrote Bash automation scripts to eliminate repetitive operational tasks.',
      },
      {
        label: 'Customer Demos & Onboarding',
        detail:
          'Delivered live technical demonstrations, system orientation, and onboarding for B2B accounts.',
      },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    track: 'Engineering & Edge Systems',
    accent: 'sky',
    categories: [
      {
        title: 'Languages & Frameworks',
        items: ['TypeScript', 'JavaScript (ES2024)', 'React 19', 'Next.js 15', 'Hono', 'Node.js', 'SQL', 'Bash', 'Tailwind CSS'],
      },
      {
        title: 'Cloudflare Edge & AI',
        items: ['Cloudflare Workers', 'Cloudflare Pages', 'D1 (Edge SQL)', 'R2 Storage', 'KV', 'Durable Objects', 'Workers AI', 'WebLLM / Free LLM Routing'],
      },
      {
        title: 'Data, Infra & Quality',
        items: ['MySQL / SQLite', 'Prisma / Sequelize', 'IndexedDB (Dexie)', 'Docker', 'Linux & Asterisk VoIP', 'WebRTC', 'Playwright E2E', 'Vitest / Bun Test'],
      },
    ],
  },
  {
    track: 'Product, Business & Operations',
    accent: 'amber',
    categories: [
      {
        title: 'B2B Lifecycle & Growth',
        items: ['End-to-End Customer Lifecycle', 'B2B Sales & Negotiation', 'Implementation & Onboarding', 'Customer Success & Retention', 'Billing & Collections', 'Partnerships'],
      },
      {
        title: 'Product & Delivery',
        items: ['Roadmap & Backlog Prioritization', 'Feature Specification', 'Customer Experience (CX)', 'Defect Triage & Escalation', 'Technical Integrations', 'Executive Partnering'],
      },
      {
        title: 'CRM, Automation & BI',
        items: ['Custom CRM Architecture', 'Internal Process Automation', 'Monday.com', 'Grafana', 'JasperReports', 'Excel & SQL Reporting'],
      },
    ],
  },
];
