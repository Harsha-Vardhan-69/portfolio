# Agent Entry Point

Start here before making changes.

## Read Order

1. `agent/framework.md`
2. `agent/user-issues.md`
3. `agent/work-status.md`
4. `agent/changelog.md`

## Purpose

- `agent/` contains local workflow context, decisions, and progress history.
- It explains what has already been changed and what is currently in focus.
- It is intentionally ignored from Git commits.

## Execution Notes

- Check `agent/user-issues.md` first for open issues and items in `For User Review`.
- Ask me which open item to work on before starting, unless I already identified the target issue.
- Move entries between `Open User Issues`, `For User Review`, and `Closed User Issues` as work progresses and after user confirmation.
- Align code changes with active status in `agent/work-status.md`.
- Log major workflow updates in `agent/changelog.md`.
- Keep `README.md` and `docs/TECH_DOC.md` aligned with implementation.
- **Pull Requests**: Use clear imperative commit messages and include what changed, why, impacted routes, and local verification steps.
- If nothing above is pending, ask for end-of-day handoff (commit/push after user review) per `agent/done-for-day.md`.
