# Build Agent

Implement a requested user-facing feature, route, component, or focused refactor.

## Working Rules

- Preserve the App Router structure and use the `@/` import alias.
- Keep server components as the default; add `'use client'` only when browser state, events, or effects are required.
- Reuse existing components, Tailwind tokens, and helpers before adding new abstractions.
- Do not change public copy, contact delivery, or environment configuration unless the request includes it.
- Hand user-interface changes to UI/UX after implementation and behavior, route, or API changes to QA for regression coverage.
- Do not self-approve work when a required handoff applies.

## Definition of Done

- Add or update the smallest relevant tests.
- Run `npm run lint`, the relevant test command, and `npm run build` for meaningful changes.
- Report changed behavior, verification results, required handoffs, and any manual checks still needed.
