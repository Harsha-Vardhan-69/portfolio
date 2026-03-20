# Technical Doc - Harsha Portfolio

## 1) System Overview

- Framework: Next.js App Router (v15), React 19, TypeScript.
- Styling: Tailwind CSS with shared tokens in `src/styles/globals.css`.
- Root layout: `src/app/layout.tsx` provides fonts, theme provider, personalization provider, header, and footer.
- Primary routes: `/`, `/about`, `/projects`, `/resume`, `/contact`.

## 2) Architecture Notes

- Server-first pages: `about`, `projects`, `resume`, and most of `contact`.
- Client islands are used only where interaction requires browser APIs:
  - `src/components/projects/projects-grid-client.tsx`
  - `src/components/resume/resume-actions.tsx`
  - `src/components/contact/contact-form-section.tsx`
- Home retains motion-driven interactions.

## 2.1) Dynamic Client Interactions

- **Project Details Modal**: Utilizes Framer Motion's `AnimatePresence` to render full-screen overlays with body scroll-locking for exploring project details (Architecture, Testing Scope, Impact).
- **Resume Preview & Actions**: Features a "View Resume" modal containing a PDF preview via `iframe` (permitted by updated CSP `frame-src 'self'`). Includes a "Download Resume" dropdown with PDF/DOCX multi-format support.
- **Personalization & Theming**: Integrated `next-themes` for Dark/Light mode detection and toggling. Employs a custom `PersonalizationProvider` (wrapping `localStorage` in `src/lib/personalization.ts`) to track returning user visit counts and display personalized UI components.

## 2.2) AI Agent Workflow Integration

This project is configured to work with the local agent workflow for automated development and maintenance tasks.

- `AGENT.md` at the project root serves as the primary entry point for agent instructions and workflow guidance.
- The `agent/` directory contains local workflow context, issue tracking, decisions, and historical logs, and is intentionally excluded from version control.
- `agent/user-issues.md` is the canonical tracker for open user issues, review state, and closed issue history.

## 3) Blog Routing

- Blog links are external and currently target `https://portfolio.harshavardhanofficial.com`.
- No internal `/blog` routes or blog content files are maintained in this repository.

## 4) Contact API Flow

- Endpoint: `src/app/api/contact/route.ts`.
- Request checks:
  - origin/host verification
  - `application/json` content type
  - payload size guard
  - honeypot spam check
  - field validation and sanitization
- Rate limiting: in-memory map with windowing + pruning.
- Delivery: forwards to Formspree using `FORMSPREE_FORM_ID`.

## 5) Security Baseline

- Global security headers are configured in `next.config.js`:
  - CSP
  - HSTS
  - X-Frame-Options
  - X-Content-Type-Options
  - Referrer-Policy
  - Permissions-Policy

## 6) Development and Operations

- Key scripts:
  - `npm run dev`
  - `npm run lint`
  - `npm run build`
  - `npm run start`
- Recommended pre-deploy check:
  - `npm run lint && npm run test && npm run build`
- Required env var:
  - `FORMSPREE_FORM_ID`

## 7) Testing Suite

- **Unit/Component Testing**: Vitest + React Testing Library + `jsdom`.
    - Focus: Utility functions (`src/lib/`) and UI components (`src/components/ui/`).
    - Config: `vitest.config.ts`, `tests/setup.ts`.
- **E2E Testing**: Playwright.
    - Focus: Critical user paths (Home, About, Navigation).
    - Config: `playwright.config.ts`.
    - Target: Chrome, Firefox, Safari (WebKit).

## 8) Current Limitations

- Contact rate limiting is process-local (not shared across instances).
- `public/resume.pdf` may be placeholder content depending on deployment state.
- Standalone blog removed in favor of external redirect.

## 9) Coding Style & Naming Conventions

- **Language**: TypeScript + React function components.
- **Formatting**: 2-space indentation.
- **File naming**: kebab-case for components/utils.
- **Testing**: Place `*.test.ts/tsx` files alongside source code for unit/component tests. Place E2E tests in `tests/e2e/`.
