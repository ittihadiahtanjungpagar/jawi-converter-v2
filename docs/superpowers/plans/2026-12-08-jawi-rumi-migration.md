# Jawi → Rumi Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the small `REVERSE`-based Jawi → Rumi engine in `jawi-converter.html` with an offline hybrid engine backed by the 66,667-pair `rumijawi.tsv` dictionary, DBP/MUIP priority, affix splitting, and rule fallback, without changing Rumi → Jawi or the UI.

**Architecture:** Build time generates a normalized, ordered Jawi→Rumi map and embeds it as gzip-base64 in the single HTML file. Runtime inflates it with `DecompressionStream`, then resolves exact lookup, affix split, then rule-based fallback. Node tests read a generated test fixture so no browser API is needed.

**Tech Stack:** Single-file vanilla HTML/JS, Node generator/tests, `zlib` at build/test, browser `DecompressionStream` at runtime.

**Spec:** `docs/superpowers/specs/2026-12-08-jawi-rumi-migration-design.md`

## Global Constraints

- Offline: no `fetch`, no network API, no external runtime file.
- Keep `jawi-converter.html` one file.
- Do not use `C:\Users\SufiGamerZ\Desktop\Webapps\Sajejer\jawi-converter (5).html`.
- Keep Rumi → Jawi engine (`convertWord`, `convert`, `EXC_RJ`, `KAEDAH`, Rumi→Jawi tables), UI IDs, keyboard, theme, navigation, and `OPTIONS` unchanged.
- Priority: `DBP > MUIP > original`; all Jawi variants from cache and TSV are reverse keys.
- Source labels: `[peraturan]` or `[tekaan]`; `perlu semak` is status, not source label.
- `normalizeJawi()` stays untouched; use `normalizeJawiRumi()`.
- Verification uses direct `node` commands, not `npm run`.

## Review Focus

- Normalization: `ك→ک`, `گ/ڬ→ݢ`, `ى→ي`, hamzah variants, ZWNJ/ZWJ must not crash or lose lookup. Test: Task 3 `نورمال`.
- Ambiguity: `سمبيلن` must keep both `sambilan` and `sembilan`, ordered by DBP priority. Test: Task 1.
- Affix boundary: `دابادي` must split `د` + `ابادي` only because the stem exists in jrmap. Test: Task 3.
- Hamzah homographs: `عابد` and `عبيد` both resolve `abid`. Test: Task 2/3.
- Hidden coupling: changing Jawi→Rumi must not alter Rumi→Jawi, `KNOWN`, `JAWI_KEYS`, practice checks, or in-page tests. Test: Task 5 `node tools/test-jawi.js`, `node tools/audit/regresi-rj.js`.

---

### Task 1: Acceptance tests for Jawi → Rumi

**Files:**
- Create: `tools/test-jawi-rumi.js`
- Modify: none

**Interfaces:**
- Consumes: future `jrmap` test fixture and exported Jawi→Rumi functions from Task 3.
- Produces: RED tests with exact expected values from the spec.

- [ ] **Step 1: Write failing test file**

```js
const KES = [
  ['ڤولاو', 'pulau'],
  ['تولق', 'tolak'],
  ['کلينيک', 'klinik'],
  ['ساودارا', 'saudara'],
  ['سمبيلن', 'sambilan', 'sembilan'],
  ['عابد', 'abid'],
  ['عبيد', 'abid'],
  ['دابادي', 'di', 'abadi']
];
// assert first candidate, and for multi-candidate cases assert both present.
```

- [ ] **Step 2: Run**

Run: `node tools/test-jawi-rumi.js`
Expected: FAIL because module/functions do not exist.

- [ ] **Step 3: Commit**

`git add tools/test-jawi-rumi.js` — commit `test: Jawi→Rumi acceptance RED`.

---

### Task 2: Build jrmap generator and embedded data

**Files:**
- Create: `tools/build-jrmap.js`
- Create: `tools/jrmap-node.json` (test fixture, not shipped in HTML)
- Modify: `jawi-converter.html` (insert `JRMAP_GZIP` string constant in the Jawi→Rumi section)
- Modify: `.github/workflows/test.yml` — size limit `1500000`

**Interfaces:**
- Consumes: `rumijawi.tsv`, `tools/audit/rumijawi-cache.json`, `tools/audit/rumijawi-report.json`.
- Produces: `JRMAP_GZIP` string; `tools/jrmap-node.json` with `{ count, pairs }` where `pairs` is `[jawi, [rumi,...]]`.

- [ ] **Step 1: Write generator**

`node tools/build-jrmap.js`:
  - parse TSV lines with tab split;
  - normalize Jawi with the Task 3 rules mirrored in the generator;
  - for each Rumi, collect Jawi keys from TSV + `cache[rumi].dbp` + `cache[rumi].muip`;
  - order Rumi candidates by DBP → MUIP → original;
  - emit compact `jawi|rumi1,rumi2` lines;
  - `zlib.gzipSync(..., {level:9}).toString('base64')`;
  - write `tools/jrmap-node.json` and a `JRMAP_GZIP` assignment into the HTML at a fixed marker.

- [ ] **Step 2: Verify generated data**

Run: `node tools/build-jrmap.js`
Expected: prints `pairs=66667 uniqJawi>=64000 gzipBase64~601000`; `tools/jrmap-node.json` exists.

- [ ] **Step 3: Verify acceptance entries in fixture**

Run: `node -e "const m=require('./tools/jrmap-node.json'); console.log(m.pairs.filter(p=>['ڤولاو','تولق','کلينيک','ساودارا','سمبيلن','عابد','عبيد'].includes(p[0])))"`
Expected: all present; `سمبيلن` has both `sambilan` and `sembilan`.

- [ ] **Step 4: Commit**

Commit `build: jrmap dari rumijawi.tsv + cache`.

---

### Task 3: Runtime hybrid engine (pure functions)

**Files:**
- Modify: `jawi-converter.html` — replace `REVERSE`/`cariTerbalik`/`tukarJawiKeRumi` block with `JR_*` constants and pure functions:
  - `normalizeJawiRumi(s)`
  - `jawiRumiCari(token, jrmap)`
  - `tukarJawiRumi(text, jrmap)`
- Modify: `tools/test-jawi-rumi.js` — load those functions via `new Function` with `jrmap` from fixture.
- Modify: `tools/snapshot-rj.js`, `tools/test-jawi.js`, `tools/ui-smoke.html` — update old `tukarJawiKeRumi` references to new name.

**Interfaces:**
- Consumes: `JRMAP_GZIP` (Task 2), `tools/jrmap-node.json`.
- Produces: `jawiRumiCari(token, jrmap) -> {rumi, alternatif, status, sumber}`; `tukarJawiRumi(text, jrmap) -> {teks, alternatif, anggaran, perkataan}`.

- [ ] **Step 1: Run RED**

Run: `node tools/test-jawi-rumi.js`
Expected: still FAIL until functions exported.

- [ ] **Step 2: Implement `normalizeJawiRumi`**

Map `ك→ک`, `گ/ڬ→ݢ`, `ى→ي`, `أإؤئ→ء`, remove ZWNJ/ZWJ. Keep punctuation handling in tokenizer. Add test `نورمال` for `كلمېنیک` and ZWNJ input.

- [ ] **Step 3: Implement lookup and affix split**

Exact `jrmap[key]` first; then JR prefixes `د`, `مڠ`, `بر`, `ڤڠ`, `ڤم`, `من` and suffixes `له`, `کن`, `ان`, `ڽ`; every fragment must exist in `jrmap`. Test `دابادي`.

- [ ] **Step 4: Implement rule fallback**

Token-to-Rumi skeleton with vowel rules, diftong `ai/au/oi`, hamzah, qaf vs kaf, ta marbutah. Mark `sumber:'tekaan'`, status `perlu semak`. Test OOV returns non-empty and flagged.

- [ ] **Step 5: Run GREEN**

Run: `node tools/test-jawi-rumi.js`
Expected: acceptance + normalization + ambiguity + affix + OOV PASS.

- [ ] **Step 6: Commit**

Commit `feat: enjin hibrid Jawi→Rumi`.

---

### Task 4: Async loader and UI integration

**Files:**
- Modify: `jawi-converter.html` — `initJrmap()`, `paparJawiRumi()`, event wiring.
- Do not change IDs/CSS classes.

**Interfaces:**
- Consumes: `JRMAP_GZIP`, `jawiRumiCari`, `tukarJawiRumi`.
- Produces: global `jrmapReady` promise; UI output.

- [ ] **Step 1: Write failing browser-visible test**

In `tools/ui-smoke.spec.js`, assert output for `ڤولاو` is `pulau` after load. Run `node tools/ui-smoke` via Playwright config? Use direct `npx playwright test` because no npm script for single test.

Expected: FAIL before loader.

- [ ] **Step 2: Implement `initJrmap()`**

`Uint8Array.from(atob(JRMAP_GZIP), c=>c.charCodeAt(0))`, `new DecompressionStream('gzip')`, `Response` stream `arrayBuffer`, `TextDecoder`, split lines into Map. Set global `JRMAP`. On failure, fallback to `TESTS`/`EXCEPTIONS` map and set status `perlu semak`.

- [ ] **Step 3: Implement UI readiness**

`paparJawiRumi()` calls `jrmapReady.then(...)`; before ready show placeholder teks `Memuat kamus…` in `#jawiRumiKeluaran`. Keep `<details class="jawi-rumi-alt">` with all candidates.

- [ ] **Step 4: Verify**

Run: `npx playwright test`
Expected: `12 passed`; new test passes.

- [ ] **Step 5: Commit**

Commit `ui: integrasi jrmap async`.

---

### Task 5: Docs, size, full verification, report

**Files:**
- Modify: `jawiconverter.md`, `DESIGN.md`, `CHANGELOG.md`
- Create: `docs/superpowers/specs/2026-12-08-jawi-rumi-migration-laporan.md`

- [ ] **Step 1: Update docs**
  Sumber kamus, priority DBP/MUIP, batasan rule fallback, saiz baru, had CI.

- [ ] **Step 2: Run direct verification**

```
node tools/test-jawi.js
node tools/test-jawi-rumi.js
node tools/audit/test-alat.js
node tools/audit/regresi-rj.js
node tools/check-ids.js
npx playwright test
```
Expected: all pass; REGRESI `tukar=0 keys=0 review=0`.

- [ ] **Step 3: Offline and size check**
  `grep` 0 `src="http|href="http|@import|url(http`; file size < `1500000`.

- [ ] **Step 4: Write final report**
  Fail diubah, bilangan entri jrmap, keputusan paparan alternatif, hasil ujian, batasan.

- [ ] **Step 5: Commit**

Commit `docs: laporan migrasi Jawi→Rumi`.
