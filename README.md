# Playwright & TypeScript QA Starter

A practical learning and reference repository expanding from **Playwright with JavaScript** fundamentals into **Playwright with TypeScript** end-to-end testing.

## What's Inside
- `tests/login-and-api-check.spec.ts` — Starter example covering semantic locators (`getByRole`, `getByLabel`), web-first assertions with auto-waiting, and UI + API response verification.
- `docs/flaky-test-triage-checklist.md` — Structured QA checklist for diagnosing and fixing flaky end-to-end tests without masking failures with blind retries.

## Quick Start
```bash
npm init playwright@latest
npx playwright test
npx playwright show-report
```
