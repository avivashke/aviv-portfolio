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
  isNew?: boolean;
  repoUrl: string;
  liveUrl?: string;
  /** Extra links shown next to the live demo. */
  extras?: { label: string; url: string }[];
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

export interface LeadershipPillar {
  title: string;
  subtitle: string;
  points: string[];
  accent: 'amber' | 'sky' | 'emerald' | 'indigo';
}

export const PROFILE = {
  name: 'Aviv Ashkenazi',
  initials: 'AA',
  headline: 'Product Operations & Growth Lead · B2B SaaS · GTM Systems & Revenue Analytics',
  shortTitle: 'Product Ops · Growth · GTM Systems',
  location: 'Tel Aviv, Israel · Open to Global Remote',
  availability: 'Open to Product Ops, Product Management, Solutions Engineering & Technical Delivery Roles',
  email: 'avivashke95@gmail.com',
  phone: '+972-58-673-5953',
  phoneHref: 'tel:+972586735953',
  github: 'https://github.com/avivashke',
  githubHandle: '@avivashke',
  linkedin: 'https://www.linkedin.com/in/aviv-ashkenazi-615661246/',
  linkedinHandle: 'in/aviv-ashkenazi-615661246',
  cvPdfPath: '/Aviv_Ashkenazi_CV.pdf',
  portfolioPdfPath: '/Aviv_Ashkenazi_Portfolio.pdf',
  summary:
    'Product Operations & Growth Lead who builds the operating system a B2B company runs on. At ClaimAI (B2B insurtech AI SaaS) I own the full client lifecycle: discovery, technical demo, close, onboarding and retention. I built the internal client and product management systems the team works in every day. I manage and train a new team member on ClaimAI onboarding sessions, the internal CRM and customer success, and I delegate design tasks and run quality control on deliverables. I define the North Star metric, the quarterly OKRs and the product KPIs, then connect product delivery to revenue. I am hands-on with SQL, API and webhook integrations, production logs, and React/TypeScript tools, all inside the internal systems I built myself, not inside the ClaimAI product codebase.',
  metrics: [
    { value: 'E2E', label: 'B2B Sales → Retention', detail: 'Discovery, Closing, Delivery & CS' },
    { value: 'R&D', label: 'Product & Backlog Owner', detail: 'PRDs, UX Analysis & Priority Queue' },
    { value: '11', label: 'End-to-End Shipped Apps', detail: 'AI-Assisted Delivery · 10 Live on Cloudflare' },
    { value: 'DB+Logs', label: 'Hands-On Diagnostics', detail: 'Code Reading, SQL, Kibana & Grafana' },
  ],
  languages: [
    { name: 'Hebrew', level: 'Native', pct: 100 },
    { name: 'English', level: 'Native', pct: 100 },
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
      title: 'System Administration & Mainframe Training',
      institution: 'Bluetech Education',
      status: '2024',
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

export const LEADERSHIP_PILLARS: LeadershipPillar[] = [
  {
    title: 'Product Specification & R&D Agenda',
    subtitle: 'Turning customer insights into prioritized engineering execution',
    accent: 'amber',
    points: [
      'Author structured PRDs, feature specifications, and acceptance criteria from field feedback and UX behavior analysis',
      'Own the development priority queue and sprint backlog-balancing business urgency with R&D delivery velocity',
      'Lead release verification and proactive feature rollouts to maximize adoption',
    ],
  },
  {
    title: 'Executive Partnering & Alignment',
    subtitle: 'Bridging CEO vision, enterprise clients, and engineering',
    accent: 'sky',
    points: [
      'Serve as a trusted operational partner to the CEO on cross-functional strategy and execution',
      'Translate commercial commitments and enterprise requirements directly into clear technical roadmaps',
      'Coordinate security, IT, and integration reviews with client leadership and cybersecurity teams',
    ],
  },
  {
    title: 'B2B Sales & Client Acquisition',
    subtitle: 'Driving revenue from first outreach through signed contracts',
    accent: 'emerald',
    points: [
      'Independently prospect, pitch, and acquire new organizational clients and strategic partnerships',
      'Lead B2B discovery meetings, live technical pre-sales demos, and solution scoping',
      'Own commercial negotiations, pricing/terms alignment, billing, and collections',
    ],
  },
  {
    title: 'Team Leadership, Training & Quality Control',
    subtitle: 'Onboarding a new team member and owning delivery quality',
    accent: 'emerald',
    points: [
      'Manage one new team member end to end: train her on ClaimAI customer onboarding sessions, the internal CRM and daily customer success work',
      'Delegate design tasks and run quality control on every deliverable before it reaches clients',
    ],
  },
  {
    title: 'Technical Fluency, Diagnostics & AI-Assisted Delivery',
    subtitle: 'Reading code, debugging logs & DBs, and shipping end-to-end apps',
    accent: 'indigo',
    points: [
      'Grounded coding & systems background-fluently read, review, and reason about production codebases and APIs',
      'Investigate real production incidents directly via application/server logs (Kibana, Grafana) and SQL database queries',
      'Leverage modern AI-assisted engineering workflows to architect, deploy, and continuously maintain full end-to-end applications',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'claimai-control-center',
    name: 'ClaimAI Control Center - Flagship Project',
    repoName: 'claimai-control-center-demo',
    tagline: 'My own build: the client management (CRM) and product management system a B2B insurtech team runs on every day',
    summary:
      'I built this system from zero for ClaimAI, my employer. It is the internal client management system (CRM) and product management system the team uses daily. It joins B2B sales pipelines, 360° customer lifecycle tracking, product roadmap and bug Kanban boards, role-based portals and a generative AI Table Studio. It also connects to Google Calendar and Gmail, sends WhatsApp messages to clients, books client meetings on its own, and emails daily and weekly manager reports. The linked live showcase and public repo run on 100% synthetic sample data stored locally in IndexedDB.',
    category: 'SaaS & Operations',
    year: '2026',
    featured: true,
    isNew: true,
    repoUrl: 'https://github.com/avivashke/claimai-control-center-demo',
    liveUrl: 'https://claimai-demo.avivashke95.workers.dev',
    extras: [{ label: 'GitHub', url: 'https://github.com/avivashke/claimai-control-center-demo' }],
    accentFrom: '#f59e0b',
    accentTo: '#f97316',
    stack: ['TypeScript', 'React 19', 'Vite', 'Tailwind CSS', 'Dexie (IndexedDB)', 'Cloudflare Workers & KV', 'Google OAuth 2.0', 'Google Calendar API', 'Gmail + Apps Script', 'Google Sheets', 'WhatsApp deep links', 'SheetJS'],
    highlights: [
      'My own system, built from zero: PRD to production, not a ClaimAI product I only use',
      'Google Calendar integration: two-way events, a day view, owner colors, and free-slot search for client demos',
      'Gmail integration through a Google Apps Script bridge: sends client email, reads replies, and closes the loop on booked meetings',
      'Meeting scheduling automation: the client gets the free slots (Sun–Thu, 10:00–12:00 and 13:00–15:00) and books one by a single click',
      'Automated manager reports: a daily 17:00 email plus weekly product and customer-activity reports, built from notes, status changes and calendar events',
      'WhatsApp, call and email actions in one click from every client row, the client drawer and the My Day queue',
      'Google Identity Services OAuth 2.0 with granular RBAC (Admin, Editor, Viewer) and live Portal Role Simulator',
      'Local-first IndexedDB persistence via Dexie with Cloudflare Worker / KV cloud note sync for instant UI responsiveness',
      'AI Table Studio ingests Excel/CSV/JSON exports, normalizes columns automatically, and syncs leads to CRM in one click',
      'Dual Table & Kanban product delivery control linking customer accounts directly to tickets, SLAs, and release milestones',
    ],
    architecture:
      'React 19 + TypeScript SPA hosted on Cloudflare Pages paired with an edge Worker (cloudflare-worker/) for KV state synchronization, plus a Google Apps Script web app that runs in the Gmail account and does the Calendar, Gmail and report work without an OAuth client in the browser.',
    impact:
      'Directly powers real-world customer operations, sales tracking, and cross-functional product prioritization at ClaimAI. The automated daily and weekly reports replaced hours of manual status writing every week.',
  },
  {
    id: 'citesignal',
    name: 'CiteSignal',
    repoName: 'cite-signal',
    tagline: 'Global AI Visibility (GEO) & indexed PR distribution SaaS on Cloudflare Workers, D1 & PayPal Orders v2',
    summary:
      'A full-stack Generative Engine Optimization (GEO) SaaS platform that audits live websites for AI crawler readiness (GPTBot, PerplexityBot, ClaudeBot, Google-Extended), drafts 5 tailored PR previews via Gemini 2.5 Flash, processes global multi-currency payments via PayPal Checkout Orders v2 (cards + PayPal), and tracks citations across AI answer engines.',
    category: 'SaaS & Operations',
    year: '2026',
    featured: true,
    isNew: true,
    repoUrl: 'https://github.com/avivashke/cite-signal',
    liveUrl: 'https://cite-signal.com',
    extras: [{ label: 'GitHub', url: 'https://github.com/avivashke/cite-signal' }],
    accentFrom: '#0ea5e9',
    accentTo: '#6366f1',
    stack: ['TypeScript', 'Hono', 'Cloudflare Workers', 'Cloudflare D1', 'PayPal Orders v2', 'Gemini 2.5 Flash', 'Resend', 'Cron Triggers'],
    highlights: [
      'Live HTML, JSON-LD, OpenGraph & robots.txt crawler audit computing a 4-pillar 0–100 GEO Readiness Score',
      'Resilient AI article preview pipeline (Gemini 2.5 Flash -> Free Web LLM -> Deterministic Template fallback)',
      'Zero-SDK PayPal Checkout Orders v2 integration (Visa/Mastercard guest checkout + PayPal) with server-authoritative capture and multi-currency USD/EUR/GBP support',
      'Full SEO/GEO architecture (llms.txt, multi-entity JSON-LD graph, 3 GEO pillar pages, Search Console), 6-table D1 fulfillment, WhatsApp chat & daily Resend Cron digests',
    ],
    architecture:
      'Hono edge API + responsive static PWA assets deployed on Cloudflare Workers with custom domain routing (cite-signal.com), 6-table Cloudflare D1 relational persistence, pure-fetch PayPal Orders v2 capture, and scheduled 07:00 UTC daily email digests.',
    impact:
      'Demonstrates commercial SaaS product architecture, server-authoritative global checkout engineering, and real-time AI search visibility tooling.',
  },
  {
    id: 'wan2gp-studio',
    name: 'Wan2GP Studio',
    repoName: 'wan2gp-studio',
    tagline: 'Two-track AI video batch pipeline & code-driven motion graphics studio on Workers AI & FFmpeg',
    summary:
      'Combines a zero-credit faceless YouTube Shorts batch pipeline (Cloudflare Workers AI Llama 3.3 70B + optional BYOK Claude/OpenAI/Gemini + local GPU Wan2GP scripts + YouTube Data API v3 auto-scheduler) with a 6-theme code-driven motion graphics engine supporting live 60fps Canvas export and local Python/Pillow/FFmpeg/edge-tts Hebrew & English MP4 rendering.',
    category: 'AI & Agents',
    year: '2026',
    featured: true,
    isNew: true,
    repoUrl: 'https://github.com/avivashke/wan2gp-studio',
    liveUrl: 'https://wan2gp-studio.avivashke95.workers.dev/',
    extras: [{ label: 'GitHub', url: 'https://github.com/avivashke/wan2gp-studio' }],
    accentFrom: '#f97316',
    accentTo: '#ec4899',
    stack: ['JavaScript', 'Cloudflare Workers AI', 'Llama 3.3 70B', 'Node.js', 'Python', 'FFmpeg', 'edge-tts', 'YouTube API v3'],
    highlights: [
      'Serverless edge LLM script & cinematic prompt generator using Cloudflare Workers AI Llama 3.3 70B out of the box plus ephemeral BYOK for Claude, OpenAI & Gemini',
      'Direct in-app YouTube Data API v3 OAuth 2.0 connect & spaced auto-publishing, plus daily WhatsApp summary & error alerts via CallMeBot',
      '6 curated motion-graphics themes with 60fps HTML5 Canvas preview and direct in-browser MediaRecorder + Web Audio synth export',
      'Local Python + Pillow + FFmpeg 30fps H.264 renderer with free edge-tts Hebrew/English neural voiceover and full RTL BiDi support',
    ],
    architecture:
      'Dual-runtime design: runs serverlessly on Cloudflare Workers (worker/index.js + Workers AI + static assets) for zero-setup browser workflows, or locally via Node.js (server.js) coordinating Python/FFmpeg MP4 renders and local Wan2GP GPU queues.',
    impact:
      'Showcases end-to-end AI media automation, multi-provider LLM orchestration, and creative engineering across JavaScript, Web Audio/Canvas, and Python/FFmpeg.',
  },
  {
    id: 'lamdaa',
    name: 'Lamdaa',
    repoName: 'lamdaa',
    tagline: 'Personalized English-language learning platform with AI-generated lessons and per-student progress tracking',
    summary:
      'Lamdaa is a language-learning app built around individualized English study: a teacher dashboard generates and manages each learner\'s curriculum and tracks their level and progress (A1 → B1 and beyond), while an AI pool (Z.AI/GLM, Groq, OpenRouter and Gemini via a Cloudflare proxy) handles AI chat and an adaptive booster, and students sync their learning progress so teachers can review it. Designed for small groups with mixed levels and interests, including native-Spanish and native-Hebrew speakers with matching UI languages.',
    category: 'SaaS & Operations',
    year: '2026',
    repoUrl: 'https://github.com/avivashke/lamdaa',
    liveUrl: 'https://lamdaa.org/#/home',
    extras: [{ label: 'GitHub', url: 'https://github.com/avivashke/lamdaa' }],
    accentFrom: '#8b5cf6',
    accentTo: '#ec4899',
    stack: ['JavaScript', 'Express', 'Cloudflare Workers/Pages Functions', 'Netlify Blobs', 'AI proxy (Z.AI / Groq / OpenRouter / Gemini)', 'WebCrypto password hashing', 'GitHub Actions + Wrangler'],
    highlights: [
      'Per-student profiles with CEFR levels, targets, interests and native/UI languages, so content can be adapted to each learner',
      'AI chat, an adaptive booster and AI-generated curricula routed through a multi-provider proxy (Z.AI, Groq, OpenRouter, Gemini) with keys kept server-side',
      'Teacher dashboard with authentication, AI-generated curricula and per-student progress tracking; learner sessions signed with server-side secrets',
      'Automatic WhatsApp reports to parents on a schedule, plus a Cloudflare Pages + Workers deployment via GitHub Actions',
    ],
    architecture:
      'Static public/ frontend served on Cloudflare Pages, an Express API backed by Netlify Blobs for storage, and a Cloudflare Worker proxy for AI calls with secrets kept server-side.',
    impact:
      'Shows applied engineering for real classroom use: multi-provider AI routing with secret isolation, per-user data models, and scheduled operational workflows.',
  },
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
    extras: [{ label: 'GitHub', url: 'https://github.com/avivashke/jobi-ai' }],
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
    liveUrl: 'https://alta-capital.avivashke95.workers.dev/#/agents',
    extras: [{ label: 'GitHub', url: 'https://github.com/avivashke/alta-capital' }],
    accentFrom: '#10b981',
    accentTo: '#06b6d4',
    stack: ['JavaScript', 'Cloudflare Workers', 'D1', 'Workers AI', 'Cron Triggers', 'WebLLM (WebGPU)', 'Lightweight Charts', 'Docker'],
    highlights: [
      '24/7 autonomous research cycles & redesigned architectural Command Floor via Cloudflare Cron Triggers synced to canonical Cloudflare D1',
      'Top 10 World’s Most Profitable Traders mirror portfolios combining SEC 13F legends, Consensus allocation, and live OKX Top 10 sleeves',
      'Multi-component execution cost model incorporating maker/taker fees, bid-ask spread, and volatility-adjusted impact cost',
      'Zero-limit AI fallback chain (LRU API pooling, Workers AI, WebGPU WebLLM) + semantic versioning & export to 6 trading platforms',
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
      'A two-sided marketplace connecting international digital nomads and relocating expats with verified local service providers in Medellín, Colombia-featuring first-party D1 auth, escrow bookings, provider onboarding, admin KPIs, and Playwright E2E coverage.',
    category: 'Marketplaces & Commerce',
    year: '2026',
    featured: true,
    repoUrl: 'https://github.com/avivashke/diginomadmedellin',
    liveUrl: 'https://colombase.pages.dev/he',
    extras: [{ label: 'GitHub', url: 'https://github.com/avivashke/diginomadmedellin' }],
    accentFrom: '#a855f7',
    accentTo: '#ec4899',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Cloudflare Pages', 'Cloudflare D1', 'Tailwind CSS', 'Playwright', 'Vitest'],
    highlights: [
      'Trilingual EN / ES / HE experience with native Hebrew RTL layout, 10 service categories, and 6-filter directory search',
      'First-party workerd-compatible auth: PBKDF2-SHA256 (100k iterations), HMAC-SHA256 HttpOnly cookies, magic links & GDPR export',
      '20 real Medellín service providers with booking, quote, direct WhatsApp flow & PayPal Orders v2 checkout on a 17-table D1 schema',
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
    liveUrl: 'https://guitar-pro.avivashke95.workers.dev/',
    extras: [{ label: 'GitHub', url: 'https://github.com/avivashke/guitar-pro' }],
    accentFrom: '#f43f5e',
    accentTo: '#fb923c',
    stack: ['TypeScript', 'React 19', 'Vite 8', 'Hono', 'Cloudflare Workers', 'D1', 'pdfjs-dist', 'Tesseract.js'],
    highlights: [
      'PDF geometry engine groups items by baseline, reconstructs two-column layouts, and strips repeating headers/footers',
      'Lazy client-side OCR pipeline deskews, upscales, contrast-stretches, and binarizes images before Tesseract recognition',
      'Syllable-snapping ChordSheet renderer with live capo/transpose shifting, pinned chord shapes above every occurrence, and jazz notation normalization',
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
    tagline: 'Global printable & print-on-demand commerce platform on Cloudflare Workers, D1, PayPal Orders v2 & AI Studio',
    summary:
      'A production-ready dual-fulfillment e-commerce PWA (instant A4/US Letter edge PDFs via pdf-lib + global printed editions) built on Hono, Cloudflare Workers, 8-table D1 SQLite, PayPal Checkout Orders v2 (Visa/Mastercard guest checkout + PayPal), a 3-tier AI Content Studio, Admin Command Center, and daily Resend Cron digests.',
    category: 'Marketplaces & Commerce',
    year: '2026',
    repoUrl: 'https://github.com/avivashke/Dropshipping',
    liveUrl: 'https://quietfold.org/',
    extras: [{ label: 'GitHub', url: 'https://github.com/avivashke/Dropshipping' }],
    accentFrom: '#eab308',
    accentTo: '#22c55e',
    stack: ['TypeScript', 'Hono', 'Cloudflare Workers', 'Cloudflare D1', 'PayPal Orders v2', 'pdf-lib', 'Gemini 2.5 Flash', 'PWA'],
    highlights: [
      'Zero-SDK PayPal Checkout Orders v2 REST integration supporting guest credit/debit card checkout & PayPal across USD/EUR/GBP with server-side capture in D1',
      'Dual fulfillment: dynamic edge pdf-lib A4/US Letter planner generation with HMAC-SHA256 signed links + printed edition shipping estimator, bundles & promo codes',
      'Automated Pinterest API v5 publishing engine (3 pins/day Cron, D1 queue, OAuth & Admin panel) plus 3-tier AI Merchandising & Ad Studio',
      'First-party D1 analytics (8 tables), local on-page floating chat widget backed by D1 & Resend, daily 07:00 UTC digests & installable PWA',
    ],
    architecture:
      'Hono edge API + static PWA storefront deployed on Cloudflare Workers Static Assets with 8-table Cloudflare D1 migrations, pure-fetch PayPal Orders v2 client, edge pdf-lib generation, and daily Cron digest triggers.',
    impact:
      'Showcases end-to-end global commerce engineering, edge PDF synthesis, CRO/merchandising automation, and zero-dependency Cloudflare Workers architecture.',
  },
  {
    id: 'esmeh',
    name: 'Esmeh',
    repoName: 'Esmeh-showcase',
    tagline: 'Home pet monitor: local YOLOv8 sofa-guard brain plus encrypted WebRTC tablet camera and two-way talk-back',
    summary:
      'Home pet monitoring system for one dog. A React/Vite PWA turns a spare Android tablet into a live WebRTC camera, microphone and speaker for phones, with low-latency two-way talk-back, adaptive barking and distress alerts, QR pairing and AES-256-GCM encrypted signaling through Cloudflare Durable Objects. A local Python/FastAPI brain on the home PC adds YOLOv8 dog detection with a calibrated visual profile, streams tablet and room cameras, and plays voice deterrent clips when the dog enters the sofa zone. Zero Trust access uses per-device scrypt passwords, HMAC-signed session cookies, one-time invites and a loopback-only server behind a Cloudflare Named Tunnel and Access. The public repo is a sanitized demo showcase with synthetic data and no path to the live home system.',
    category: 'Real-Time & Audio',
    year: '2026',
    repoUrl: 'https://github.com/avivashke/Esmeh-showcase',
    accentFrom: '#14b8a6',
    accentTo: '#3b82f6',
    stack: ['TypeScript', 'React 18', 'Vite PWA', 'Cloudflare Workers', 'Durable Objects', 'WebRTC', 'Web Audio API', 'AES-256-GCM', 'ntfy.sh', 'Python', 'FastAPI', 'Ultralytics YOLOv8', 'OpenCV', 'SQLite', 'Cloudflare Named Tunnel', 'Cloudflare Access (Zero Trust)'],
    highlights: [
      'WebRTC tablet-to-phone live camera and audio with two-way push-to-talk, software gain boost, and optional Cloudflare Realtime TURN or Metered TURN relay for cellular networks',
      'Adaptive spectral distress detection for barking, whining and unusual noise spikes, snapshot capture and ntfy.sh push alerts; QR pairing with PBKDF2-SHA256 + AES-256-GCM encrypted signaling through Cloudflare Durable Objects',
      'Local YOLOv8s detector with yolov8n fallback, calibrated visual profile of one dog, zoomed sofa-zone scan, and a flicker-tolerant entry state machine with off / once / sequence / loop playback',
      'Installable trilingual PWA (Hebrew / Spanish / English) for PC dashboard, tablet camera + speaker mode and phone viewers; one switch changes language without reload',
      'Zero Trust access: per-device scrypt passwords, HMAC-signed session cookies, one-time device invite links and QR, login audit log, rate limiting, loopback-only server behind Cloudflare Named Tunnel + Access (One-time PIN); public showcase runs demo mode with synthetic data',
    ],
    architecture:
      'React/Vite PWA for PC dashboard, tablet camera/speaker and phone viewers; Cloudflare Workers + Durable Objects for encrypted WebRTC signaling, TURN relay and snapshot alerts; local Python/FastAPI brain with OpenCV + Ultralytics YOLOv8, WebSocket state and audio, and SQLite device auth behind a Cloudflare Named Tunnel protected by Access.',
    impact:
      'Shows real-time browser media, applied computer vision tuned to one dog, local-first AI on home hardware, and production-minded Zero Trust access.',
  },
  {
    id: 'vs-shifts',
    name: 'VS Shifts',
    repoName: 'VS_Shifts',
    tagline: 'Bilingual workforce scheduling, labor compliance engine, auto-scheduler & Recharts payroll analytics',
    summary:
      'Production-ready bilingual (EN/HE + RTL) workforce operations platform originally built for 24/7 technical support & NOC scheduling-featuring Team Matrix & Coverage Grid views, real-time overlap/min-rest/overtime/PTO compliance checks, one-click Auto-Scheduler, Shift Swaps & PTO approvals, live Recharts analytics, and formula-safe 3-sheet Excel payroll exports.',
    category: 'SaaS & Operations',
    year: '2026',
    repoUrl: 'https://github.com/avivashke/VS_Shifts',
    liveUrl: 'https://vs-shifts.avivashke95.workers.dev',
    accentFrom: '#6366f1',
    accentTo: '#0ea5e9',
    stack: ['React 18', 'Vite 6', 'Tailwind CSS', 'Recharts', 'SheetJS', 'Vitest', 'Cloudflare Workers', 'IS 5568 A11y'],
    highlights: [
      'Real-time labor compliance engine blocks double-booked/PTO shifts and alerts on overnight min-rest violations, overtime caps & consecutive day streaks',
      'One-click Smart Auto-Scheduler & Copy Previous Week fill uncovered Morning/Evening/Night/On-Call SLA gaps using fair-load balancing',
      'Live Recharts analytics & 1.25x/1.5x overtime payroll ledger with hardened 3-sheet Excel (.xlsx) export & CSV/Excel formula-injection protection',
      'Shift Swap & PTO approval workflow that updates the live schedule automatically, backed by Vitest unit tests and IS 5568 / Amendment 13 compliance',
    ],
    architecture:
      'Code-split React 18 + Vite 6 SPA deployed on Cloudflare Workers Static Assets with a unit-tested scheduling/payroll engine, strict CSP headers, local-first JSON backup/restore, and full EN/HE RTL support.',
    impact:
      'Originated from real 24/7 support-operations scheduling needs at VoiceSpin-upgraded into a live, unit-tested workforce intelligence platform.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Product Operations & Growth Lead · Assistant to the CEO',
    company: 'ClaimAI',
    period: '2026 – Present',
    note: 'Tel Aviv, Israel · Started as an outsourced engagement via Pisga Cyber (6 months); now a salaried employee',
    linkedProjectId: 'claimai-control-center',
    summary:
      'Assistant to the CEO and owner of product specification (PRDs), the engineering development agenda, B2B commercial growth, end-to-end customer relationships, the internal client and product management systems, and one direct team member.',
    bullets: [
      {
        label: 'Product Specification & Development Agenda Ownership',
        detail:
          'Authored the ClaimAI CRM product specification through PRD V7: an RBAC permission matrix, an omni-channel hub (WhatsApp, Email, VoIP), dynamic admin BI dashboards, and tiered pay-per-retrieval storage and retention models. Own the engineering priority queue and sprint backlog.',
      },
      {
        label: 'Automated Intake Without OAuth Dependencies',
        detail:
          'Architected and shipped inbound email parsing on Mailgun and SendGrid JSON webhooks, removing the Google and Microsoft OAuth dependency that blocked intake and launch - at zero added licensing cost.',
      },
      {
        label: 'OCR/Vision + LLM Claims Pipeline',
        detail:
          'Engineered a document and language pipeline: OCR/Vision classifies appraiser reports and other claim documents, and LLMs classify intent, advance the claim status state machine, and match records by license plate, claim ID or phone. Manual claims handling time fell 70%–80%.',
      },
      {
        label: 'Data-Driven Product Culture: OKRs & KPIs',
        detail:
          'Defined the North Star metric, quarterly OKRs, and granular product KPIs - Touchless Claims Rate, Workflow Completion Rate, LLM Summary Edit Rate - and drove Time-to-Resolution from 30 minutes to 2 minutes.',
      },
      {
        label: 'End-to-End B2B Lifecycle & GTM',
        detail:
          'Own the full journey for insurance agencies, repair shops and enterprise decision-makers: technical product demos, solution scoping, pricing and terms, billing and collections, onboarding, and executive escalation - as the direct bridge between clients, R&D and the CEO.',
      },
      {
        label: 'Internal Client & Product Management Systems',
        detail:
          'Built from zero the internal systems the company now runs on - a client management system (CRM) and a product management system - shipped as ClaimAI Control Center and published in the portfolio: role-based portals, sales pipeline, and a delivery control layer linking accounts to tickets, SLAs and release milestones.',
      },
      {
        label: 'Team Leadership, Training & Quality Control',
        detail:
          'Manage a new team member end to end: trained her to deliver customer onboarding sessions on the ClaimAI platform, operate the internal CRM I built, and run day-to-day customer success work; delegated design tasks and ran quality control on every deliverable.',
      },
    ],
  },
  {
    role: 'Programming & Systems Instructor · Business Development',
    company: 'Pisga Cyber',
    period: '2023 – Present',
    note: 'Israel',
    summary:
      'Taught a full school year of the government programming curriculum in schools in central Israel, then moved into business development: acquired two organizational clients and led delivery on both.',
    bullets: [
      {
        label: 'Technical Instruction - One Full School Year',
        detail:
          'Delivered a full school year of the government programming curriculum in schools in central Israel, covering software development, system administration, and web applications, with custom interactive training materials for each class.',
      },
      {
        label: 'B2B Client Acquisition - Two Clients Closed',
        detail:
          'Prospected, pitched and closed two organizational clients: Future Project and ClaimAI. Both engagements started from my own outbound and discovery work.',
      },
      {
        label: 'Future Project - University Preparation Center',
        detail:
          'Led end-to-end delivery of Future Project, a university-preparation center for refugee high-school graduates in south Tel Aviv: scope, curriculum, staffing and operations.',
      },
      {
        label: 'ClaimAI - From Outsourced Engagement to Salaried Role',
        detail:
          'Placed at ClaimAI as an embedded Product Operations & Growth Lead. The engagement began as outsourcing through Pisga Cyber for six months and became a direct salaried role as Assistant to the CEO.',
      },
    ],
  },
  {
    role: 'Technical Support Engineer',
    company: 'VoiceSpin',
    period: '2023 – 2024',
    note: 'Tel Aviv, Israel · Concurrent with Pisga Cyber',
    linkedProjectId: 'vs-shifts',
    summary:
      'Tier-2/3 enterprise SQL & Linux/VoIP diagnostics, Kibana/Grafana monitoring, conversational AI bots, custom BI reporting, and B2B client onboarding.',
    bullets: [
      {
        label: 'Enterprise SQL & Incident Investigation',
        detail:
          'Diagnosed complex Tier-2/3 technical and application incidents using SQL queries, deep log analysis, Kibana, and Grafana dashboards.',
      },
      {
        label: 'Linux, Networking & Asterisk VoIP PBX',
        detail:
          'Troubleshot Linux production environments, network/communications bottlenecks, and maintained Asterisk-based VoIP PBX infrastructure.',
      },
      {
        label: 'AI Bots, BI Reporting & Bash Automation',
        detail:
          'Designed conversational AI bots, automated operational Bash scripts, built custom SQL/JasperReports customer dashboards, and created the VS Shifts scheduling app.',
      },
      {
        label: 'B2B Technical Demos & Onboarding',
        detail:
          'Delivered live architecture demos, technical orientation workshops, and onboarding for enterprise accounts.',
      },
    ],
  },
  {
    role: 'Web Development & Digital Operations',
    company: 'Four Beat Association',
    period: '2022 – 2023',
    note: 'Israel',
    summary:
      'Directed web development architecture, system infrastructure, application performance, and digital workflows for a social-impact enterprise.',
    bullets: [
      {
        label: 'Web Architecture & Digital Presence',
        detail:
          'Led end-to-end web development, site performance optimization, and operational infrastructure for the organization’s digital footprint.',
      },
      {
        label: 'Digital Operations & Workflow Management',
        detail:
          'Streamlined internal digital workflows and stakeholder operations to support organizational growth.',
      },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    track: 'Product, Executive Ops & B2B Growth',
    accent: 'amber',
    categories: [
      {
        title: 'Product Specification & R&D Agenda',
        items: ['PRD Authoring', 'Feature Characterization', 'Development Priority Queue', 'Sprint Backlog Ownership', 'UX & Usage Analytics', 'Roadmap Planning', 'Release Verification'],
      },
      {
        title: 'Executive Partnering, Sales & Acquisition',
        items: ['CEO Operational Partnering', 'B2B Pre-Sales & Demos', 'Commercial Negotiation', 'Deal Closing', 'Independent Client Acquisition', 'Strategic Partnerships', 'Billing & Collections'],
      },
      {
        title: 'Customer Lifecycle & RevOps',
        items: ['End-to-End Account Ownership', 'Enterprise IT & Cyber Alignment', 'Team Leadership & New-Hire Training', 'Design Delegation & QA', 'Custom CRM & Product Management Systems', 'Monday.com / Respond.io', 'Kibana / Grafana / JasperReports'],
      },
    ],
  },
  {
    track: 'Technical Fluency, Diagnostics & AI-Assisted Delivery',
    accent: 'sky',
    categories: [
      {
        title: 'Code Comprehension & Systems Foundation',
        items: ['Reading & Auditing Production Code', 'TypeScript / JavaScript', 'React & Next.js', 'REST APIs & Webhooks', 'SQL Queries & Schema Analysis', 'Linux & Bash Scripting', 'Asterisk VoIP'],
      },
      {
        title: 'Log, Database & Incident Troubleshooting',
        items: ['Production Log Inspection', 'SQL Root-Cause Analysis', 'Kibana & Grafana', 'MySQL / SQLite / D1', 'IndexedDB (Dexie)', 'JasperReports', 'Tier-2/3 Technical Escalation'],
      },
      {
        title: 'AI-Assisted End-to-End App Delivery',
        items: ['Spec-to-Production AI Workflows', 'Ongoing Iteration & Maintenance', 'Cloudflare Workers & Pages', 'Cloudflare D1 / R2 / KV / AI', 'Conversational AI Bots', 'Docker', 'Playwright & Vitest Verification'],
      },
    ],
  },
];
