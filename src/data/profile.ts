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
  repoUrl?: string;
  liveUrl?: string;
  sheetUrl?: string;
  productSheetUrl?: string;
  standards?: string[];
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
  headline: 'Technical Product & Operations Lead · B2B Growth, R&D Agenda & AI-Native Delivery',
  shortTitle: 'Product Ops · B2B Growth · Technical Diagnostics',
  location: 'Tel Aviv, Israel · Open to Global Remote',
  availability: 'Open to Product Ops, Product Management, Solutions Engineering & Technical Delivery Roles',
  email: 'avivashke95@gmail.com',
  phone: '+972-58-673-5953',
  phoneHref: 'tel:+972586735953',
  github: 'https://github.com/avivashke',
  githubHandle: '@avivashke',
  cvPdfPath: '/Aviv_Ashkenazi_CV.pdf',
  portfolioPdfPath: '/Aviv_Ashkenazi_Portfolio.pdf',
  summary:
    'Business-driven Technical Product & Operations Lead bridging executive strategy, B2B sales & client acquisition, product specification (PRDs), and deep technical fluency. Grounded in a real coding and systems background, I fluently read and navigate production codebases, troubleshoot complex issues directly through system logs and SQL databases, and leverage modern AI-assisted workflows to architect, launch, and continuously maintain end-to-end cloud applications.',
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
      'Own the development priority queue and sprint backlog—balancing business urgency with R&D delivery velocity',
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
    title: 'Technical Fluency, Diagnostics & AI-Assisted Delivery',
    subtitle: 'Reading code, debugging logs & DBs, and shipping end-to-end apps',
    accent: 'indigo',
    points: [
      'Grounded coding & systems background—fluently read, review, and reason about production codebases and APIs',
      'Investigate real production incidents directly via application/server logs (Kibana, Grafana) and SQL database queries',
      'Leverage modern AI-assisted engineering workflows to architect, deploy, and continuously maintain full end-to-end applications',
    ],
  },
];

export const PROJECTS: Project[] = [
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
    standards: ['IS 5568 / WCAG 2.1 AA', 'CSP & HSTS', 'Privacy Amendment 13', 'security.txt', 'Vitest CI'],
    accentFrom: '#0ea5e9',
    accentTo: '#6366f1',
    stack: ['TypeScript', 'Hono', 'Cloudflare Workers', 'Cloudflare D1', 'PayPal Orders v2', 'Gemini 2.5 Flash', 'Resend', 'Cron Triggers'],
    highlights: [
      'Live HTML, JSON-LD, OpenGraph & robots.txt crawler audit computing a 4-pillar 0–100 GEO Readiness Score',
      'Resilient AI article preview pipeline (Gemini 2.5 Flash -> Free Web LLM -> Deterministic Template fallback)',
      'Zero-SDK PayPal Checkout Orders v2 integration (Visa/Mastercard guest checkout + PayPal) with server-authoritative capture and multi-currency USD/EUR/GBP support',
      'Full SEO/GEO architecture (llms.txt, multi-entity JSON-LD graph, 3 GEO pillar pages, Search Console), IS 5568 / WCAG 2.1 AA toolbar, HSTS/CSP security headers & Vitest suite',
    ],
    architecture:
      'Hono edge API with global security middleware + responsive static PWA assets on Cloudflare Workers (cite-signal.com), 6-table Cloudflare D1 relational persistence, pure-fetch PayPal Orders v2 capture, and scheduled 07:00 UTC daily email digests.',
    impact:
      'Demonstrates commercial SaaS product architecture, server-authoritative global checkout engineering, security hardening, and real-time AI search visibility tooling.',
  },
  {
    id: 'lamdaa',
    name: 'Lamdaa',
    repoName: 'gefen-ai-app (Private)',
    tagline: 'Multi-language AI tutor (EN/HE/AR/RU), spaced-repetition curriculum & parent WhatsApp reports PWA',
    summary:
      'An adaptive multi-language AI tutoring platform live at lamdaa.org supporting English, Hebrew, Spoken Arabic, and Russian (with Cyrillic audio and neural TTS)—featuring a diagnostic placement quiz, spaced-repetition curriculum, a free multi-provider AI pool, automated 18:00 daily parent WhatsApp progress reports, and an installable PWA.',
    category: 'AI & Agents',
    year: '2026',
    featured: true,
    isNew: true,
    liveUrl: 'https://lamdaa.org',
    standards: ['HTTPS Edge', 'PWA', 'X-Content-Type-Options', 'Referrer-Policy'],
    accentFrom: '#10b981',
    accentTo: '#0ea5e9',
    stack: ['TypeScript', 'React', 'Cloudflare Pages', 'Cloudflare Workers', 'Multi-Provider AI', 'TTS & Cyrillic Audio', 'WhatsApp Reports', 'PWA'],
    highlights: [
      'Adaptive multi-language AI tutoring across English, Hebrew, Spoken Arabic, and Russian with Cyrillic phonetics & speech synthesis',
      'Interactive placement assessment routing learners into a spaced-repetition curriculum with gamified daily streaks',
      'Floating student support WhatsApp widget plus automated daily 18:00 parent progress digest delivery via WhatsApp',
      'Resilient multi-provider free AI routing layer packaged as an installable mobile-first PWA on lamdaa.org',
    ],
    architecture:
      'Installable React PWA deployed behind Cloudflare edge DNS (lamdaa.org) paired with a multi-provider AI orchestration backend and scheduled daily parent WhatsApp reporting.',
    impact:
      'Brings personalized 4-language AI tutoring and automated family accountability into an accessible, zero-friction mobile web app.',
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
    liveUrl: 'https://wan2gp-studio.avivashke95.workers.dev',
    standards: ['IS 5568 / WCAG 2.1 AA', 'Strict CSP & HSTS', 'Privacy Amendment 13', 'security.txt', 'Node Test CI'],
    accentFrom: '#f97316',
    accentTo: '#ec4899',
    stack: ['JavaScript', 'Cloudflare Workers AI', 'Llama 3.3 70B', 'Node.js', 'Python', 'FFmpeg', 'edge-tts', 'YouTube API v3'],
    highlights: [
      'Serverless edge LLM script & cinematic prompt generator using Cloudflare Workers AI Llama 3.3 70B out of the box plus ephemeral BYOK for Claude, OpenAI & Gemini',
      'Direct in-app YouTube Data API v3 OAuth 2.0 connect & spaced auto-publishing, plus daily WhatsApp summary & error alerts',
      '6 curated motion-graphics themes with 60fps HTML5 Canvas preview and direct in-browser MediaRecorder + Web Audio synth export',
      'Strict script-src self CSP, RTL IS 5568 accessibility toolbar, single-H1 semantic landmark hygiene & automated Node.js test suite',
    ],
    architecture:
      'Dual-runtime design: runs serverlessly on Cloudflare Workers (worker/index.js + Workers AI + static assets with strict CSP) for browser workflows, or locally via Node.js (server.js) coordinating Python/FFmpeg MP4 renders and local Wan2GP GPU queues.',
    impact:
      'Showcases end-to-end AI media automation, multi-provider LLM orchestration, and creative engineering across JavaScript, Web Audio/Canvas, and Python/FFmpeg.',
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
    standards: ['IS 5568 / WCAG 2.1 AA', 'PII Redaction & AES-GCM', 'Privacy Amendment 13', 'security.txt', 'CI Eval Suite'],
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
    repoName: 'claimai-control-center-demo',
    tagline: 'Unified B2B CRM, product delivery control center, AI studio & Google Workspace Apps Script demo',
    summary:
      'Built for ClaimAI to unify B2B sales pipelines, 360° customer lifecycle tracking, a canonical System Status Registry with Irrelevant archive, Product Topic Catalog & Kanban boards, Google Calendar Eyal/Aviv classification, Weekly Product+No-Cases reporting, and synchronized Public Demo Google Sheets with complete Apps Script automation on 100% synthetic sample data.',
    category: 'SaaS & Operations',
    year: '2026',
    featured: true,
    repoUrl: 'https://github.com/avivashke/claimai-control-center-demo',
    liveUrl: 'https://claimai-demo.avivashke95.workers.dev',
    sheetUrl: 'https://docs.google.com/spreadsheets/d/1jrDxpp_TwxEx4VMlJVOLBabBkp6gLxIvKNJzavgW_i4/edit?usp=sharing',
    productSheetUrl: 'https://docs.google.com/spreadsheets/d/1nQZqduIYNY9CVsEvK1_JPztl445plljGeJi3S1A3JoQ/edit?usp=sharing',
    standards: ['IS 5568 / WCAG 2.1 AA', 'Strict CSP & HSTS', 'Privacy Amendment 13', 'Vitest CI'],
    accentFrom: '#f59e0b',
    accentTo: '#f97316',
    stack: ['TypeScript', 'React 19', 'Vite', 'Tailwind CSS', 'Dexie (IndexedDB)', 'Cloudflare Workers & KV', 'Google Apps Script', 'SheetJS'],
    highlights: [
      'System Status Registry auto-builds status tables & dedicated Irrelevant archive with pinned primary-name columns, bordered inline-edit cells & CRM status filter bar',
      'Sanitized 12-tab CRM & 9-tab Product Control Public Demo Google Sheets with downloadable/copyable Apps Script suite (Code.gs, webhook.gs, ProductControl.gs, appsscript.json)',
      'Product Hub featuring Hebrew delivery states, 3D Topic Catalog cards, non-truncating module badges & Weekly Report generator covering Product + No-Cases rows',
      'Keyboard-accessible CRM & table rows (Cmd/Ctrl+K, ArrowDown/Up, Enter), non-destructive merge defaults, Eyal/Aviv calendar classification & Vitest CI coverage',
    ],
    architecture:
      'React 19 + TypeScript SPA hosted on Cloudflare Workers Static Assets with Dexie IndexedDB local-first storage, Worker/KV sync, and companion sanitized Google Sheets + container-bound Apps Script suite.',
    impact:
      'Directly mirrors the live executive workflow uniting sales CRM, engineering backlog transparency, and Google Workspace spreadsheet automation.',
  },
  {
    id: 'alta-capital',
    name: 'Alta Capital',
    repoName: 'alta-capital',
    tagline: 'Autonomous 24/7 GPU + Cloudflare Workers quantitative trading research & walk-forward backtesting desk',
    summary:
      'Five autonomous timeframe research desks discover strategies, run realistic fee/slippage/impact backtests, harden parameters with 4-window walk-forward validation and Monte Carlo bootstrapping, run 24/7 autonomous loops on dedicated Intel Arc GPU infrastructure alongside a streamlined institutional console, and export bot code for Freqtrade, Jesse, OctoBot, and TradingView Pine Script.',
    category: 'AI & Agents',
    year: '2026',
    featured: true,
    repoUrl: 'https://github.com/avivashke/alta-capital',
    liveUrl: 'https://alta-capital.pages.dev',
    standards: ['IS 5568 / WCAG 2.1 AA', 'Strict CSP & HSTS', 'Privacy Amendment 13', 'Automated Tests'],
    accentFrom: '#10b981',
    accentTo: '#06b6d4',
    stack: ['JavaScript', 'Cloudflare Workers', 'D1', 'Workers AI', 'Cron Triggers', 'Intel Arc GPU', 'Lightweight Charts', 'Docker'],
    highlights: [
      '24/7 autonomous research loops on Intel Arc GPU hardware synced to Cloudflare Cron Triggers and canonical Cloudflare D1 state',
      'Streamlined static institutional Command Floor removing demo chrome for live strategy health, execution telemetry & walk-forward audits',
      'Multi-component execution cost model incorporating maker/taker fees, bid-ask spread, and volatility-adjusted impact cost',
      'Zero-limit AI fallback chain (LRU API pooling, Workers AI, WebGPU) + IS 5568 accessibility, strict CSP & automated tests',
    ],
    architecture:
      'Modular ES institutional console + TradingView Lightweight Charts served via Cloudflare Pages/Workers, backed by D1 SQL persistence, Workers AI, autonomous Intel Arc GPU runner, and Docker/Capacitor targets.',
    impact:
      'Showcases quantitative engineering, distributed 24/7 GPU + edge orchestration, and institutional-grade risk/backtest validation.',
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
    standards: ['IS 5568 / WCAG 2.1 AA', 'PBKDF2 / HttpOnly Auth', 'GDPR Export', 'security.txt', 'Playwright & Vitest CI'],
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
    liveUrl: 'https://guitar-pro.avivashke95.workers.dev',
    standards: ['IS 5568 / WCAG 2.1 AA', 'Strict CSP & HSTS', 'HttpOnly Isolation', 'security.txt', 'Bun Test CI'],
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
    liveUrl: 'https://quietfold.avivashke95.workers.dev',
    standards: ['IS 5568 / WCAG 2.1 AA', 'CSP & HSTS', 'Privacy Amendment 13', 'security.txt', 'Vitest CI'],
    accentFrom: '#eab308',
    accentTo: '#22c55e',
    stack: ['TypeScript', 'Hono', 'Cloudflare Workers', 'Cloudflare D1', 'PayPal Orders v2', 'pdf-lib', 'Gemini 2.5 Flash', 'PWA'],
    highlights: [
      'Zero-SDK PayPal Checkout Orders v2 REST integration supporting guest credit/debit card checkout & PayPal across USD/EUR/GBP with server-side capture in D1',
      'Dual fulfillment: dynamic edge pdf-lib A4/US Letter planner generation with HMAC-SHA256 signed links + printed edition shipping estimator, bundles & promo codes',
      'Automated Pinterest API v5 publishing engine (3 pins/day Cron, D1 queue, OAuth & Admin panel) plus 3-tier AI Merchandising & Ad Studio',
      'IS 5568 / WCAG 2.1 AA accessibility toolbar, Privacy Amendment 13 notice, HTTP security middleware, security.txt & Vitest CI tests',
    ],
    architecture:
      'Hono edge API with security headers + static PWA storefront deployed on Cloudflare Workers Static Assets with 8-table Cloudflare D1 migrations, pure-fetch PayPal Orders v2 client, edge pdf-lib generation, and daily Cron digest triggers.',
    impact:
      'Showcases end-to-end global commerce engineering, edge PDF synthesis, CRO/merchandising automation, and zero-dependency Cloudflare Workers architecture.',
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
    standards: ['IS 5568 / WCAG 2.1 AA', 'AES-256-GCM QR Pairing', 'security.txt', 'Vitest CI'],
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
    tagline: 'Bilingual workforce scheduling, labor compliance engine, auto-scheduler & Recharts payroll analytics',
    summary:
      'Production-ready bilingual (EN/HE + RTL) workforce operations platform originally built for 24/7 technical support & NOC scheduling—featuring Team Matrix & Coverage Grid views, real-time overlap/min-rest/overtime/PTO compliance checks, one-click Auto-Scheduler, Shift Swaps & PTO approvals, live Recharts analytics, and formula-safe 3-sheet Excel payroll exports.',
    category: 'SaaS & Operations',
    year: '2026',
    repoUrl: 'https://github.com/avivashke/VS_Shifts',
    liveUrl: 'https://vs-shifts.avivashke95.workers.dev',
    standards: ['IS 5568 / WCAG 2.1 AA', 'Strict CSP & HSTS', 'Privacy Amendment 13', 'CSV Formula Defense', 'Vitest CI'],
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
      'Originated from real 24/7 support-operations scheduling needs at VoiceSpin—upgraded into a live, unit-tested workforce intelligence platform.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Business & Product Operations Lead',
    company: 'ClaimAI',
    period: '2026 – Present',
    note: 'Tel Aviv, Israel · Outsourced strategic engagement via Pisga Cyber',
    linkedProjectId: 'claimai-control-center',
    summary:
      'Trusted operational partner to the CEO owning product specification (PRDs), the engineering development agenda, B2B commercial growth, end-to-end customer relationships, and internal CRM architecture.',
    bullets: [
      {
        label: 'Product Specification & Development Agenda Ownership',
        detail:
          'Own the engineering priority queue and sprint backlog; conduct proactive UX and usage-behavior analysis to translate client needs into structured PRDs, feature specifications, and release priorities with R&D.',
      },
      {
        label: 'Executive Partnering',
        detail:
          'Operate directly alongside the CEO as a trusted operational partner—aligning commercial goals, enterprise client commitments, and cross-functional engineering focus.',
      },
      {
        label: 'B2B Sales, Negotiation & Revenue Ownership',
        detail:
          'Lead B2B discovery meetings, technical pre-sales demos, commercial negotiations, pricing/terms alignment, growth email campaigns, and billing & collections to grow and protect revenue.',
      },
      {
        label: 'Customer Relationships & Log/DB Troubleshooting',
        detail:
          'Own the full client lifecycle—coordinating enterprise IT & cybersecurity integration reviews, hands-on onboarding, diagnosing issues directly via production logs and SQL databases, proactive feature rollouts, and training/managing the retention team.',
      },
      {
        label: 'Internal CRM & AI-Assisted App Delivery',
        detail:
          'Architected, shipped, and continuously maintain ClaimAI’s smart internal CRM & delivery control center (ClaimAI Control Center) alongside HubSpot/RevOps workflows unifying sales, onboarding, and R&D delivery.',
      },
    ],
  },
  {
    role: 'Programming & Systems Instructor · Business Development',
    company: 'Pisga Cyber',
    period: '2023 – Present',
    note: 'Israel',
    summary:
      'Independently driving B2B client acquisition and community projects alongside delivering hands-on programming, web development, and systems instruction.',
    bullets: [
      {
        label: 'Independent Client Acquisition & Business Development',
        detail:
          'Prospected, pitched, and acquired new organizational clients and partnerships—leading end-to-end project delivery including Future Project, a university-preparation center for refugee high-school graduates in South Tel Aviv.',
      },
      {
        label: 'Technical Curriculum & Systems Instruction',
        detail:
          'Instructed a government programming curriculum in schools covering software development, system administration, and web applications.',
      },
      {
        label: 'Interactive Training & Enablement',
        detail:
          'Created custom interactive training materials that translate complex architectural concepts and system workflows into hands-on exercises.',
      },
      {
        label: 'Embedded Operations Leadership',
        detail:
          'Represent Pisga Cyber as an embedded Business & Product Operations Lead for ClaimAI.',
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
        items: ['End-to-End Account Ownership', 'Enterprise IT & Cyber Alignment', 'Retention Team Leadership', 'HubSpot & Custom CRM', 'Monday.com / Respond.io', 'Kibana / Grafana / JasperReports'],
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
