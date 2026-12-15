---
trigger: model_decision
description: "Apply when creating git commits, updating dependencies, changing repository structure, modifying GitHub workflows, or syncing WSL and Windows environments."
---

# Git Hygiene, Dependencies & Release Workflow

## Commit & History Discipline
- Follow Conventional Commits strictly in imperative lowercase English (<= 72 chars, no trailing period):
  `<type>(<scope>): <concise imperative summary>`
- Allowed `<type>`: `feat`, `fix`, `refactor`, `perf`, `style`, `docs`, `ci`, `build`, `chore`.
- Recommended `<scope>`: `ui`, `data`, `i18n`, `seo`, `branding`, `projects`, `theme`, `config`, `security`, `deps`, `ci`, `repo`.
- Keep commits atomic and history linear on `main` (Squash/Rebase); keep source/config file permissions normalized (`644`).

## Environment & Sync
- Primary working directory is WSL Debian (`/home/jc9218/Portafolio`); run installs, quality checks, and git operations there.
- Pushing to `main` triggers `.github/workflows/ci.yml` (`yarn install --immutable`, `yarn lint`, `yarn typecheck`, `yarn build` on Node 26) and Vercel production deploy.

## Package Manager & Repo Hygiene
- Use Yarn 4 Berry (`yarn@4.19.0` via Corepack) with `.yarnrc.yml` (`nodeLinker: node-modules`, `enableScripts: false`, `npmMinimalAgeGate: 4320`).
- Respect TypeScript 6 pinning (`typescript@^6.0.3` in `package.json`, `< 7.0.0` in `.github/dependabot.yml`) when updating dependencies (`yarn update:deps` / `.github/workflows/dependency-updates.yml`).
- Never commit `.env*` (except `.env.example`), scratch files, or editor backups; keep the directory tree in `README.md` synchronized when adding, renaming, or removing files/sections.

## Release & Versioning
- On every push to `main`, evaluate if a new SemVer release (`vMAJOR.MINOR.PATCH`) is warranted: `feat` → minor, `fix`/`perf`/`style` → patch, `docs`/`chore(repo)`/`ci` → skip unless bundled with user-facing changes.
- When releasing: bump `version` in `package.json` (read by `APP_VERSION` in `src/config/site.ts`), commit, push, and run `gh release create vX.Y.Z --generate-notes`.
