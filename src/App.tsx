import { useState, useMemo } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Github,
  Globe2,
  GraduationCap,
  Layers,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import {
  EARLIER_EXPERIENCE,
  EXPERIENCE,
  LEADERSHIP_PILLARS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type Project,
  type ProjectCategory,
} from './data/profile';
import { ProjectModal } from './components/ProjectModal';
import { AccessibilityWidget } from './components/AccessibilityWidget';
import { LegalComplianceModal, PrivacyStorageBanner, type LegalDocType } from './components/LegalCompliance';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'AI & Agents',
  'SaaS & Operations',
  'Marketplaces & Commerce',
  'Real-Time & Audio',
];

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [liveOnly, setLiveOnly] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [clearedNotice, setClearedNotice] = useState('');

  const clearLocalPreferences = () => {
    try {
      localStorage.removeItem('theme');
      localStorage.removeItem('portfolio_a11y_prefs_v1');
      localStorage.removeItem('portfolio_privacy_consent_v1');
    } catch { /* ignore */ }
    setClearedNotice('Local browser preferences cleared.');
    setTimeout(() => setClearedNotice(''), 3000);
    setLegalDoc(null);
  };

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const liveCount = useMemo(() => PROJECTS.filter((p) => Boolean(p.liveUrl)).length, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (liveOnly && !p.liveUrl) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((tech) => tech.toLowerCase().includes(q)) ||
        Boolean(p.standards?.some((std) => std.toLowerCase().includes(q)))
      );
    });
  }, [selectedCategory, searchQuery, liveOnly]);

  const openLinkedProject = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) setActiveProject(found);
  };

  return (
    <div id="top" className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-[#080B12] dark:text-slate-100">
      <a href="#main-content" className="skip-link">
        Skip to main content · דלג לתוכן הראשי
      </a>
      {/* Subtle ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="bg-grid-pattern absolute inset-0 opacity-60" />
        <div className="absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500/12 via-sky-500/12 to-indigo-500/12 blur-3xl dark:from-amber-500/10 dark:via-sky-500/10 dark:to-indigo-500/10" />
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#080B12]/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/40 bg-slate-900 font-mono text-sm font-bold text-white shadow-sm transition group-hover:border-amber-400 dark:bg-slate-900">
              {PROFILE.initials}
            </span>
            <div className="hidden sm:block">
              <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                {PROFILE.name}
              </div>
              <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                Product Ops · B2B SaaS · GTM
              </div>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex dark:text-slate-300">
            <a href="#pillars" className="transition hover:text-slate-950 dark:hover:text-white">
              Strengths
            </a>
            <a href="#projects" className="transition hover:text-slate-950 dark:hover:text-white">
              Projects
            </a>
            <a href="#experience" className="transition hover:text-slate-950 dark:hover:text-white">
              Experience
            </a>
            <a href="#skills" className="transition hover:text-slate-950 dark:hover:text-white">
              Skills
            </a>
            <a href="#contact" className="transition hover:text-slate-950 dark:hover:text-white">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-100 md:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={dark}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {dark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>
            <a
              href={PROFILE.cvPdfPath}
              download="Aviv_Ashkenazi_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 sm:text-sm dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-panel"
            aria-label="Mobile navigation"
            className="flex flex-wrap gap-3 border-t border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 md:hidden dark:border-slate-800 dark:bg-[#080B12] dark:text-slate-200"
          >
            <a href="#pillars" onClick={() => setMobileMenuOpen(false)}>Strengths</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a>
            <a href="#experience" onClick={() => setMobileMenuOpen(false)}>Experience</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)}>Skills</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </nav>
        )}
      </header>

      <main id="main-content" tabIndex={-1} className="relative mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
        {/* HERO SECTION */}
        <section className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {PROFILE.availability}
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] dark:text-white">
              {PROFILE.name}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-amber-600 via-orange-500 to-sky-600 bg-clip-text text-lg font-semibold text-transparent sm:text-xl dark:from-amber-400 dark:via-orange-300 dark:to-sky-400">
              {PROFILE.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {PROFILE.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-amber-500" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="h-3.5 w-3.5 text-sky-500" />
                Hebrew · English · Spanish · Arabic (B2)
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
              >
                <Code2 className="h-4 w-4" />
                Explore {PROJECTS.length} Projects
              </a>
              <a
                href={PROFILE.cvPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Download className="h-4 w-4" />
                CV (PDF)
              </a>
              <a
                href={PROFILE.portfolioPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-500/40 bg-sky-500/10 px-5 py-3 text-sm font-semibold text-sky-700 transition hover:bg-sky-500/20 dark:text-sky-300"
              >
                <Download className="h-4 w-4" />
                Portfolio (PDF)
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Github className="h-4 w-4" />
                {PROFILE.githubHandle}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    Copied Email!
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Portrait card */}
          <div className="mx-auto flex flex-col items-center lg:mx-0">
            <div className="relative">
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-amber-500 via-orange-400 to-sky-400 opacity-75 blur-sm" />
              <div className="relative h-44 w-44 overflow-hidden rounded-full border-4 border-white bg-slate-900 shadow-xl sm:h-52 sm:w-52 dark:border-[#0D121F]">
                <img
                  src="/avatar.jpg"
                  alt="Aviv Ashkenazi"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 font-mono text-xs text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
              <Terminal className="h-3.5 w-3.5 text-amber-500" />
              <span>Product Ops · GTM · Revenue Analytics</span>
            </div>
          </div>
        </section>

        {/* METRICS STRIP */}
        <section className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {PROFILE.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-xs backdrop-blur-sm dark:border-slate-800/90 dark:bg-[#0D121F]/90"
            >
              <div className="font-mono text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                {m.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {m.label}
              </div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{m.detail}</div>
            </div>
          ))}
        </section>

        {/* CORE LEADERSHIP & EXECUTION PILLARS */}
        <section id="pillars" className="mt-20 scroll-mt-24">
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Core Value Proposition
            </div>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Product Operations, Revenue Analytics &amp; GTM Execution
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Building the operating system a B2B SaaS company runs on—combining PRD V7 product specification,
              North Star &amp; OKR analytics, full-lifecycle B2B GTM ownership, and hands-on internal systems delivery.
            </p>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {LEADERSHIP_PILLARS.map((pillar) => {
              const dotClass =
                pillar.accent === 'amber'
                  ? 'bg-amber-500'
                  : pillar.accent === 'sky'
                    ? 'bg-sky-500'
                    : pillar.accent === 'emerald'
                      ? 'bg-emerald-500'
                      : 'bg-indigo-500';
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-xs dark:border-slate-800/90 dark:bg-[#0D121F]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`h-2.5 w-2.5 rounded-full ${dotClass}`} />
                    <h3 className="text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {pillar.subtitle}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {pillar.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* PORTFOLIO PROJECTS SECTION */}
        <section id="projects" className="mt-20 scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                End-to-End Shipped Apps (AI-Assisted Delivery)
              </div>
              <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                Production Applications &amp; Engineering Repositories
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                Architected, launched, and continuously updated end-to-end using my coding foundation and
                modern AI-assisted development workflows. Showcasing {PROJECTS.length} shipped apps with{' '}
                {liveCount} live right now on Cloudflare—including IS 5568 accessibility, security headers,
                and automated test suites.
              </p>
            </div>
          </div>

          {/* Filter Tabs & Search */}
          <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === cat).length;
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? 'bg-slate-900 text-white shadow-xs dark:bg-amber-500 dark:text-slate-950'
                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0D121F] dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {cat}{' '}
                    <span className={`ml-1 font-mono text-[11px] ${active ? 'opacity-80' : 'opacity-60'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:w-60 sm:flex-none">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by tech, standard, keyword..."
                  aria-label="Filter projects by technology, standard, or keyword"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 transition focus:border-amber-500 focus:outline-none dark:border-slate-800 dark:bg-[#0D121F] dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>
              <button
                type="button"
                aria-pressed={liveOnly}
                onClick={() => setLiveOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                  liveOnly
                    ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0D121F] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live Only ({liveCount})
              </button>
            </div>
          </div>

          {/* Project Grid */}
          {filteredProjects.length === 0 ? (
            <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center dark:border-slate-700 dark:bg-[#0D121F]/70">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                No projects match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setLiveOnly(false);
                }}
                className="mt-3 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950"
              >
                Reset Filters
              </button>
            </div>
          ) : (
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg dark:border-slate-800/90 dark:bg-[#0D121F] dark:hover:border-slate-700"
              >
                <div
                  className="h-1.5 w-full"
                  style={{
                    background: `linear-gradient(90deg, ${project.accentFrom}, ${project.accentTo})`,
                  }}
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800/90 dark:text-slate-300">
                        {project.category}
                      </span>
                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Live
                        </span>
                      )}
                      {project.isNew && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-sky-700 dark:text-sky-300">
                          New
                        </span>
                      )}
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-300">
                          <Sparkles className="h-3 w-3" />
                          Featured
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs text-slate-600 dark:text-slate-400">{project.year}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {project.tagline}
                  </p>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.summary}
                  </p>

                  {project.standards && project.standards.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      {project.standards.slice(0, 3).map((std) => (
                        <span
                          key={std}
                          className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-800 dark:text-emerald-300"
                        >
                          {std}
                        </span>
                      ))}
                      {project.standards.length > 3 && (
                        <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                          +{project.standards.length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 6 && (
                      <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        +{project.stack.length - 6}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 transition hover:text-amber-500 dark:text-amber-400 dark:hover:text-amber-300"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Architecture & Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Live Demo
                        </a>
                      )}
                      {project.sheetUrl && (
                        <a
                          href={project.sheetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-500/20 dark:text-emerald-300"
                        >
                          <FileSpreadsheet className="h-3 w-3" />
                          CRM Sheet
                        </a>
                      )}
                      {project.productSheetUrl && (
                        <a
                          href={project.productSheetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-sky-500/40 bg-sky-500/10 px-2.5 py-1.5 text-xs font-semibold text-sky-800 transition hover:bg-sky-500/20 dark:text-sky-300"
                        >
                          <FileSpreadsheet className="h-3 w-3" />
                          Product Sheet
                        </a>
                      )}
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <Github className="h-3 w-3" />
                          Code
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-400">
                          <Lock className="h-3 w-3" />
                          Private
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          )}
        </section>

        {/* PROFESSIONAL EXPERIENCE / INTERACTIVE CV */}
        <section id="experience" className="mt-24 scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                Interactive Resume
              </div>
              <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                Professional Experience
              </h2>
            </div>
            <a
              href={PROFILE.cvPdfPath}
              download="Aviv_Ashkenazi_CV.pdf"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0D121F] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              Download Full PDF Resume
            </a>
          </div>

          <div className="mt-8 space-y-6">
            {EXPERIENCE.map((item) => (
              <div
                key={`${item.company}-${item.role}`}
                className="relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7 dark:border-slate-800/90 dark:bg-[#0D121F]"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Briefcase className="h-4 w-4 text-amber-500" />
                      <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                        {item.role}
                      </h3>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-semibold text-sky-600 dark:text-sky-400">
                        {item.company}
                      </span>
                      {item.note && (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          · {item.note}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                      {item.period}
                    </span>
                    {item.linkedProjectId && (
                      <button
                        type="button"
                        onClick={() => openLinkedProject(item.linkedProjectId!)}
                        className="inline-flex items-center gap-1 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-xs font-semibold text-amber-700 transition hover:bg-amber-500/20 dark:text-amber-300"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        Inspect Built App
                      </button>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.summary}
                </p>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {item.bullets.map((b) => (
                    <li
                      key={b.label}
                      className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800/70 dark:bg-slate-900/50"
                    >
                      <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {b.label}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {b.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-xs dark:border-slate-800/90 dark:bg-[#0D121F]">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-600 dark:text-slate-400">
              Earlier Education, Mentoring &amp; Service (2014–2016)
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {EARLIER_EXPERIENCE.map((item) => (
                <div
                  key={`${item.organization}-${item.period}`}
                  className="rounded-xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800/80 dark:bg-slate-900/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.role}</h3>
                    <span className="shrink-0 rounded-md bg-slate-200/80 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {item.period}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-sky-600 dark:text-sky-400">
                    {item.organization} · {item.location}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DUAL-TRACK SKILLS MATRIX */}
        <section id="skills" className="mt-24 scroll-mt-24">
          <div className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            Dual-Track Capabilities
          </div>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
            Engineering Depth Meets Business Execution
          </h2>

          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.track}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800/90 dark:bg-[#0D121F]"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      group.accent === 'sky' ? 'bg-sky-500' : 'bg-amber-500'
                    }`}
                  />
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                    {group.track}
                  </h3>
                </div>

                <div className="mt-5 space-y-5">
                  {group.categories.map((cat) => (
                    <div key={cat.title}>
                      <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {cat.title}
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {cat.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION & LANGUAGES */}
        <section id="education" className="mt-24 scroll-mt-24 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800/90 dark:bg-[#0D121F]">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              <GraduationCap className="h-4 w-4" />
              Education & Training
            </div>
            <div className="mt-5 space-y-4">
              {PROFILE.education.map((ed) => (
                <div
                  key={ed.title}
                  className="rounded-xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800/80 dark:bg-slate-900/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{ed.title}</h3>
                    <span className="rounded-md bg-slate-200/80 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {ed.status}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-sky-600 dark:text-sky-400">
                    {ed.institution}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{ed.focus}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800/90 dark:bg-[#0D121F]">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              <Globe2 className="h-4 w-4" />
              Languages
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              Multilingual communication across Israeli, international, and LATAM stakeholders—also
              reflected in native RTL/LTR & trilingual software products.
            </p>
            <div className="mt-5 space-y-4">
              {PROFILE.languages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {lang.name}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {lang.level}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${lang.name} proficiency`}
                    aria-valuenow={lang.pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-sky-500"
                      style={{ width: `${lang.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section
          id="contact"
          className="mt-24 scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-8 text-white shadow-xl sm:p-10 dark:border-slate-800"
        >
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
              Let’s Connect
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              Looking for a Product Operations &amp; Growth Lead who builds the operating system a B2B SaaS runs on?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Reach out directly for Product Operations, Growth &amp; GTM Systems, Technical Product Management,
              Revenue Analytics, or Executive Operations roles.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              {copiedEmail ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              {copiedEmail ? 'Copied!' : 'Copy Email'}
            </button>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              <Phone className="h-4 w-4" />
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <div aria-live="polite" className="sr-only">
        {copiedEmail ? 'Email address copied to clipboard.' : clearedNotice}
      </div>

      <footer className="border-t border-slate-200/80 py-8 pb-20 text-center text-xs text-slate-600 dark:border-slate-800/80 dark:text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <span>© {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.</span>
          <nav aria-label="Legal and accessibility links" className="flex flex-wrap items-center justify-center gap-4">
            <button type="button" onClick={() => setA11yOpen(true)} className="underline hover:text-slate-950 dark:hover:text-white">
              Accessibility Menu
            </button>
            <button type="button" onClick={() => setLegalDoc('accessibility')} className="underline hover:text-slate-950 dark:hover:text-white">
              Accessibility Statement · הצהרת נגישות
            </button>
            <button type="button" onClick={() => setLegalDoc('privacy')} className="underline hover:text-slate-950 dark:hover:text-white">
              Privacy Policy · מדיניות פרטיות
            </button>
            <button type="button" onClick={() => setLegalDoc('terms')} className="underline hover:text-slate-950 dark:hover:text-white">
              Terms of Use · תנאי שימוש
            </button>
          </nav>
        </div>
      </footer>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <AccessibilityWidget
        externalOpen={a11yOpen}
        onExternalClose={() => setA11yOpen(false)}
        onOpenStatement={() => setLegalDoc('accessibility')}
      />
      <PrivacyStorageBanner onOpenPrivacy={() => setLegalDoc('privacy')} />
      <LegalComplianceModal
        doc={legalDoc}
        onClose={() => setLegalDoc(null)}
        onClearLocalData={clearLocalPreferences}
      />
    </div>
  );
}
