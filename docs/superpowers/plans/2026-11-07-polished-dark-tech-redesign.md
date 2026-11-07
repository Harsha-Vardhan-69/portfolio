# Polished Dark-Tech Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Modernize every portfolio route into a cohesive, responsive dark-tech presentation without changing portfolio content or behavior.

**Architecture:** Extend the existing Tailwind v3 tokens and global CSS rather than introducing a design system dependency. Apply the shared language first, then restyle chrome and route compositions using existing components and data.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS 3, Framer Motion, Vitest, Playwright.

**Spec:** `docs/superpowers/specs/2026-11-07-polished-dark-tech-redesign-design.md`

## Global Constraints

- Keep route slugs, primary navigation labels, form fields, copy, metadata, and contact API behavior unchanged.
- Use charcoal surfaces and one electric-blue accent consistently; preserve accessible focus and reduced-motion behavior.
- Keep the running local site available for incremental desktop and mobile review.

## Review Focus

- Dark-mode CTA and form-control contrast remains WCAG AA.
- Mobile navigation remains reachable and dismissible with Escape.
- Home-to-contact and project-dialog keyboard flows remain intact.
- All routes retain their existing primary heading and metadata.
- Visual changes do not shift content unexpectedly at mobile widths.

### Task 1: Establish shared design tokens

**Files:**
- Modify: `tailwind.config.js`
- Modify: `src/styles/globals.css`
- Test: `tests/e2e/portfolio.spec.ts`

- [ ] Write a failing visual assertion for the home-page dark-tech baseline.
- [ ] Run the focused Playwright test and confirm it fails against the existing baseline.
- [ ] Replace the purple/teal tokens, glow shadows, and animated-background colors with carbon, blue-gray, and electric-blue tokens while retaining light-theme fallbacks and reduced-motion behavior.
- [ ] Run the focused Playwright test and update the approved screenshot only after live desktop and mobile inspection.
- [ ] Commit the token-system increment.

### Task 2: Redesign shared chrome

**Files:**
- Modify: `src/components/layout/header.tsx`
- Modify: `src/components/layout/footer.tsx`
- Modify: `src/components/layout/site-logo.tsx` only if sizing/treatment requires it
- Test: `tests/e2e/portfolio.spec.ts`

- [ ] Write a failing test that keeps the main navigation and keyboard-accessible mobile menu contract intact.
- [ ] Run the test and confirm it fails only for the expected visual/semantic change.
- [ ] Apply the shared navigation and footer surface, border, type, and action styling using the Task 1 tokens.
- [ ] Verify the focused test passes and review `/` at 1440px and 375px.
- [ ] Commit the chrome increment.

### Task 3: Recompose the home page

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/components/home/home-hero-summary.tsx`
- Modify: `src/components/home/home-proof-sections.tsx`
- Test: `tests/e2e/portfolio.spec.ts`

- [ ] Update the home visual test to assert the existing heading and contact route journey through the new composition.
- [ ] Confirm the test fails before implementation.
- [ ] Convert the centered serif hero and repeated soft cards into an asymmetric technical hero, evidence grid, and restrained bordered proof surfaces while preserving data and links.
- [ ] Verify tests pass and review the live home page at desktop and mobile widths.
- [ ] Commit the home increment.

### Task 4: Apply the system to portfolio routes

**Files:**
- Modify: `src/app/about/page.tsx`
- Modify: `src/app/projects/page.tsx`
- Modify: `src/app/services/page.tsx`
- Modify: `src/app/resume/page.tsx`
- Modify: `src/app/contact/page.tsx`
- Modify: relevant existing feature components only where shared styling is required
- Test: `tests/e2e/portfolio.spec.ts`

- [ ] Add focused route and contact-mobile visual assertions.
- [ ] Confirm the assertions fail against the old presentation.
- [ ] Apply the shared hierarchy and surface system route by route, preserving copy, cards' content, interactions, form field order, and links.
- [ ] Verify the contact journey, project modal Escape handling, desktop and mobile visual baselines, and all affected routes live.
- [ ] Commit each independently reviewable route group.

### Task 5: Regression, accessibility, and production verification

**Files:**
- Modify: screenshots only if intentionally approved by the visual review

- [ ] Run `npm test`, `npm run lint`, `npm run test:e2e`, and `npm run build`.
- [ ] Check keyboard focus and mobile layout on `/`, `/projects`, and `/contact`.
- [ ] Record any pre-existing failures separately from redesign regressions.
- [ ] Commit the final verified state.
