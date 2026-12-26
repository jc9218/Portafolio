# Juan Camilo López Espitia — Engineering Portfolio

[![Live Website](https://img.shields.io/badge/Live_Website-jclopezespitia.sytes.net-10b981?style=flat-square&logo=vercel&logoColor=white)](https://jclopezespitia.sytes.net/)
[![CI Quality Gate](https://img.shields.io/github/actions/workflow/status/jc9218/Portafolio/ci.yml?branch=main&style=flat-square&label=CI%20Quality%20Gate)](https://github.com/jc9218/Portafolio/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=flat-square)](./LICENSE)

> **Fullstack Developer & Technical Lead** with **+10 years of experience** designing and delivering scalable web platforms, decoupled frontend architectures, and enterprise headless commerce ecosystems (**Ibexa DXP**, **Commerce Layer**, **Next.js**, **Node.js**, **PHP/Symfony**, **AWS**, **Docker**).

---

## ⚡ Key Highlights

- **Server-First Architecture:** Built on **Next.js 16 (App Router + Turbopack)** and **React 19 Server Components**, shipping minimal client-side JavaScript for near-instant First Contentful Paint (FCP) and optimal Core Web Vitals.
- **Enterprise Career Trajectory & Case Studies:** Detailed architectural breakdowns of leadership and senior engineering roles at **Aplyca**, **Blaucast**, and **Universidad del Valle**.
- **Featured AI & Systems Showcases:**
  - **[KOM Trainer](https://www.kom-trainer.tech):** Personal SaaS platform (v1.21.0) — a conversational AI cycling coach integrating Strava API v3 and Intervals.icu telemetry, dual-mode training (Coggan Z1–Z7 power or heart rate), Banister physiological modeling (CTL, ATL, TSB), biometric readiness auto-regulation (sleep, HRV, resting HR), block-by-block compliance scoring, RPE strength plans, and bidirectional workout sync to Garmin, Wahoo, Karoo, and COROS.
  - **[Polyva](https://polyva.vercel.app/):** AI-powered language acquisition ecosystem featuring a dual-channel adaptive conversational tutor, FSRS spaced repetition engine, CEFR-aligned progression, active auditory & phonetic training, and dynamic contextual vocabulary generation.
  - **[Multimodal RAG System](https://github.com/jc9218/multimodal-rag):** Production-grade document intelligence engine built with Clean Architecture (FastAPI, Python 3.12, Qdrant, Redis, Supabase Storage, Google GenAI), featuring isolated multi-chat workspaces, spatial geometric bounding-box extraction with PyMuPDF, OCR fallback, and hybrid search fused via Reciprocal Rank Fusion (RRF $k=60$).
- **Instant Bilingual Engine (`ES` / `EN`):** Zero-reload, type-safe internationalization powered by React Context with automatic `localStorage` persistence and 100% bilingual parity across all data structures.
- **Technical SEO & Semantic Web:** Dynamic OpenGraph (`1200x630`), Twitter Cards, dynamic PNG `apple-icon`, localized `sitemap.xml`, `robots.txt`, and rich **Schema.org JSON-LD** (`ProfilePage`, `Person`, `WebSite`) structured graph.
- **Hardened Security Posture:** Production-grade OWASP HTTP security headers configured at the framework edge (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Next.js 16 (App Router)](https://nextjs.org/) | Server Components, routing, metadata API, and Turbopack bundler |
| **UI Library** | [React 19](https://react.dev/) | Declarative component architecture & client interactivity hooks |
| **Language** | [TypeScript 6 (Strict Mode)](https://www.typescriptlang.org/) | End-to-end static typing for content models and UI props |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | CSS-first utility engine with Material Design 3 dark, light, and seasonal design tokens |
| **Iconography** | [Lucide React](https://lucide.dev/) + Custom Vector SVGs | Zero-overhead monochrome brand icons (`TechIcon.tsx`) and UI glyphs |
| **Package Manager** | [Yarn 4 (Berry)](https://yarnpkg.com/) | Deterministic dependency resolution via Corepack |
| **CI/CD & Hosting** | GitHub Actions + [Vercel Edge Network](https://vercel.com/) | Automated linting, typechecking, regression tests, dependency updates, and global CDN |

---

## 📂 Repository Architecture

```text
Portafolio/
├── .agents/
│   └── rules/                       # Modular Antigravity rules (frontend-ui, data-seo-config, git-workflow)
├── .github/
│   ├── dependabot.yml               # Grouped monthly dependency & GitHub Actions security updates
│   ├── skills/
│   │   ├── gemini-frontend-design/  # UI/UX craft, typography, layout & visual critique rules
│   │   └── solid-principles/        # SOLID architectural principles & refactoring guidelines
│   └── workflows/
│       ├── ci.yml                   # Quality Gate: Audit, typegen, ESLint, TypeScript, tests & build
│       └── dependency-updates.yml   # Automated weekly dependency maintenance PR workflow
├── public/
│   └── googlecf4418c4927fee54.html  # Google Search Console ownership verification file
├── src/
│   ├── app/
│   │   ├── apple-icon.tsx           # Dynamic 180x180 PNG Apple Touch Icon (ISR)
│   │   ├── error.tsx                # Bilingual themed App Router error boundary
│   │   ├── global-error.tsx         # Bilingual root fallback error boundary
│   │   ├── globals.css              # Tailwind CSS v4 imports and M3 dark/light/seasonal tokens
│   │   ├── icon.tsx                 # Dynamic seasonal 64x64 PNG app icon route (ISR)
│   │   ├── layout.tsx               # Root layout, Geist typography, pre-paint theme/season init & SEO
│   │   ├── manifest.ts              # Dynamic Web App Manifest route
│   │   ├── not-found.tsx            # Branded bilingual themed 404 Not Found page
│   │   ├── opengraph-image.tsx      # Dynamic 1200x630 PNG OpenGraph social card (ISR)
│   │   ├── page.tsx                 # Main portfolio page orchestrating all sections
│   │   ├── robots.ts                # Dynamic robots.txt generation
│   │   ├── sitemap.ts               # Dynamic XML sitemap generation
│   │   └── twitter-image.tsx        # Dynamic 1200x630 PNG Twitter/X card image
│   ├── components/
│   │   ├── ContactSection.tsx       # Recruiter-focused contact hub (1-click email copy, LinkedIn, GitHub)
│   │   ├── EducationSection.tsx     # B.S. in Systems Engineering (Univalle) & language proficiencies
│   │   ├── ExperienceTimeline.tsx   # Career trajectory section orchestrator
│   │   ├── FeaturedProjects.tsx     # Personal projects showcase section orchestrator
│   │   ├── Footer.tsx               # Location metadata, quick navigation & stack summary
│   │   ├── Hero.tsx                 # Value proposition, executive summary & primary CTAs
│   │   ├── Icons.tsx                # Dedicated vector SVGs for social/brand links
│   │   ├── JsonLd.tsx               # Schema.org JSON-LD structured data graph
│   │   ├── Logo.tsx                 # Custom SVG brand monogram (bicycle chainring + code brackets)
│   │   ├── Metrics.tsx              # Quantitative career impact indicators (+10 yrs, 99.9% uptime)
│   │   ├── Navbar.tsx               # Fixed glassmorphism navigation, rAF progress bar & switchers
│   │   ├── PortfolioTechStack.tsx   # Architectural overview of the technologies powering this site
│   │   ├── SeasonalBackdrop.tsx     # Festive holiday ambient atmosphere overlay
│   │   ├── SeasonalTheme.tsx        # Calendar-driven seasonal tokens & dynamic favicon sync
│   │   ├── SkillsSection.tsx        # Categorized technical competencies matrix with print-safe filter
│   │   ├── SkipLink.tsx             # Bilingual keyboard skip-to-content accessibility link
│   │   ├── TechIcon.tsx             # Brand SVG icon renderer
│   │   ├── experience/              # Modular SOLID experience timeline components
│   │   │   ├── ExperienceCard.tsx   # Milestone card presentation (SRP / ISP)
│   │   │   ├── ProjectExperienceItem.tsx # Enterprise client deliverable highlight
│   │   │   └── types.ts             # Segregated interfaces for experience components
│   │   ├── icons/                   # Declarative technology SVG definitions & matcher rules
│   │   │   └── tech-icons.data.ts   # SVG path definitions and prioritized icon matchers
│   │   ├── projects/                # Modular SOLID project showcase components
│   │   │   ├── ProjectActions.tsx   # Action CTAs (repo on left, app on right)
│   │   │   ├── ProjectCard.tsx      # Single responsibility project card layout
│   │   │   ├── ProjectFeatures.tsx  # Key capabilities checklist (ISP)
│   │   │   ├── ProjectTechStack.tsx # Technology badge list (ISP)
│   │   │   └── types.ts             # Segregated interfaces for project components
│   │   └── ui/                      # Shared UI primitives
│   │       ├── LanguageSwitcher.tsx # Reusable segmented ES/EN language switcher
│   │       ├── M3Button.tsx         # Material Design 3 button/link primitive
│   │       ├── SectionHeader.tsx    # Shared section kicker, heading & description
│   │       ├── TechBadge.tsx        # Reusable technology pill with brand icon
│   │       └── ThemeSwitcher.tsx    # System/light/dark theme preference toggle
│   ├── config/
│   │   ├── seasonal.ts              # Calendar-driven seasonal theme resolver (America/Bogota)
│   │   └── site.ts                  # Single source of truth for canonical domain & env config
│   ├── context/
│   │   ├── LanguageContext.tsx      # Reactive bilingual state provider (useSyncExternalStore)
│   │   └── ThemeContext.tsx         # Reactive theme provider (useSyncExternalStore + aria-live)
│   ├── data/
│   │   ├── experience.ts            # Career trajectory & enterprise deliverables
│   │   ├── personal.ts              # Personal info, metrics, education & languages
│   │   ├── portfolio.ts             # Typed barrel aggregating all portfolio domain data
│   │   ├── projects.ts              # Featured personal projects
│   │   ├── site-stack.ts            # Technologies powering this portfolio site
│   │   ├── skills.ts                # Categorized technical skills
│   │   └── types.ts                 # Strict domain interfaces and literal union types
│   └── hooks/
│       ├── useClipboard.ts          # Decoupled clipboard hook, focus restore & lazy confetti
│       └── useSeasonalPalette.ts    # SSR-safe seasonal palette hook with popstate sync
├── tests/
│   └── portfolio.test.mjs           # Automated regression tests (security, a11y, seasonal, i18n)
├── .antigravityignore               # Context exclusions for AI agents (node_modules, .next, lockfiles, binaries)
├── .env.example                     # Environment variable template (NEXT_PUBLIC_*)
├── .yarnrc.yml                      # Yarn 4 configuration (nodeLinker: node-modules)
├── AGENTS.md                        # Engineering standards, git hygiene & AI agent rules
├── LICENSE                          # MIT License
├── next.config.ts                   # Next.js configuration & OWASP HTTP security headers
├── package.json                     # Project manifest, scripts & dependencies
└── tsconfig.json                    # Strict TypeScript compiler configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `>= 26.0.0` (LTS)
- **Yarn 4 (Berry)** (enabled via Corepack: `corepack enable`)

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/jc9218/Portafolio.git
cd Portafolio

# 2. Install dependencies (immutable lockfile)
yarn install

# 3. Start the Next.js Turbopack development server
yarn dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Assurance & Production Build

```bash
# Run ESLint static code analysis
yarn lint

# Run TypeScript strict type verification
yarn typecheck

# Compile optimized production build
yarn build
```

---

## 📐 Engineering & Commit Standards

This repository follows strict software engineering hygiene:

- **Conventional Commits:** Every commit adheres to the `type(scope): description` specification (`feat`, `fix`, `refactor`, `perf`, `style`, `docs`, `ci`, `build`, `chore`).
- **Linear & Atomic Git History:** Features, UI refinements, and infrastructure updates are structured in clean, self-contained, atomic commits without noisy merge chains or temporary debug artifacts.
- **Zero-Warning Policy:** Every commit on `main` must pass `yarn lint`, `yarn typecheck`, and `yarn build` with zero warnings or errors.

---

## 📬 Contact

**Juan Camilo López Espitia** — *Fullstack Developer & Technical Lead*

- **Portfolio:** [https://jclopezespitia.sytes.net/](https://jclopezespitia.sytes.net/)
- **LinkedIn:** [linkedin.com/in/juan-camilo-lopez-espitia](https://linkedin.com/in/juan-camilo-lopez-espitia)
- **GitHub:** [github.com/jc9218](https://github.com/jc9218)
- **Email:** [juancamilolopez10a@gmail.com](mailto:juancamilolopez10a@gmail.com)
- **Location:** Colombia

---

Licensed under the [MIT License](./LICENSE).
