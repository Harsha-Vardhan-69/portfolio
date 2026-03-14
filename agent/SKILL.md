---
name: portfolio-maintainer
description: Maintain and improve this Next.js portfolio repository with a repeatable workflow for security checks, performance optimization, refactoring without functional regressions, UI spacing/hover fixes, loader UX updates, and synchronized documentation/changelog updates. Use when requests involve reviewing code quality, fixing frontend behavior, cleaning files, or updating project docs/status trackers.
---

# Portfolio Maintainer Skill

## Follow This Operating Sequence

1. Inspect current repo state before changing code.
2. Read `agent/AGENTS.md`, `agent/UserIssues.md`, `agent/WORK_STATUS.md`, and `agent/changeLOG.md` for process alignment.
3. Identify target files with `rg` and confirm scope before edits.
4. Apply minimal safe changes that preserve route behavior and core UX.
5. Validate with `npm run lint` and `npm run build` when changes touch runtime paths.
6. Update progress docs when requested or when workflow requires tracking.

## Use These Repository Conventions

- Use App Router conventions under `src/app` (`page.tsx`, `layout.tsx`, `loading.tsx`, `route.ts`).
- Keep component files in kebab-case under `src/components`.
- Favor server components by default and isolate interactive logic into client islands.
- Keep styling in existing Tailwind/global patterns; avoid introducing a second style system.

## Apply Issue-Specific Playbooks

### Security Review

- Prioritize `src/app/api/contact/route.ts`, env handling, and security headers in `next.config.js`.
- Flag input validation gaps, unsafe error exposure, weak rate limiting, and missing origin/content-type checks.

### Optimization and Refactor

- Remove dead imports/components and simplify component tree depth.
- Reduce duplicate computation in data-loading paths (especially blog content/tag derivation).
- Preserve public behavior while improving readability and maintainability.

### UI/UX Fixes

- For spacing issues, inspect section paddings/margins at route level first (`src/app/*/page.tsx`).
- For hover artifacts, check global anchor/button focus/hover styles in `src/styles/globals.css`.
- Prefer skeleton loaders via route-level `loading.tsx`; avoid spinner-only loading unless explicitly requested.

## Keep Tracking Files Updated

- Record meaningful work in `agent/WORK_STATUS.md` when scope/state changes.
- Append concise dated entries to `agent/changeLOG.md` for documentation and process updates.
- Track user-facing issues and suggestions in `agent/UserIssues.md`.
- Keep `README.md`, `docs/TECH_DOC.md`, and implementation aligned.

## Verification Commands

- `npm run lint` for code-quality checks.
- `npm run build` for production viability.
- `npm run dev -- --port 3000` for local visual QA when UI changes are made.
