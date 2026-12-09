# README, Test Reporting, and Metadata Design

## Intent

Make project documentation easy for students, teachers, and contributors to understand. Ensure package version matches README and test failures reflect actual reverse-conversion and round-trip results.

## Goals

- Rewrite README from current app behavior, not historical release notes.
- Use `package.json` as sole version source; README checker verifies displayed version.
- Replace damaged UTF-8 text with correct Malay text.
- Make new Jawi→Rumi and round-trip losses fail `npm test`; keep exact, separately reviewed baselines for known lossy cases.
- Run a small metadata checker in CI for version mismatch and Unicode replacement character `U+FFFD`.

## Non-goals

- No conversion-engine changes, spelling-data changes, extra dependencies, or release creation.
- Do not make the inherently approximate reverse conversion require exact recovery where valid alternatives exist; current accepted-alternative behavior remains.

## Approaches

1. Patch current README and add isolated checks. Smallest diff, but leaves outdated claims and section drift.
2. Rewrite README from app and repo state, add one metadata checker, and fix test exit status. Recommended: matches user's request that readers understand current app, without changing app behavior.

## Design

- README sections: what the app does, student use, teacher sharing, feature summary, privacy/offline limits, tests, repo map, current version. Remove stale historical status and unsupported test counts.
- `tools/test-jawi.js`: fail if reverse lookup has no expected candidate or round-trip loses original Rumi. Preserve normalized spelling and listed alternatives as acceptable.
- `tools/check-docs.js`: read `package.json` and `README.md`; assert README current version matches package version and neither README nor CHANGELOG contains `U+FFFD`.
- Add checker to `npm test` and CI workflow.
- Update CHANGELOG Unreleased with these documentation/test improvements.

## Constraints

- Keep single-file offline app unchanged.
- Malay UI terminology; README should use plain Malay and explain technical terms briefly.
- No dependencies added.
- Do not claim physical-device tests or live dictionary audit unless documented evidence exists.
