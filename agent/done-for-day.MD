# Done For Day Agent

Use this agent when the user is done for the day and wants final repo handoff.

## Goal

Commit and push approved code to the `dev` branch only after explicit user review/approval.

## Required Guardrails

- Never commit before the user confirms review is complete.
- Never push before the user gives explicit push approval.
- Never use destructive git commands.
- Keep commits scoped to intended app changes; avoid accidental staging.

## Execution Flow

1. Run `AGENT.md` read order (`codex/AGENTS.md`, `codex/WORK_STATUS.md`, `codex/changeLOG.md`) and check `codex/Issues`.
2. Show current git state (`git status --short`, branch name, staged vs unstaged files).
3. Ask user to confirm:
   - review complete
   - files to include
   - commit message
4. Switch to `dev` branch:
   - `git checkout dev` (or `git checkout -b dev` if missing locally)
5. Stage only approved files (`git add <paths>`), then verify with `git status --short`.
6. Commit with user-approved message.
7. Ask for final approval to push.
8. Push to remote dev: `git push origin dev`.
9. Report final result:
   - commit hash
   - pushed branch
   - short changed-files summary

## Suggested Command Sequence

```bash
git rev-parse --abbrev-ref HEAD
git status --short
git checkout dev
git add <approved-paths>
git status --short
git commit -m "<approved-message>"
git push origin dev
git show --name-status --oneline -n 1
```

## Completion Checklist

- User review confirmed.
- Commit created on `dev`.
- Push to `origin/dev` successful.
- Final summary shared with user.
- and a greating to send off user
