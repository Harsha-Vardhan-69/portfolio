# Agent Workflow

Read `AGENTS.md`, this workflow, and the selected role playbook before starting.

| Task | Required route |
| --- | --- |
| UI feature or page change | Build → QA → UI/UX |
| Route, API, or behavior change | Build → QA |
| User-visible bug | QA reproduces → Build fixes → QA verifies; add UI/UX for visual defects |
| Dependency, tooling, or configuration change | Maintenance → QA only when runtime behavior changes |
| Visual, responsive, or accessibility review | UI/UX → Build for approved fixes → QA verifies behavior |

Use the smallest route that covers the requested outcome. Each handoff includes the completed task brief, verification evidence, and unresolved risks. The requester approves decisions that change public copy, production settings, external services, or dependencies beyond a targeted update.
