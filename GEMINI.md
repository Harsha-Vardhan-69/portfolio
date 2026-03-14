# Gemini Project Context: Harsha Portfolio

This project is a professional portfolio website for a Software Quality Assurance Engineer, built with modern web technologies and a focus on performance, security, and interactive user experience.

## Project Overview

- **Framework**: Next.js 15 (App Router) with React 19.
- **Language**: TypeScript (Strict mode).
- **Styling**: Tailwind CSS with a custom design system defined in `tailwind.config.js` and `src/styles/globals.css`.
- **Animations**: Framer Motion for component-level transitions and custom CSS for complex background animations.
- **Theme**: Dark and Light mode support using `next-themes`.
- **Content**: Primarily server-rendered pages with client-side "islands" for interactivity (Contact form, Project grid, Resume actions).
- **Security**: Strict Content Security Policy (CSP) and other security headers configured in `next.config.js`.

## Architecture & Key Modules

### Routing & Pages (`src/app`)

- `/`: Home page with motion-driven interactions.
- `/about`: Professional background and skills.
- `/projects`: Showcases work (uses `projects-grid-client.tsx` for filtering/interaction).
- `/resume`: Professional experience (includes `resume-actions.tsx` for downloads).
- `/contact`: Contact form with API integration.
- `/api/contact`: Backend route handling form submissions with rate limiting and sanitization.

### Components (`src/components`)

- `layout/`: Global components like `Header`, `Footer`, `Container`, and the `AnimatedBackground`.
- `ui/`: Reusable primitive components (Button, Skeleton, ScrollReveal).
- `forms/` & `contact/`: Specialized components for user input.

### Logic & Context (`src/lib` & `src/contexts`)

- `personalization.ts`: Manages visitor data (name, visit count) in `localStorage`.
- `personalization-context.tsx`: Provides personalization state across the application.
- `utils.ts`: Tailwind CSS class merging and other helpers.

## Building and Running

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

### Clean Build

```bash
npm run clean
```

## Agent Workflow and Current Gemini Task

- Start from `AGENT.md`, then read `agent/AGENTS.md`, `agent/UserIssues.md`, `agent/WORK_STATUS.md`, and `agent/changeLOG.md`.
- Use the `agent/` directory as the local workflow context for issue tracking, review state, and active development guidance.
- Treat `agent/UserIssues.md` as the canonical source for open issues and user suggestions; do not use `agent/Issues/*.md` as active workflow input.
- The primary Gemini task for this repository is to review the current changes, test the app, and create a timestamped report in `tests/report_<timestamp>.md`.
- Reports should summarize findings first, then list verification commands and outcomes, and finally note any environment-specific issues observed during testing.

## Development Conventions

- **Server-First**: Prefer Server Components for data fetching and static content. Use `'use client'` only when browser APIs or interactivity (state/effects) are required.
- **Styling**
  - Use Tailwind utility classes.
  - Reference custom design tokens (`primary`, `secondary`, `accent`) from `tailwind.config.js`.
  - Complex animations should be handled via Framer Motion or the `animate-*` classes defined in the config.
- **Personalization**: Utilize the `PersonalizationProvider` to access or update visitor data.
- **API Safety**: The `/api/contact` route includes a honeypot field, rate limiting, and input sanitization. Always maintain these guards when modifying contact logic.
- **Security**: The project uses a strict CSP. Any new external scripts, fonts, or images must be explicitly allowed in `next.config.js`.

## Integration Notes

- **Formspree**: Contact form submissions are forwarded to Formspree. Requires `FORMSPREE_FORM_ID` environment variable.
- **MDX**: The project is configured for MDX support, allowing for future integration of technical blogs or documentation within the app.
- **Agent Workflow**: `AGENT.md` and the `agent/` directory drive the local workflow for review, testing, issue tracking, and progress history. Use `agent/UserIssues.md` for active issue state and `test/report_<timestamp>.md` for review/test reports.
