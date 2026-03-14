# Harsha Portfolio

Professional Portfolio for **Programmer Analyst at Cognizant**, specializing in Software Quality Assurance.

## Professional Overview

- **Current Role**: Programmer Analyst @ Cognizant
- **Experience**: Worked with **Hanover Insurance** on manual and automated testing.
- **Key Skills**:
  - **Manual Testing**: Comprehensive test execution and defect reporting.
  - **Automation Testing**: Selenium, TestNG.
  - **API Testing**: SoapUI.
  - **Modern Frameworks**: Next.js, React, Vitest, Playwright.

## Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS
- Vitest + Playwright (Testing Suite)
- Formspree integration through API route

## Project Structure

```text
AGENT.md           # Agent entry point (start here)
agent/             # Local agent workflow files and issue tracker (ignored from Git)
src/
  app/
    about/ contact/ projects/ resume/
    api/contact/route.ts
    layout.tsx
    page.tsx
  components/
    contact/
    layout/
    projects/
    resume/
    forms/
    ui/
  contexts/
  lib/
  styles/
public/
docs/
```

## AI Workflow

This project uses agent-driven workflow automation for maintenance tasks.
The `AGENT.md` file serves as the primary entry point for the agent,
outlining the workflow, read order for context files (`agent/agents.md`,
`agent/user-issues.md`, `agent/work-status.md`, `agent/changelog.md`), and execution notes.

All agent-specific local workflow context, decisions, and progress history
are maintained within the `agent/` directory, which is intentionally
ignored from Git commits to keep agent-specific state local.

`agent/user-issues.md` is the canonical tracker for user suggestions, open issues,
review items, and closed issue history.

## Prerequisites

- Node.js 18+
- npm

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Configure environment:

```bash
cp .env.local.example .env.local
```

3. Set `FORMSPREE_FORM_ID` in `.env.local`.

4. Run development server:

```bash
npm run dev
```

5. Open `http://localhost:3000`.

## Scripts

- `npm run dev`: start local dev server
- `npm run build`: production build
- `npm run start`: run production server
- `npm run lint`: run ESLint
- `npm run test`: run unit and component tests (Vitest)
- `npm run test:e2e`: run end-to-end tests (Playwright)
- `npm run clean`: remove `.next` cache/build artifacts

## External Blog

- Blog navigation currently points to `https://portfolio.harshavardhanofficial.com`.
- Internal blog routes/content are removed from this repository.

## Contact Flow

- Form submits to `POST /api/contact`.
- API validates payload, applies in-memory rate limiting, and forwards to Formspree.
- Required environment variable: `FORMSPREE_FORM_ID`.

## Deployment

- Recommended: Vercel.
- Ensure `FORMSPREE_FORM_ID` is set in hosting environment.
- Validate with:

```bash
npm run lint
npm run test
npm run build
```
