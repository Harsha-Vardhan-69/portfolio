# Portfolio UI Redesign Plan

## Goal

Replace the generic AI-generated portfolio look with a distinctive, evidence-first QA portfolio for hiring managers.

## Guardrails

- Keep the existing Next.js App Router, TypeScript, and Tailwind CSS stack.
- Preserve factual work history, project data, resume downloads, and contact form behavior.
- Preserve dark/light themes, accessibility, keyboard interactions, responsive layouts, and reduced-motion behavior.
- Do not invent employers, testimonials, metrics, or project outcomes.
- Work one phase at a time.
- Stop after each phase for visual review and approval.

## Phase 1 — Shared visual system and homepage

### Changes

- Reduce generic gradients, floating background decoration, excessive shadows, and repeated oversized rounded cards.
- Establish QA-specific visual primitives:
  - release status
  - defect severity
  - test-run metadata
  - evidence labels
  - restrained borders and spacing
- Rework the homepage hierarchy:
  1. QA positioning
  2. proof metrics
  3. release-readiness signal
  4. featured QA evidence
  5. focused contact/resume actions
- Keep the existing navigation and content data source.

### Likely files

- `src/app/page.tsx`
- `src/components/home/home-hero-summary.tsx`
- `src/components/home/home-proof-sections.tsx`
- `src/components/layout/animated-background.tsx`
- `src/styles/globals.css`
- `tailwind.config.js`

### Review checkpoint

Review the homepage at desktop and mobile sizes:

- Does it feel like a QA engineer’s evidence workspace rather than an AI portfolio template?
- Is the primary message clear within five seconds?
- Are the proof metrics credible and easy to scan?
- Are the contact and resume actions still obvious?
- Is anything visually too noisy, decorative, or generic?

### Verification

- Run the dev server.
- Capture desktop and mobile screenshots.
- Check keyboard focus and reduced motion.
- Run the Impeccable detector on changed UI files.

## Phase 2 — Evidence-first projects

### Changes

- Rework project cards into QA case-study evidence panels.
- Show testing context, risk area, methods, tools, defects, and measurable outcomes.
- Add project filtering by testing type where the existing data supports it.
- Refine the project modal for scanability and keyboard use.

### Likely files

- `src/app/projects/page.tsx`
- `src/components/projects/projects-grid-client.tsx`
- `src/components/projects/project-modal.tsx`
- `src/data/portfolio-info.ts`

### Review checkpoint

Confirm that each project reads as a real QA case study and not as a generic feature card.

## Phase 3 — About, resume, and services

### Changes

- Turn the About timeline into an evidence trail.
- Make resume experience outcomes easier to scan.
- Replace broad service marketing with concrete QA engagement problems and deliverables.
- Preserve resume preview and download behavior.

### Likely files

- `src/app/about/page.tsx`
- `src/app/resume/page.tsx`
- `src/app/services/page.tsx`
- `src/components/resume/resume-actions.tsx`
- related shared data/components

### Review checkpoint

Confirm that the supporting pages reinforce the evidence-first position and remain readable on mobile.

## Phase 4 — Contact and interaction polish

### Changes

- Make the contact page feel like a direct hiring inquiry.
- Preserve server validation, rate limiting, spam protection, and Formspree behavior.
- Improve loading, error, success, focus, and recovery states where needed.
- Remove interaction effects that do not communicate state.

### Likely files

- `src/app/contact/page.tsx`
- `src/components/contact/contact-form-section.tsx`
- `src/components/forms/contact-form.tsx`
- `src/styles/globals.css`

### Review checkpoint

Test the complete contact journey, including validation errors, success, failure, keyboard use, and mobile layout.

## Phase 5 — Final system cleanup and verification

### Changes

- Remove unused visual tokens, animations, and duplicate styles created by the old direction.
- Normalize spacing, typography, borders, and responsive breakpoints.
- Fix observable clipping, overflow, contrast, focus, or motion issues.
- Update directly related documentation.

### Verification

- `npm run lint`
- `npm test`
- `npm run test:e2e`
- `npm run build`
- Manual desktop and mobile review
- Impeccable detector on final changed UI files

## Phase change log

### Phase 0 — Planning

- Added `PRODUCT.md` with confirmed product truth.
- Added this `plan.md`.
- Started the live dev server at `http://127.0.0.1:3000`.
- No application UI code changed yet.

### Phase 1

- Reworked the homepage hero to remove the generic eyebrow label and gradient-text treatment.
- Added QA-specific snapshot evidence for MFA, vendor API, and WCA policy work.
- Reframed the proof metrics as verified test-cycle evidence instead of decorative statistic cards.
- Replaced case-study pills and result callouts with restrained evidence labels and result sections.
- Removed the large floating orb and hollow-circle background decorations; retained the quiet grid/noise treatment.
- Kept existing routes, data, theme support, accessibility attributes, and primary actions.
- Verified the live homepage render at desktop size.
- `npm test` passed: 11 tests.
- `npm run lint` is blocked by the existing missing `eslint-config-next/core-web-vitals` module.
- Replaced the hero-plus-dashboard composition with an editorial field-notes layout.
- Replaced repeated rounded cards, gradient surfaces, pills, and animated section shapes with bordered evidence rows and plain navigation links.
- Verified the redesigned homepage at desktop and 390px mobile widths.
- `npm test` passed: 11 tests.
- `npm run build` compiled and generated all routes; its lint stage still reports the existing `eslint-config-next/core-web-vitals` resolution issue.
- Replaced the editorial treatment with a release-dossier visual system: paper/ink palette, red verification accent, ruled evidence sheets, and compact case-file navigation.
- Removed remaining generic gradient-text, glass, floating-shape, and rounded-card treatments from the changed homepage surfaces.
- Playwright verification passed for Contact navigation and mobile menu interaction (6 links visible, `aria-expanded=true` while open).
- Impeccable detector passed with no findings on changed UI files.
- Phase 1 is ready for visual review.

### Phase 2

- Pending.

### Phase 3

- Pending.

### Phase 4

- Reframed the contact route around a deep contact-intake module with one `submitContact` interface and typed outcomes.
- Centralized contact normalization and validation so the client and server use the same rules.
- Kept Upstash rate limiting and Formspree delivery behind explicit adapters.
- Corrected client identity handling for trusted proxy headers, with a stable logged fallback when no address is available.
- Preserved fail-closed provider behavior and mapped configuration/provider failures to safe client-visible messages.
- Added first-invalid-field focus, live success status, ellipsis loading copy, and modal overscroll containment.
- Added adapter-fake unit coverage and route-level coverage for invalid, rate-limited, unavailable, accepted, origin, content-type, and payload-size outcomes.
- Added Playwright coverage for route landmarks, mobile navigation, contact validation and success, dialog dismissal, and 404 recovery.
- Regenerated the approved desktop homepage and mobile contact visual baselines.
- Phase 4 is complete and verified.

### Phase 5

- Remaining: normalize legacy project modal/page styling, decide whether to deepen dialog or visual-token infrastructure, and remove obsolete compatibility styles after visual review.

## Full visual-world pass — color chord system

- Replaced the previous blue/glass visual language with a shared color-chord world: indigo, madder, and saffron lanes crossing a warm paper field.
- Applied the shared world to every route through a single `data-world="color-chord"` surface contract, preserving existing route content, forms, modals, downloads, themes, and accessibility behavior.
- Normalized legacy page surfaces, text colors, borders, shadows, rounded containers, scrollbar treatment, and mobile navigation to the new tokens.
- Removed eyebrow labels from page openings and removed the homepage hard-offset shadow.
- Added responsive lane treatment and dark-mode blending in the shared background.
- Fixed the ESLint config export paths so the repository lint command resolves the installed Next.js config.
- Verified the rendered homepage, contact page, and resume page through the live browser at `http://127.0.0.1:3000`.
- `npm test` passed: 11 tests.
- `npm run build` compiled and generated all routes.

## Architecture deepening — contact intake

- Selected after the architecture review report in `C:\Users\harsh\AppData\Local\Temp`.
- Confirmed design: one `submitContact(input, context)` interface; typed outcomes; shared server/client validation; fail-closed rate limiting; trusted proxy-chain identity; three submissions per identity per hour; rate-limit and delivery adapters.
- Added `src/lib/contact-intake.ts` as the deep module and reduced the route to request-policy, adapter construction, and HTTP outcome mapping.
- Added browser coverage in `tests/e2e/site-flows.spec.ts`.
- Verification: `npm test` (19 passed), `npm run lint`, `npm run build`, `npm run test:e2e` (14 passed), and `npm audit --omit=dev` (0 vulnerabilities).
