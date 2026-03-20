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

## Deployment

- Recommended: Vercel.
- Ensure `FORMSPREE_FORM_ID` is set in hosting environment.
- Validate with:

```bash
npm run lint
npm run test
npm run build
```
