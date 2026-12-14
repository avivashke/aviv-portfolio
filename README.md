# Aviv Ashkenazi — Interactive CV & Engineering Portfolio

[![Live Site](https://img.shields.io/badge/Live%20Portfolio-Cloudflare%20Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://aviv-ashkenazi-portfolio.avivashke95.workers.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers%20Static%20Assets-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/static-assets/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)

**Live Portfolio:** [aviv-ashkenazi-portfolio.avivashke95.workers.dev](https://aviv-ashkenazi-portfolio.avivashke95.workers.dev) · **LinkedIn:** [linkedin.com/in/aviv-ashkenazi-615661246](https://www.linkedin.com/in/aviv-ashkenazi-615661246)

Personal interactive resume and engineering portfolio for **Aviv Ashkenazi — Product Operations & Growth Lead · B2B SaaS · GTM Systems & Revenue Analytics**, showcasing 11 production full-stack, AI, and Cloudflare Edge applications (10 live on Cloudflare / custom domains) alongside complete career experience, dual-track capabilities, security/accessibility standards compliance, and downloadable PDF CV & Portfolio.

---

## Shipped Applications (11 Projects · 10 Live)

| Project | Category | Live Link | Source & Resources | Key Standards |
| --- | --- | --- | --- | --- |
| **CiteSignal** | SaaS & Ops | [cite-signal.com](https://cite-signal.com) | [GitHub](https://github.com/avivashke/cite-signal) | IS 5568 / WCAG 2.1 AA, CSP & HSTS, Privacy Amendment 13, security.txt, Vitest CI |
| **Lamdaa** | AI & Agents | [lamdaa.org](https://lamdaa.org) | Private Repository | HTTPS Edge, PWA, Security Headers |
| **Wan2GP Studio** | AI & Agents | [wan2gp-studio.avivashke95.workers.dev](https://wan2gp-studio.avivashke95.workers.dev) | [GitHub](https://github.com/avivashke/wan2gp-studio) | IS 5568 / WCAG 2.1 AA, Strict CSP & HSTS, Privacy Amendment 13, security.txt, Node Test CI |
| **Jobi AI** | AI & Agents | [jobi-web-efe.pages.dev](https://jobi-web-efe.pages.dev) | [GitHub](https://github.com/avivashke/jobi-ai) | IS 5568 / WCAG 2.1 AA, PII Redaction & AES-GCM, Privacy Amendment 13, CI Eval Suite |
| **ClaimAI Control Center** | SaaS & Ops | [claimai-demo.avivashke95.workers.dev](https://claimai-demo.avivashke95.workers.dev) | [GitHub](https://github.com/avivashke/claimai-control-center-demo) · [CRM Sheet](https://docs.google.com/spreadsheets/d/1jrDxpp_TwxEx4VMlJVOLBabBkp6gLxIvKNJzavgW_i4/edit?usp=sharing) · [Product Sheet](https://docs.google.com/spreadsheets/d/1nQZqduIYNY9CVsEvK1_JPztl445plljGeJi3S1A3JoQ/edit?usp=sharing) | IS 5568 / WCAG 2.1 AA, Strict CSP & HSTS, Privacy Amendment 13, Vitest CI |
| **Alta Capital** | AI & Agents | [alta-capital.pages.dev](https://alta-capital.pages.dev) | [GitHub](https://github.com/avivashke/alta-capital) | IS 5568 / WCAG 2.1 AA, Strict CSP & HSTS, Privacy Amendment 13, Automated Tests |
| **ColomBase** | Commerce | [colombase.pages.dev](https://colombase.pages.dev) | [GitHub](https://github.com/avivashke/diginomadmedellin) | IS 5568 / WCAG 2.1 AA, PBKDF2 Auth, GDPR Export, Playwright & Vitest CI |
| **Guitar Pro** | Real-Time & Audio | [guitar-pro.avivashke95.workers.dev](https://guitar-pro.avivashke95.workers.dev) | [GitHub](https://github.com/avivashke/guitar-pro) | IS 5568 / WCAG 2.1 AA, Strict CSP & HSTS, Bun Test CI |
| **Quietfold** | Commerce | [quietfold.avivashke95.workers.dev](https://quietfold.avivashke95.workers.dev) | [GitHub](https://github.com/avivashke/Dropshipping) | IS 5568 / WCAG 2.1 AA, CSP & HSTS, Privacy Amendment 13, security.txt, Vitest CI |
| **Esmeh** | Real-Time & Audio | — | [GitHub](https://github.com/avivashke/Esmeh) | IS 5568 / WCAG 2.1 AA, AES-256-GCM QR Pairing, Vitest CI |
| **VS Shifts** | SaaS & Ops | [vs-shifts.avivashke95.workers.dev](https://vs-shifts.avivashke95.workers.dev) | [GitHub](https://github.com/avivashke/VS_Shifts) | IS 5568 / WCAG 2.1 AA, Strict CSP & HSTS, CSV Formula Defense, Vitest CI |

---

## Local Development

```bash
npm install
npm run dev
```

### Typecheck, Tests & Build

```bash
npm run typecheck
npm test
npm run build
```

---

## Deployment (Cloudflare Workers Static Assets)

```bash
npm run cf:dev       # Preview locally on Cloudflare workerd
npm run cf:deploy    # Build and deploy to Cloudflare Workers
```

---

## License

This project is licensed under the [MIT License](./LICENSE).
