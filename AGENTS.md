# Repository Guidelines

## Project Structure & Module Organization

This is a Next.js 15 portfolio using the App Router, React, TypeScript, and Tailwind CSS. Application routes and API handlers live in `src/app/` (for example, `src/app/api/contact/route.ts`). Keep reusable visual pieces in `src/components/`, organized by feature (`layout/`, `projects/`, `resume/`, `ui/`). Put shared state in `src/contexts/`, portfolio content in `src/data/`, and framework-agnostic helpers/configuration in `src/lib/`. Global styles belong in `src/styles/globals.css`; static files and downloadable resumes belong in `public/`.

Use the `@/` alias for imports from `src`, such as `import { cn } from '@/lib/utils'`.

## Build, Test, and Development Commands

- `npm install` installs locked dependencies from `package-lock.json`.
- `npm run dev` starts the local Next.js server at `http://localhost:3000`.
- `npm run lint` runs the Next.js ESLint configuration; address errors before submitting changes.
- `npm test` runs the Vitest unit test suite.
- `npm run test:e2e` runs Playwright browser regression tests.
- `npm run build` creates a production build and performs the most complete available validation.
- `npm run start` serves a completed production build.
- `npm run clean` removes generated `.next` and `build` artifacts.

For UI or route changes, run the relevant automated tests, lint, build, and manually verify the affected route in development.

## Coding Style & Naming Conventions

Write strict TypeScript and prefer typed props, data, and API responses over `any`. Follow existing two-space indentation and the project’s functional React component style. Use `PascalCase` for exported components and `kebab-case` for component files, route folders, and utilities (for example, `section-heading.tsx`). Keep page-level code thin; extract reusable behavior into `components/`, `lib/`, or `contexts/`.

ESLint extends `next/core-web-vitals` and `next/typescript`; `prefer-const` and `no-var` are errors, while unused variables and explicit `any` are warnings.

## Configuration & Security

Copy `.env.local.example` to `.env.local` and set `FORMSPREE_FORM_ID` for contact-form work. Never commit `.env.local`, credentials, or production tokens. Preserve the contact route’s validation and rate-limiting behavior when changing form handling.

## Commit & Pull Request Guidelines

History uses short, imperative subjects, often Conventional Commit-style prefixes: `feat(ui): unify card styling`, `fix(resume): route downloads through proxy`, or `style: adjust grid layout`. Keep commits focused and avoid mixing refactors with behavior changes.

Pull requests should describe the user-visible change, note configuration changes, link the relevant issue when one exists, and include screenshots or a short recording for visual updates. State that `npm run lint` and `npm run build` were run, or explain any limitation.

## Agent Playbooks

The tracked `agents/` folder contains role-specific playbooks for on-demand coding agents. Start with `agents/README.md`, route work through `agents/workflow.md`, and use its task/review templates. Add a new playbook from `agents/TEMPLATE.md` only when a recurring use case has a clear owner and acceptance criteria. Record durable technical choices in `docs/adr/`.

## Communication

After every response, provide a brief progress summary. When a task is complete, provide a final concise summary of what changed, what was verified, and any remaining risks or follow-up work.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
