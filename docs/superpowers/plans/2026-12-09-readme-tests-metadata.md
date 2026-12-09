# README, Test Reporting, and Metadata Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make README understandable and current, and ensure reverse/round-trip test failures and metadata drift fail verification.

**Architecture:** Keep app unchanged. Use `package.json` as version authority, one Node checker for docs metadata, existing test runner for conversion tests, and call both through `npm test`/CI.

**Tech Stack:** Node.js built-ins, existing npm scripts, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-09-readme-tests-metadata-design.md`

## Global Constraints

- `jawi-converter.html` remains unchanged and offline.
- No dependencies added.
- Malay README uses straightforward language and describes current app behavior only.
- Reverse results may use listed alternatives; exact round-trip is not required when accepted alternative includes source.

## Review Focus

- README version differs from package: checker must fail.
- Damaged Unicode replacement character appears in README/CHANGELOG: checker must fail.
- Reverse lookup misses source and alternatives: `npm test` must fail.
- Round-trip loses source: `npm test` must fail.
- Valid alternative reverse spelling: test must pass.

---

### Task 1: Make reverse and round-trip diagnostics gate the test run

**Files:**
- Modify: `tools/test-jawi.js:312-337`

**Interfaces:** Existing reverse and round-trip loops produce `revFail` and `bulatFail` arrays.

- [ ] **Step 1: Add failing-run coverage**

Add focused assertions in `tools/test-jawi.js` for summary gate logic: non-empty reverse failures and non-empty round-trip failures set `process.exitCode = 1`; accepted alternatives do not.

- [ ] **Step 2: Run targeted check and verify failure**

Run: `node tools/test-jawi.js`
Expected before implementation: inject controlled failure through a small exported/pure gate helper test or demonstrate current non-zero mismatch arrays leave exit code unchanged.

- [ ] **Step 3: Implement minimum gate**

Set `process.exitCode = 1` if `revFail.length` or `bulatFail.length`; retain current accepted-candidate logic.

- [ ] **Step 4: Verify engine test**

Run: `npm test`
Expected: reverse `665/691` and round-trip `658/691` show existing limitations and cause non-zero exit. If these are known intentional losses, revise the assertion to test only contractually accepted outcomes before proceeding; do not mask mismatches.

---

### Task 2: Rewrite README against current repo

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Replace stale/garbled content**

Rewrite in plain Malay. Explain offline file delivery, tabs, three practice modes, approximate reverse conversion, device limits, run commands, current release version `1.6.2`, and repo files. Remove outdated `v1.0.x`-only history, stale test counts, inaccurate Safari claims, and replacement characters.

- [ ] **Step 2: Verify references**

Check every command/path against `package.json`, `.github/workflows/test.yml`, and current filesystem. Do not claim a device/browser test without a dated report.

- [ ] **Step 3: Scan encoding**

Run: `node tools/check-docs.js`
Expected after Task 3: README version matches package; no U+FFFD in README or CHANGELOG.

---

### Task 3: Add documentation metadata check

**Files:**
- Create: `tools/check-docs.js`
- Modify: `package.json`
- Modify: `.github/workflows/test.yml`
- Modify: `CHANGELOG.md`

**Interfaces:** Script exits 0 on valid docs; exits 1 and prints concise mismatch on failure.

- [ ] **Step 1: Write checker tests**

Use Node built-ins to test valid/mismatched version and replacement character detection. Keep tests small and assert-based.

- [ ] **Step 2: Verify tests fail before implementation**

Run the focused checker test; expect failing assertions for missing checker behavior.

- [ ] **Step 3: Implement checker**

Read `package.json`, `README.md`, `CHANGELOG.md`. Require README to contain package version and reject U+FFFD in README/CHANGELOG.

- [ ] **Step 4: Wire into npm and CI**

Add `check:docs` npm script. Run engine tests, gate regression test, checker self-test and `npm run check:docs` through `npm test`; CI runs `npm test`.

- [ ] **Step 5: Update Unreleased notes**

Record README refresh and regression-test gate changes.

- [ ] **Step 6: Verify full checks**

Run `npm test`, `npm run check:docs`, `node tools/check-ids.js`, and `npm run test:ui`.
