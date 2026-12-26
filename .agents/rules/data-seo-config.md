---
trigger: glob
globs: "src/data/**/*.ts, src/config/**/*.ts, src/app/robots.ts, src/app/sitemap.ts, src/app/manifest.ts, src/app/opengraph-image.tsx, src/app/twitter-image.tsx, src/app/icon.tsx, src/app/apple-icon.tsx, src/components/JsonLd.tsx, next.config.ts"
description: "Portfolio data schema, bilingual parity, canonical SEO/OG routes, seasonal config, and OWASP security headers."
---

# Data, SEO & Security Config Conventions

## Portfolio Data & Strict Types (`src/data/`)
- Centralize all domain data in `src/data/` (`personal.ts`, `experience.ts`, `projects.ts`, `skills.ts`, `site-stack.ts`) and expose it through the typed barrel `src/data/portfolio.ts` (`PORTFOLIO_DATA satisfies PortfolioData`).
- Define strict interfaces and union types in `src/data/types.ts`; use `LocalizedString` (`{ es, en }`) and `LocalizedStringList` (`{ es, en }`) for all user-facing copy with 100% bilingual parity.
- When adding a featured project, update both synchronized maps: `PersonalProjectId` in `src/data/types.ts` and `PROJECT_CATEGORIES` in `src/components/JsonLd.tsx`.

## Canonical URLs, SEO & Dynamic Assets
- `src/config/site.ts` is the single source of truth for `SITE_URL` (`NEXT_PUBLIC_SITE_URL` fallback `https://jclopezespitia.sytes.net`), `SITE_LAST_UPDATED`, `COPYRIGHT_YEAR`, `APP_VERSION` (`NEXT_PUBLIC_APP_VERSION`), and `getAbsoluteUrl()`.
- Never hardcode the production domain in `src/app/layout.tsx`, `sitemap.ts`, `robots.ts`, `JsonLd.tsx`, or OG image routes.
- Keep `src/components/JsonLd.tsx` Schema.org `@graph` in sync with `PORTFOLIO_DATA` and always escape `<` as `\u003c` inside `dangerouslySetInnerHTML`.
- Dynamic `next/og` routes (`opengraph-image.tsx`, `twitter-image.tsx`, `icon.tsx`, `apple-icon.tsx`) must resolve colors via `getSeasonalPalette()` from `src/config/seasonal.ts` and export `revalidate = 3600`.
- Keep seasonal date windows (`America/Bogota`) and private `?season=<id>` preview logic centralized in `src/config/seasonal.ts` (`resolveClientSeasonalTheme`).

## Security Headers & Environment (`next.config.ts`)
- Preserve OWASP HTTP headers (`Content-Security-Policy`, `Strict-Transport-Security` outside dev, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `Permissions-Policy`) plus `poweredByHeader: false` and `compress: true`.
- Never allow `'unsafe-eval'` in production CSP (strictly gated behind `process.env.NODE_ENV === "development"`).
- Document any new `NEXT_PUBLIC_*` environment variable in `.env.example`.
