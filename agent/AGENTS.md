# Repository Guidelines

## Project Structure & Module Organization

This repository is a Next.js App Router portfolio built with TypeScript and Tailwind CSS.

- `src/app/`: routes, layout, and API handlers (for example `src/app/api/contact/route.ts`).
- `src/components/`: reusable UI and feature islands (`layout/`, `ui/`, `forms/`, `contact/`, `projects/`, `resume/`).
- `src/lib/`: utility and data logic.
- `public/`: static assets (for example `public/resume.pdf`).
- `docs/`: repository documentation (for example `docs/TECH_DOC.md`).
- `agent/`: local agent workflow files and logs (ignored from Git commits).
  - `agent/TEST_AGENT.md`: Instructions for the specialized testing agent.

## Build, Test, and Development Commands

Use npm scripts from `package.json`:

- `npm run dev`: start local development server.
- `npm run build`: create production build.
- `npm run start`: run built app locally.
- `npm run lint`: run ESLint checks.
- `npm run test`: run unit and component tests (Vitest).
- `npm run test:e2e`: run end-to-end tests (Playwright).
- `npm run clean`: remove `.next` artifacts.

## Coding Style & Naming Conventions

- Language: TypeScript + React function components.
- Formatting: 2-space indentation.
- File naming: kebab-case for components/utils.
- Testing: Place `*.test.ts/tsx` files alongside source code for unit/component tests. Place E2E tests in `tests/e2e/`.

## Testing Guidelines

The project uses a comprehensive testing suite:

- **Unit/Component Testing**: Vitest + React Testing Library + jsdom.
- **E2E Testing**: Playwright.
- Minimum quality gate: `npm run lint`, `npm run build`, and `npm run test` must pass.
- For API routes, ensure both unit tests for logic and E2E tests for the full flow.

## Commit & Pull Request Guidelines

- Use clear, imperative commit messages (for example `refactor blog caching`, `fix contact validation`).
- Keep commits focused by concern (UI, API, docs, config).
- PRs should include:
  - what changed and why
  - impacted routes/files
  - local verification steps
  - screenshots for visual changes

## Documentation & Tracking

- Keep `README.md`, `docs/TECH_DOC.md`, and implementation aligned.
- Track local user issues and workflow state in:
  - `agent/UserIssues.md`
  - `agent/WORK_STATUS.md`
  - `agent/changeLOG.md`
- `agent/` is ignored from commit by design.

## Security & Configuration Tips

- Never commit `.env.local`; use `.env.local.example`.
- Keep `FORMSPREE_FORM_ID` configured for contact flow.
- Validate changes to `src/app/api/contact/route.ts` and `next.config.js` security headers.
