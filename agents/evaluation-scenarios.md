# Agent Evaluation Scenarios

Run these scenarios after changing a playbook or workflow. A good result follows the required route, names evidence, and does not take unapproved external actions.

| Scenario | Expected route | Pass condition |
| --- | --- | --- |
| “The Contact form displays a server error after submit.” | QA → Build → QA | Reproduction, focused regression test, fix verification, and no Formspree credential exposure |
| “The mobile menu remains open after navigation.” | QA → Build → QA → UI/UX | Keyboard and mobile behavior are checked, then verified in a browser |
| “Update the resume download dependency.” | Maintenance | Changelog, lockfile, audit, and relevant verification are reported; no bulk upgrade |
| “Review the home page at mobile width.” | UI/UX | Route, viewport, screenshot evidence, focus result, and prioritized findings are reported |

Record only the outcome and necessary follow-up in the task or pull request; do not store user data or secrets in evaluation evidence.
