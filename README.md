# Aviv Ashkenazi - Interactive CV & Engineering Portfolio

[![Live Site](https://img.shields.io/badge/Live%20Portfolio-Cloudflare%20Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://aviv-ashkenazi-portfolio.avivashke95.workers.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers%20Static%20Assets-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/static-assets/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)

**Live Portfolio:** [aviv-ashkenazi-portfolio.avivashke95.workers.dev](https://aviv-ashkenazi-portfolio.avivashke95.workers.dev)

Personal interactive resume and engineering portfolio showcasing 10 production full-stack, AI, and Cloudflare Edge applications alongside complete career experience, dual-track capabilities, and a downloadable PDF CV.

---

## Features

- **Filterable & Searchable Project Showcase:** Explore all 10 public repositories (including `CiteSignal`, `Wan2GP Studio`, `Jobi AI`, `ClaimAI Control Center`, `Alta Capital`, `ColomBase`, `Guitar Pro`, `Quietfold`, `Esmeh` (public demo showcase repo: `avivashke/Esmeh-showcase`), and `VS Shifts`) with category tabs, live-only toggle, technology/keyword search, live Cloudflare links, and interactive Architecture & Case Study deep-dive modals.
- **Interactive Resume & Career Timeline:** Full career experience (ClaimAI, Pisga Cyber, VoiceSpin) linked directly to real shipped software (`ClaimAI Control Center`, `VS Shifts`), plus one-click **PDF CV Download**.
- **Dual-Track Skills Matrix:** Highlights both Engineering / Cloudflare Edge depth and B2B Product & Customer Operations leadership.
- **Dark & Light Themes + Print Ready:** Accessible high-contrast dark/light toggle with print stylesheet support.

---

## Local Development

```bash
npm install
npm run dev
```

### Typecheck & Build

```bash
npm run typecheck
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
