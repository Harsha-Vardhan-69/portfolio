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

## 2.1) AI Agent Workflow Integration

This project is configured to work with the local agent workflow for automated development and maintenance tasks.

- `AGENT.md` at the project root serves as the primary entry point for agent instructions and workflow guidance.
- The `codex/` directory contains local AI workflow context, decisions, and historical logs, and is intentionally excluded from version control.

## 3) Blog Routing

- Blog links are external and currently target `https://portifolio.harshavardhanofficial.com`.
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
  - `npm run lint && npm run build`
- Required env var:
  - `FORMSPREE_FORM_ID`

## 7) Current Limitations

- Contact rate limiting is process-local (not shared across instances).
- Automated unit/integration test suite is not yet set up.
- `public/resume.pdf` may be placeholder content depending on deployment state.
