# User Issues Tracker

## Purpose

- This is the canonical local tracker for user suggestions, agent-facing issues, and review state.
- Agents must use this file as the single source of truth for what to triage, implement, review, and close.

## How To Update

- Add all new user requests, suggestions, or follow-up issues to `Open User Issues`.
- Ask the user which open item to work on before starting, unless the user already identified the target issue.
- Move an item to `For User Review` when implementation is ready for confirmation.
- Move an item to `Closed User Issues` only after the user confirms it is done.
- Do not use `agent/Issues/*.md` as active workflow input; those files are archived.

## Open User Issues

1. Finalize external blog domain links
   - Type: maintenance
   - Source: migrated from `agent/Issues/UI-issues.md`
   - Summary: Update the portfolio blog CTAs once the final external blog domain is confirmed.
   - Details: Main site blog buttons currently point to `https://portifolio.harshavardhanofficial.com` as a temporary target. Replace all blog CTAs and links after the final blog domain is confirmed.
   - Added: 2026-02-13

2. Standalone blog project follow-up
   - Type: improvement
   - Source: migrated from `agent/Issues/improvements.md`
   - Summary: Track the extracted blog as a separate Next.js application with its own theme and deployment.
   - Details: The current suggestion is to keep the portfolio and blog decoupled by running the blog as an independent app, with separate UI, deployment, and maintenance flow.
   - Added: 2026-03-14

3. [TEST] Show a clear success message after contact form submission
   - Type: suggestion
   - Source: user
   - Summary: [TEST] Show a clear success message after contact form submission
   - Details: Placeholder user issue added to validate the new tracker workflow
   - Added: 2026-03-14

## For User Review

1. E2E Test Suite and Professional Details Alignment
   - Type: feature/fix
   - Summary: Implemented a comprehensive testing suite and aligned the About page with professional experience.
   - Details:
     - Added Vitest (unit/component) and Playwright (E2E) tests.
     - Fixed strict mode violations and timeouts in `tests/e2e/home.spec.ts`.
     - Created `tests/e2e/about.spec.ts` for full About page coverage.
     - Updated About page content with **Cognizant / Hanover Insurance** experience and skills (Selenium, TestNG, SoapUI).
     - Synchronized `README.md` and `docs/TECH_DOC.md` with these changes.
   - Status: Ready for verification. Execute `npm run test` and `npm run test:e2e` (with server running) to review.
   - Added: 2026-03-14

- None.

## Closed User Issues

1. Remove click-triggered white focus highlight
   - Type: fix
   - Source: migrated from `agent/Issues/UI-issues.md`
   - Summary: Fixed the click-triggered white highlighted focus box by standardizing focus styles.
   - Details: User confirmed the shared focus-style update and the issue was closed in the legacy tracker.
   - Added: 2026-03-14

2. Restore scroll-triggered icon animations on home and projects
   - Type: fix
   - Source: migrated from `agent/Issues/UI-issues.md`
   - Summary: Restored scroll-triggered icon animations on home and project sections.
   - Details: User confirmed the viewport-based motion update and the issue was closed in the legacy tracker.
   - Added: 2026-03-14

3. Increase visibility of icon reveal animations
   - Type: enhancement
   - Source: migrated from `agent/Issues/UI-issues.md`
   - Summary: Increased scroll-animation visibility for icon reveal behavior.
   - Details: User confirmed the stronger reveal behavior and the issue was closed in the legacy tracker.
   - Added: 2026-03-14

4. Extend reveal animations to full cards
   - Type: enhancement
   - Source: migrated from `agent/Issues/UI-issues.md`
   - Summary: Extended the scroll animation to full cards instead of icons only.
   - Details: User confirmed the broader card animation behavior and the issue was closed in the legacy tracker.
   - Added: 2026-03-14

5. Restore the global animated background
   - Type: fix
   - Source: migrated from `agent/Issues/UI-issues.md`
   - Summary: Restored the global animated background across all pages with the enhanced shape system.
   - Details: User confirmed the background restoration and the issue was closed in the legacy tracker.
   - Added: 2026-03-14

6. Normalize blog and top-section spacing
   - Type: fix
   - Source: migrated from `agent/Issues/UI-issues.md`
   - Summary: Fixed the extra blog-page spacing before cards and normalized top spacing across pages.
   - Details: This included removing extra top padding before the blog card grid and aligning top hero spacing in About, Contact, and Resume with the Projects layout. User confirmed the result.
   - Added: 2026-03-14

7. Improve light-mode animated background visibility
   - Type: fix
   - Source: migrated from `agent/Issues/UI-issues.md`
   - Summary: Fixed light-mode animated background visibility.
   - Details: This included stronger light-theme contrast tokens and theme-aware grid and dot colors. User confirmed the result.
   - Added: 2026-03-14

8. Refine background motion speed and shape mix
   - Type: enhancement
   - Source: migrated from `agent/Issues/UI-issues.md`
   - Summary: Updated the global background motion speed and shape mix.
   - Details: This included fewer filled orbs, faster motion, dedicated hollow-circle layers, and a dotted texture replacement for the old grid-line layer. User confirmed the final stabilized version.
   - Added: 2026-03-14
