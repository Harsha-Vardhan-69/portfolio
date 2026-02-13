# Harsha Portfolio

Portfolio website for a QA Engineer, built with Next.js App Router, TypeScript, Tailwind CSS, and MDX blog support.

## Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS
- MDX (`gray-matter`, `next-mdx-remote`)
- Formspree integration through API route

## Project Structure

```text
GEMINI.md          # Gemini CLI Agent entry point (start here)
codex/             # Local AI workflow files and logs (ignored from Git)
src/
  app/
    about/ contact/ projects/ resume/ blog/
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
content/
  blog/
public/
docs/
```

## AI Workflow (Gemini CLI)

This project leverages the Gemini CLI for automated tasks and guided development.
The `GEMINI.md` file serves as the primary entry point for the agent,
outlining the workflow, read order for context files (`codex/AGENTS.md`,
`codex/WORK_STATUS.md`, `codex/changeLOG.md`), and execution notes.

All agent-specific local workflow context, decisions, and progress history
are maintained within the `codex/` directory, which is intentionally
ignored from Git commits to keep agent-specific state local.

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
- `npm run clean`: remove `.next` cache/build artifacts

## Blog Content

- Blog posts are stored in `content/blog/*.mdx`.
- Frontmatter fields used: `title`, `summary`, `date`, `tags`, `draft`, `author`, `image`.
- MDX rendering/components are defined in `mdx-components.tsx`.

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
npm run build
```
