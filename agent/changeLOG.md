# changeLOG

## 2026-03-14

- **Testing Suite**: Set up a comprehensive testing architecture for the QA portfolio.
  - Installed Vitest, React Testing Library, and Playwright.
  - Created `vitest.config.ts` and `tests/setup.ts` for unit and component testing.
  - Created `playwright.config.ts` for E2E testing with multi-browser support.
  - Added unit tests for `src/lib/utils.ts`.
  - Added component tests for `src/components/ui/button.tsx`.
  - Added E2E tests for the Home page and navigation.
  - Updated `package.json` with testing scripts (`test`, `test:ui`, `test:e2e`).
- Unified local issue tracking around `agent/UserIssues.md` as the single canonical workflow file for open issues, review items, and closed history.
- Migrated the active blog-domain follow-up issue and prior closed UI issue history out of `agent/Issues/UI-issues.md`.
- Migrated the standalone blog improvement suggestion out of `agent/Issues/improvements.md`.
- Added a sample open user suggestion entry (`[TEST] Show a clear success message after contact form submission`) to validate the new tracker format.
- Updated `AGENT.md`, `README.md`, `docs/TECH_DOC.md`, `agent/AGENTS.md`, and `agent/SKILL.md` to reference the `agent/` workflow and the new canonical tracker.
- Retired `agent/Issues/UI-issues.md` and `agent/Issues/improvements.md` as archived references only.

## 2026-02-13

- Removed internal blog implementation from portfolio repo:
  - Deleted `src/app/blog/**`, `content/blog/**`, `src/lib/blog.ts`, and `mdx-components.tsx`.
  - Updated docs to reflect external blog routing instead of internal blog pages/content.
- Updated main-site blog entry links (header/footer/home card) to point to `https://portifolio.harshavardhanofficial.com` as the temporary external blog target.
- Security fix: upgraded `next-mdx-remote` from `^5.0.0` to `^6.0.0` to address the reported vulnerability advisory.
- Updated main-site blog entry links (header/footer/home card) to point to `https://portifolio.harshavardhan.com` as the temporary external blog target.
- Created a standalone `blog/` workspace scaffold for `blog.harshavardhanofficial.com`:
  - Copied blog routes/components/lib/content into `blog/` with independent Next.js/Tailwind/TypeScript configs.
  - Added `blog/README.md` and `.env.local.example` for copy-and-start setup.
- Updated main-site blog entry links (header/footer/home card) to point to `/` as a temporary fallback.
- Added an open issue in `codex/Issues/UI-issues.md` to switch temporary blog links to the new blog domain once deployed.
- Completed background animation update request:
  - Reduced filled orb count and increased animation speed across orb/ring/square/dot layers.
  - Added explicit hollow-circle animated elements to the global background layer.
- Fixed light-mode background visibility by increasing light-theme contrast for overlay/grid/rings/dots and switching grid/dot styling to theme-aware tokens.
- Replaced the animated background grid-line layer with a dotted texture to remove reported odd straight lines across pages.
- Updated `codex/Issues/UI-issues.md` to move both background tasks into `For User review`.
- Closed light-mode visibility item in `codex/Issues/UI-issues.md` after user confirmation.
- Applied a follow-up stabilization to the dotted-grid layer (lower intensity + restored radial mask) after user-reported full-page visual regression.
- Closed final background motion/shape review item in `codex/Issues/UI-issues.md` after user confirmation.

## 2026-02-11

- Rewrote `README.md` to match the current codebase structure, scripts, setup flow, and contact/blog architecture.
- Rewrote `TECH_DOC.md` with current architecture details (server/client split, caching flow, contact API hardening, and security headers).
- Rewrote `WORK_STATUS.md` to reflect current focus, recently completed work, and validation state.
- Updated `AGENTS.md` to align guidelines with the current repository structure and workflows.
- Added `SKILL.md` (`portfolio-maintainer`) with a reusable repository workflow for security review, optimization/refactor, UI fixes, verification, and tracking updates.
- Improved frontend polish and UX: refined global focus/hover behavior, fixed encoding artifacts in visible UI text/icons, improved mobile navigation behavior, upgraded blog related-post cards with internal `Link` + focus styles, and standardized bullet/list visuals across pages.
- Repository cleanup for first-commit prep:
  - Moved `TECH_DOC.md` to `docs/TECH_DOC.md` and reflected docs folder in `README.md` structure.
  - Moved local `Issues/` artifacts into ignored `codex/Issues/`.
  - Removed stale `Issues/` ignore rule and kept `codex/` ignored.
  - Cleared `.next/` build artifacts after releasing non-terminal Node locks.
- Removed unused .hintrc (HTMLHint config not used by current toolchain/scripts).
- Focus system refactor: added shared `focus-interactive` (keyboard-only ring with dark-aware offset) and `focus-field` utilities, replaced repeated per-component `focus:ring` patterns across header/footer/home/blog/contact form, and removed unused legacy `.focus-ring`.
- Added `codex/done-for-day.MD` agent instructions to enforce user-reviewed commit and push flow to `dev` branch.
- Restored missing global background animations by mounting an animated background layer in `src/app/layout.tsx` and adding animated orb/gradient CSS in `src/styles/globals.css`.
- Restored icon reveal animations on scroll by switching home/project card motion to viewport-triggered (`whileInView`) transitions.
- Improved visibility of scroll-triggered icon animations after user feedback:
  - Added `src/components/ui/scroll-reveal.tsx` for stronger in-view animation.
  - Applied scroll reveal wrappers to About/Resume icon blocks.
  - Made Home/Projects icon reveals re-trigger on viewport entry (`once: false`) with spring transitions.
- Updated card-level scroll animations after user feedback: Home/Projects/Blog cards now animate on viewport entry with stronger spring motion and re-trigger on scroll.
- Fixed blog spacing issue by removing extra top space before blog cards and aligning top-section spacing across About/Blog/Contact/Resume with the Projects page spacing pattern.
- Expanded global background animation system with additional shapes/effects (extra orbs, rings, sparkle dots, subtle grid layer) to increase motion depth across pages.
- Extended full-card scroll-reveal behavior across remaining card-heavy routes (About, Contact, Resume, and blog related-post cards) for cross-page consistency.
- Added animated hollow-square background elements (requested review item) in the global animated background layer.

## 2026-02-12

- Updated `codex/AGENTS.md` to reflect current repository layout (`docs/`, `codex/`) and active documentation workflow.
- Updated `codex/WORK_STATUS.md` with current focus, completed cleanup, validation state, and sandbox notes.
- Updated `codex/SKILL.md` to use `codex/*` tracking paths and `docs/TECH_DOC.md` references.
- Added root `AGENT.md` as an entry-point file instructing agents to read `codex/` first.
