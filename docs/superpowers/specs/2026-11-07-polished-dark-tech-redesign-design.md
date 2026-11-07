# Polished Dark-Tech Portfolio Redesign

## Intent

Modernize the full QA-engineer portfolio for recruiters and prospective clients. Preserve all existing routes, copy, form behavior, metadata, and downloadable resumes while making the presentation feel deliberate, technical, and premium.

## Goals

- Use a unified deep-charcoal theme with one electric-blue accent.
- Replace the current purple/teal visual language with quieter borders, refined surfaces, and a more structured background.
- Improve hierarchy, responsive composition, interactive feedback, and accessibility without altering navigation labels, route slugs, or contact fields.
- Review the live local site after each completed increment.

## Non-goals

- No content rewrite, route restructuring, backend/API change, new third-party UI dependency, or logo replacement.

## Approaches considered

1. Token-only reskin: low risk but leaves the existing card-heavy composition unchanged.
2. Targeted evolution: refresh tokens, typography, shared chrome, and page compositions while retaining all data and flows. **Chosen** for the strongest visual improvement without SEO or behavior risk.
3. Full information-architecture rebuild: not justified because existing routes and content already support the conversion path.

## Design decisions

- Palette: carbon/ink neutrals with blue as the sole accent; no multi-color gradients or decorative status dots.
- Typography: retain the installed Next font setup initially, but remove serif display usage in favor of the existing sans stack for a technical voice.
- Material: consistent 16px surface radii, thin blue-gray borders, subdued shadows, and restrained hover lift.
- Motion: retain existing reveal and menu motion, with reduced-motion behavior preserved.
- Delivery: native incremental implementation, with a live localhost review after each self-contained UI slice.

## Constraints

- Preserve semantic headings, focus indicators, keyboard navigation, contrast, `prefers-reduced-motion`, contact validation/rate limiting, public routes, and SEO metadata.
- Do not overwrite the existing uncommitted user changes in the working tree.
