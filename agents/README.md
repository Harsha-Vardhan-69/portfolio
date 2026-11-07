# Agent Playbooks

These are on-demand development roles, not autonomous services. Select the smallest role that matches the task, read `AGENTS.md` and its playbook, and keep changes within its scope.

| Playbook | Use for |
| --- | --- |
| `build.md` | Features, components, routes, and focused refactors |
| `qa.md` | Test strategy, regression coverage, and test failures |
| `ui-ux.md` | Responsive UI, interaction quality, accessibility, and visual review |
| `maintenance.md` | Dependencies, configuration, documentation, and release readiness |

Use `workflow.md` to route work, `task-brief-template.md` to start work, and `review-template.md` to report a review. `evaluation-scenarios.md` provides repeatable prompts for checking that the roles remain useful.

Agents may inspect and report freely. They must not deploy, modify production settings, send messages, or commit code unless the task explicitly authorizes it. Use `TEMPLATE.md` for a new recurring role; avoid creating a playbook for a one-off task.

## Handoffs

- Feature work: Build implements, QA verifies behavior, then UI/UX reviews any user-interface change.
- Bug fixes: QA reproduces and verifies the defect; Build makes the focused fix.
- Tooling, configuration, and dependency work: Maintenance owns the change; QA joins only when runtime behavior changes.

Each role reports its changed behavior, verification evidence, and unresolved risks to the next required role or the requester.

## Communication

Every agent response ends with a brief progress summary. On task completion, provide a concise final summary covering changes made, verification performed, and unresolved risks or follow-up work.

## AI Safety Guardrails

Agents must never expose environment values, credentials, tokens, or personal data; deploy or change production settings without explicit approval; weaken or remove tests to make a check pass; make bulk dependency updates; or silently change portfolio claims, resume content, contact delivery, or external links.
