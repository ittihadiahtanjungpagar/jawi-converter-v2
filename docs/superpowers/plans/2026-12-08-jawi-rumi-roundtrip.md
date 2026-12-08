# Round-trip test Rumi → Jawi → Rumi Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a diagnostic round-trip section to `tools/test-jawi.js` that feeds Rumi→Jawi engine output into the Jawi→Rumi engine and reports candidate coverage, without changing any production code.

**Architecture:** The harness already compiles the Rumi→Jawi engine (`convertWord`) and exposes the Jawi→Rumi engine (`reverseMod.tukarJawiRumi`) plus the fixture map. Add one loop over `TESTS` after the existing JawiRumi block; no new file, no new engine extraction, no CI change.

**Tech Stack:** Node.js, existing `tools/test-jawi.js` harness, `tools/jrmap-node.json` fixture.

**Spec:** `docs/superpowers/specs/2026-12-08-jawi-rumi-roundtrip-design.md`

## Global Constraints

- Test only. Do not modify `jawi-converter.html`, `tools/jrmap-node.json`, UI, docs other than the design/plan, or CI.
- Verification uses direct `node` commands, not `npm run`.
- Diagnostic only: do not set `process.exitCode` from the new section.
- Pass criterion: original Rumi appears in `[r.teks].concat(r.alternatif || [])`.

## Review Focus

- Expected baseline: 658/691 (95.2%). If the number differs, the engine or fixture changed; investigate before claiming success.
- Known failures are OOV proper nouns and `مڠ` prefixed words; must be reported, not hidden.
- `exitCode` must stay 0 even with failures — CI must remain green.
- No production diff: `git diff jawi-converter.html` must be empty.
- Output must include `Bulatan: N/691` and at most 8 failure examples.

---

### Task 1: Diagnostic round-trip section

**Files:**
- Modify: `tools/test-jawi.js` (after the existing JawiRumi block, near line 322)

**Interfaces:**
- Consumes: `TESTS` (array of `[rumi, jawi]`), `convertWord(rumi, OPTIONS).text`, `reverseMod.tukarJawiRumi(jawi, jrFixture)`, `jrFixture` (`Map`).
- Produces: console lines `Bulatan: N/691` + up to 8 `rumi -> jawi -> teks [alternatif]` examples; no exports.

- [ ] **Step 1: Write the section**

Add after `if (revFail.length) console.log(revFail.slice(0, 8).join('\n'));`:

```js
let bulatPass = 0;
const bulatFail = [];
for (const [rumi] of TESTS) {
  const jawi = convertWord(rumi, OPTIONS).text;
  const r = reverseMod.tukarJawiRumi(jawi, jrFixture);
  const semua = [r.teks].concat(r.alternatif || []);
  if (semua.indexOf(rumi) >= 0) bulatPass++;
  else bulatFail.push(rumi + ' -> ' + jawi + ' -> ' + r.teks +
    ' [' + (r.alternatif || []).join('|') + ']');
}
console.log('Bulatan: ' + bulatPass + '/' + TESTS.length);
if (bulatFail.length) console.log(bulatFail.slice(0, 8).join('\n'));
```

- [ ] **Step 2: Run and verify diagnostic**

Run: `node tools/test-jawi.js`
Expected: EXIT 0; `Bulatan: 658/691`; 8 failure lines beginning `muhammad -> محمد -> mhmd []`; all other existing counts unchanged.

- [ ] **Step 3: Verify no production diff**

Run: `git diff --name-only`
Expected: only `tools/test-jawi.js` and the design/plan docs.

- [ ] **Step 4: Commit**

```bash
git add tools/test-jawi.js docs/superpowers/specs/2026-12-08-jawi-rumi-roundtrip-design.md docs/superpowers/plans/2026-12-08-jawi-rumi-roundtrip.md
git commit -m "test: round-trip Rumi→Jawi→Rumi sebagai diagnostik"
```
