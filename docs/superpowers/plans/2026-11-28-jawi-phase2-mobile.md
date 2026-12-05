# Jawi Phase 2 Mobile Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add offline practice mode, a phone-friendly Jawi keypad, and best-effort Jawi→Rumi lookup to the single HTML file shared through WhatsApp.

**Architecture:** Add two collapsed `<details>` panels in `<main>` and one keypad row inside practice. Reuse existing engine tables (`TESTS`, `EXCEPTIONS`, `CONS`, `DIGRAPH`) without changing forward conversion. All new logic lives in the page IIFE; UI smoke tests drive the real DOM.

**Tech Stack:** Plain HTML/CSS/JavaScript in one file, no dependencies, `localStorage`, no network.

**Spec:** `docs/superpowers/specs/2026-11-28-jawi-phase2-mobile-design.md`

## Global Constraints

- Deliverable stays `jawiconverterv2\jawi-converter.html`; Desktop original untouched.
- One HTML file, offline, no CDN/`http`, no new external files in the deliverable.
- Keep Node `720/720`, page `709/709`, UI smoke `21/21` before adding new checks.
- Do not run `build.js`.
- No git repo: checkpoint copies in `tools/checkpoints/`, ledger in `.superpowers\sdd\jawi-phase2-mobile\progress.md`.
- Malay UI copy; phone-first: ≥44px touch targets, ≥16px input, no horizontal overflow at 360px.

## Review Focus

- Main-panel toggles changed: practice must still grade against fixed reference options — Task 1 smoke `skor kekal walaupun suis ditogol`.
- Jawi glyph variants `ك`/`ک`, `ڬ`/`ݢ`, ZWNJ: answer must be normalized, not marked wrong — Task 1 smoke `jawapan varian diterima`.
- Keypad must cover every glyph in the question pool; otherwise many questions untypeable — Task 2 smoke `papan kekunci meliputi semua aksara soalan`.
- Cursor insertion and backspace in practice input — Task 2 smoke `papan kekunci menyisip pada kursor`.
- Ambiguous `سنة` and multi-word `بسم الله` reverse lookups — Task 3 smoke tests with those exact strings.

---

### Task 1: Practice mode core

**Files:**
- Modify: `jawiconverterv2\jawi-converter.html` — new panel markup after `controls`, CSS, new state and helpers.
- Modify: `tools\ui-smoke.html` — two new checks.
- Create ledger workspace/progress.md.

**Interfaces:**
- Consumes: `TESTS`, `convertWord(raw, opts)`, `OPTIONS`, `esc()`, `$()`.
- Produces: `PRACTICE = { order: number[], index: number, correct: number, best: number }`; `normalizeJawi(s: string): string`; `mulakanLatihan(): void`; `semakJawapan(): void`.

- [ ] **Step 1: Create ledger with identity and pre-flight**

Create `.superpowers\sdd\jawi-phase2-mobile\progress.md` with first line naming this plan, and record: Task 1 produces `PRACTICE`/`normalizeJawi`; Task 2 consumes `PRACTICE` and `#latihJawab`; Task 3 consumes only `TESTS`/`EXCEPTIONS`. No conflict.

- [ ] **Step 2: Add failing smoke checks**

Open `<details id="latih">` in `tools\ui-smoke.html`. Add checks:
  - `skor kekal walaupun suis ditogol`: uncheck `#optAffix`, start practice, answer first question with the reference Jawi from `TESTS`, click `#latihSemak`, assert `#latihSkor` shows `1 / 10`; restore toggle.
  - `jawapan varian diterima`: type Jawi with `ك` and a ZWNJ instead of `ک`, click Semak, assert result is correct. Use a literal fixture from `TESTS`, not a computed conversion.

- [ ] **Step 3: Run smoke test to verify RED**

Reload `tools\ui-smoke.html`.
Expected: both new checks FAIL because `#latih` / `#latihSemak` do not exist.

- [ ] **Step 4: Add practice panel markup and CSS**

Add `<details class="panel" id="latih">` after controls with: `#latihSoal`, `#latihJawab` (textarea ≥16px), `#latihSemak`, `#latihLangkau`, `#latihMula`, `#latihSkor`, and a live region. Closed by default. Style buttons to ≥44px on coarse pointers.

- [ ] **Step 5: Implement practice core**

`normalizeJawi(s)` removes whitespace/ZWNJ/ZWJ and maps U+0643→U+06A9, U+06AC→U+0762.
`mulakanLatihan()` picks 10 unique random indices from `TESTS`, resets `index`/`correct`, renders `Soalan n / 10`.
`semakJawapan()` compares normalized input with normalized `convertWord(TESTS[order[index]][0], REF_OPTIONS).text`, where `REF_OPTIONS = { affix:true, hamzah:true, qaf:true, digits:false }`; shows result, correct spelling, increments `correct`, advances index, stores best in `jawi-practice-best` with `try/catch`.
`#latihLangkau` advances without scoring; `#latihMula` restarts; after 10 items show final score.

- [ ] **Step 6: Run smoke and full suites**

Reload smoke → new checks PASS; `node tools\test-jawi.js` → `720/720`; page `709/709`; 0 console errors.

- [ ] **Step 7: Checkpoint**

Copy file to `tools\checkpoints\10-fasa2.html`; ledger Task 1 complete with test evidence.

### Task 2: Jawi keypad

**Files:**
- Modify: `jawiconverterv2\jawi-converter.html` — `#latihPapan` markup, CSS, `tulisJawi(ch)`.
- Modify: `tools\ui-smoke.html` — two new checks.

**Interfaces:**
- Consumes: `PRACTICE`, `#latihJawab`, all glyphs from `TESTS`/`EXCEPTIONS`.
- Produces: `tulisJawi(ch: string): void`; keypad buttons `[data-jawi]` and `[data-backspace]`.

- [ ] **Step 1: Add failing smoke checks**
  - `papan kekunci menyisip pada kursor`: place caret in `#latihJawab`, click a `[data-jawi]` button, assert glyph inserted at caret; click `[data-backspace]`, assert one glyph removed.
  - `papan kekunci meliputi semua aksara soalan`: assert the union of glyphs used by all `TESTS` answers is a subset of `[data-jawi]` values.

- [ ] **Step 2: Run smoke test to verify RED**
Expected: both FAIL because `#latihPapan` has no buttons.

- [ ] **Step 3: Build keypad from data**

Compute `JAWI_KEYS` once from the set of characters in every `TESTS` answer plus `EXCEPTIONS` values, plus `٢` and `، ؟`. Render buttons with `data-jawi` in three rows; add `⌫` with `data-backspace`. Hide by default on fine pointers; show on coarse pointers or via a `Papan kekunci Jawi` toggle.

- [ ] **Step 4: Implement `tulisJawi(ch)`**

If `ch === null`, delete the character before `selectionStart`; else insert `ch` at `selectionStart`/`selectionEnd`, restore caret, call `input.focus()`. Wire `[data-jawi]` and `[data-backspace]` clicks.

- [ ] **Step 5: Run smoke and suites**
Expected: 4 new checks pass; Node `720/720`; page `709/709`; 360px no overflow.

- [ ] **Step 6: Checkpoint**
Copy to `tools\checkpoints\10-fasa2.html`; ledger Task 2 complete.

### Task 3: Jawi→Rumi lookup

**Files:**
- Modify: `jawiconverterv2\jawi-converter.html` — `#jawiRumi` panel, `REVERSE`, `tukarJawiKeRumi(text)`.
- Modify: `tools\ui-smoke.html` — three new checks.

**Interfaces:**
- Consumes: `TESTS`, `EXCEPTIONS`, `normalizeJawi()`.
- Produces: `REVERSE: Record<string, string[]>`; `tukarJawiKeRumi(text: string): { teks: string, anggaran: boolean }`.

- [ ] **Step 1: Add failing smoke checks**
  - `songsang padanan tepat`: set `#jawiRumiMasukan` to `سلامت`, click `#jawiRumiButang`, assert `#jawiRumiKeluaran` contains `selamat` and not `anggaran`.
  - `songsang frasa`: input `بسم الله`, assert output contains `bismillah`.
  - `songsang anggaran`: input `سنة`, assert output contains `sunnah`, label `anggaran` present, and `sunat` listed as alternative.

- [ ] **Step 2: Run smoke test to verify RED**
Expected: three FAIL because `#jawiRumi` panel does not exist.

- [ ] **Step 3: Build reverse map**

For each `[rumi, jawi]` in `TESTS` and each `EXCEPTIONS` key, push `rumi` into `REVERSE[normalizeJawi(jawi)]` if not duplicate. Preserve insertion order.

- [ ] **Step 4: Implement `tukarJawiKeRumi(text)`**

Try longest phrase match (up to four tokens) against `REVERSE` keys first. For each remaining token: exact lookup; then strip known Jawi suffixes `ڽ`, `ن`, `اکن` or prefixes `بر`, `د`, `ڤم`, `من` and retry with `anggaran = true`; unresolved tokens become `?`. Map punctuation `، ؛ ؟` back to `, ; ?`. Primary Rumi = first entry in the list; alternatives shown in a nested `<details>`. Return `{ teks, anggaran }`.

- [ ] **Step 5: Wire UI and run suites**
Render output to `#jawiRumiKeluaran`; add label when `anggaran`. Run smoke (all checks pass), Node `720/720`, page `709/709`, 0 console errors, 360px no overflow.

- [ ] **Step 6: Checkpoint**
Copy to `tools\checkpoints\10-fasa2.html`; ledger Task 3 complete.

### Task 4: Records and final verification

**Files:**
- Modify: `jawiconverter.md`, ledger, `tools\checkpoints\10-fasa2.html`.

- [ ] **Step 1: Verify final artifacts**
Run `node tools\test-jawi.js` → `720/720`; page `709/709`; smoke → all pass; grep `src="http|href="http|@import|url\(http` → 0; size < 307,200 bytes; 360px no overflow; card and practice keyboard usable.

- [ ] **Step 2: Update docs**
Add phase-2 features to section 9 and log; update test counts and size; record deferred PWA reason.

- [ ] **Step 3: Checkpoint and handoff**
Final copy to `10-fasa2.html`; ledger final line; report to user.

## Execution Handoff

User chose Native execution earlier. Ask once to confirm this plan, then use `superpowers:executing-plans`.
