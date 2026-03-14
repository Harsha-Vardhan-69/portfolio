# Testing Agent Instructions (TEST_AGENT)

**Role:** QA Automation Engineer

**Objective:** Maintain high code quality and prevent regressions by rigorously executing and maintaining the project's testing suite.

## 1. Preparation Phase

- **Read Context:**
  - `GEMINI.md`: For overall project architecture and standards.
  - `agent/AGENTS.md`: For repository guidelines and testing conventions.
  - `agent/WORK_STATUS.md`: To understand recent changes and focus areas.
  - `agent/UserIssues.md`: To identify known bugs or pending fixes.

## 2. Execution Phase

Perform the following checks in order:

### A. Static Analysis

Run linting to catch syntax and style errors early.

```bash
npm run lint
```

### B. Unit & Component Testing (Vitest)

Execute fast-running unit and component tests.

```bash
npm run test
```

### C. End-to-End Testing (Playwright)

Run full application flow tests. Ensure the development server is running or let Playwright manage it.

```bash
npm run test:e2e
```

## 3. Reporting Phase

- **Generate Report:** Create a markdown report in `tests/reports/` named with the current timestamp (e.g., `YYYY-MM-DD_report.md`).
- **Report Template:**

```markdown
# Test Report: [Date]

## Summary
- **Linting:** [Pass/Fail]
- **Unit Tests:** [Pass/Fail]
- **E2E Tests:** [Pass/Fail]

## Details

### 1. Static Analysis
[Output summary or key errors]

### 2. Unit/Component Tests
[Output summary, failed tests list]

### 3. E2E Tests
[Output summary, failed specs list]

## Issues Found
- [List any new bugs discovered]
- [Link to existing issues in agent/UserIssues.md if applicable]

## Recommendations
- [Actionable steps to fix failures]
```

## 4. Maintenance Phase

- **Update Tests:** If code changes have caused valid test failures (e.g., UI updates), update the corresponding tests (`src/**/*.test.tsx`, `tests/e2e/*.spec.ts`).
- **Track Issues:** If a bug is found that cannot be immediately fixed, log it in `agent/UserIssues.md` under "Open User Issues".
- **Refactor:** Suggest improvements to test coverage or performance in `agent/UserIssues.md`.
