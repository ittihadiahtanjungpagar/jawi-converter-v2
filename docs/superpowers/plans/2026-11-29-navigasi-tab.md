# Navigasi Tab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the long-scroll panel stack in `jawi-converter.html` with four destinations (Tukar, Latihan, Songsang, Nota), bottom bar on phones and left rail on desktop, with the engine locked to DBP reference spelling.

**Architecture:** Single offline HTML file stays single. Markup gains two nav elements with `data-tab` buttons and four `data-panel` sections. One `show(tab)` function toggles `hidden` and `aria-current`. CSS switches the nav at 880px; JS drops option persistence and listeners but keeps `convertWord(raw, o)` so tests still pass explicit option objects.

**Tech Stack:** Vanilla HTML/CSS/JS in one file; Node test harness; Playwright UI smoke.

**Spec:** `docs/superpowers/specs/2026-11-29-navigasi-tab-design.md`

## Global Constraints

- Deliverable remains `jawi-converter.html`: one file, fully offline, no CDN, no `http`, no new dependency.
- Reference options are exactly `{ affix: true, hamzah: true, qaf: true, digits: false }`; no UI may change them.
- `convertWord(raw, o)` signature unchanged; `REF_OPTIONS` unchanged.
- Breakpoint stays 880px; all IDs referenced by JS/tests remain except the four `opt*` checkboxes.
- Touch targets ≥44px on coarse pointers; text inputs ≥16px on phones; respect `prefers-reduced-motion`.
- Commands: `npm test`, `node tools/check-ids.js`, `npm run test:ui`.

## Review Focus

- Hidden panels: `#btnRunTests`, `#latihSemak`, `#songsangButang` still work while their panel is `hidden` — Task 4 adds a check that runs tests from hidden Nota panel and a check that practice works from hidden Latihan panel.
- Stale `localStorage["jawi-opts"]` from older builds must not change output — Task 4 adds a check that sets the key to all-false before reload and expects `bapa` → `باڤ`.
- Bottom bar overlap on iPhone: content must not sit under the bar — Task 5 verifies at 360px in Chrome that `document.elementFromPoint` at the last visible text is not a nav button and scrolling reaches the end.
- Keyboard focus after tab change: focus goes to the panel heading, never to `#latihJawab` — Task 4 keeps and adapts the existing no-auto-focus check.
- Theme toggle from both nav variants: still flips `data-theme` and icon — Task 4 keeps the existing theme check and adds a rail-button click check.

---

### Task 1: Markup — nav and four panels

**Files:**
- Modify: `jawi-converter.html:602-764` (`<main>` and `<footer>`)

**Interfaces:**
- Consumes: none.
- Produces: `.nav-btn[data-tab="tukar|latih|songsang|nota"]` in both `#navBawah` and `#navRail`; `.tab-panel[data-panel="tukar|latih|songsang|nota"]` with IDs `panel-tukar`, `panel-latih`, `panel-songsang`, `panel-nota`; each panel's first child is `<h2 class="sr" tabindex="-1">` with the destination name.

- [ ] **Step 1: Replace `<main>` wrapper**

Replace the current `<main>` opening/contents boundary so `<main>` contains exactly four `<section class="tab-panel" data-panel="…" role="tabpanel" aria-label="…">`. Only `data-panel="tukar"` has no `hidden` attribute; the other three have `hidden`. Keep the existing `.workspace` section, `#rumi`, `#jawi`, `#countRumi`, `#countJawi`, `#semakBadge`, `#senaraiKata`, `#btnCopyIcon`, `#btnCopy`, `#btnDownload`, `#optSize`, `#sizeOut`, `#notaPanjang`, `#liveOut` inside panel Tukar. Add after `.workspace` a `<p class="hint">Ejaan mengikut rujukan DBP; tiada pilihan ejaan alternatif.</p>`.

- [ ] **Step 2: Move secondary panels**

Replace `<details class="panel" id="latih">` with `<div class="panel" id="latih">` containing its current `.latih-body` markup verbatim. Replace `<details class="panel" id="songsang">` with `<div class="panel" id="songsang">` containing its current `.body` markup verbatim. Keep `<details class="panel" id="dbg">`, `<details class="panel" id="tests">`, `<details class="panel" id="nota">` and `<p class="engine-line">` as `<details>`/paragraph inside `panel-nota`. Put them in order: `dbg`, `tests`, `nota`, `engine-line`. Remove the old `<footer class="colophon">` wrapper.

- [ ] **Step 3: Add navigation markup**

Insert before `<main>`:
`<nav id="navBawah" class="bottom" aria-label="Navigasi bawah">` and after `</main>`:
`<nav id="navRail" class="rail" aria-label="Navigasi tepi">`. Each contains four `<button type="button" class="nav-btn" data-tab="…" aria-current="page" only on Tukar>` with a short visible label and an inline SVG or text glyph. Do not reuse any existing ID.

- [ ] **Step 4: Verify structure**

Run: `node tools/check-ids.js`
Expected: `missing: (none)` (JS still references IDs that now live in panels).

- [ ] **Step 5: Commit**

```bash
git add jawi-converter.html
git commit -m "refactor: split converter into four tab panels"
```

### Task 2: CSS — nav, panels, removal of switch styles

**Files:**
- Modify: `jawi-converter.html:33-80` (tokens, if a nav token is needed), `jawi-converter.html:116-119` (`.app`), `jawi-converter.html:288-322` (switch rules), `jawi-converter.html:521-573` (media queries)

**Interfaces:**
- Consumes: `.nav-btn[data-tab]`, `.tab-panel[data-panel]`, `#navBawah`, `#navRail` from Task 1.
- Produces: styles that show `.bottom` by default and `.rail` only at `min-width: 881px`.

- [ ] **Step 1: Add nav and panel styles**

After `.app` rule, add: `.bottom` fixed at bottom with `padding-bottom: env(safe-area-inset-bottom, 0px)`, flex row, `background: var(--surface)`, `border-top: 1px solid var(--line)`, `z-index: 20`; `.bottom .nav-btn` flexible with `min-height: 52px`, `gap` for icon+label, `aria-current="page"` style using `var(--navy-soft)` and `var(--navy)`. Add `.rail` with `width: 88px`, fixed left/top/bottom, column layout, hidden by default; `.rail .nav-btn` min-height 56px. Add `.tab-panel` minimal rule; `[hidden]` already hides panels globally.

- [ ] **Step 2: Remove switch CSS**

Delete `.controls`, `.switch`, `.switch input`, `.track`, `.thumb`, `.switch input:checked + .track`, `.switch input:checked + .track .thumb`, `.switch input:focus-visible + .track`, `.switch-text*` rules (lines 296–322). Delete `.switch:hover` from the hover media query and `.switch:active` from the active rule. Leave `.sizer` and range-input rules intact.

- [ ] **Step 3: Update responsive rules**

In `@media (max-width: 880px)` delete `.workspace{grid-template-columns:1fr}`? Keep it — the workspace must still stack on phones. Keep `.swap{display:none}` and existing pane tweaks. Add `@media (min-width: 881px){ .bottom{display:none} .rail{display:flex} .app{padding-left:calc(108px + env(safe-area-inset-left, 0px))} }`. In `@media (max-width: 620px)` change `.app` padding-bottom from `48px` to `calc(88px + env(safe-area-inset-bottom, 0px))`; in the base `.app` rule set padding-bottom to `calc(88px + env(safe-area-inset-bottom, 0px))`. Keep all other mobile rules.

- [ ] **Step 4: Verify no stale selectors**

Run: `grep -n "switch\|controls" jawi-converter.html`
Expected: no CSS rule or markup remains (only prose, if any).

- [ ] **Step 5: Commit**

```bash
git add jawi-converter.html
git commit -m "style: add bottom bar and desktop rail navigation"
```

### Task 3: JS — show(tab), remove option persistence

**Files:**
- Modify: `jawi-converter.html:2135` (`$` helper), `jawi-converter.html:2141-2167` (`loadOpts`/`saveOpts`), `jawi-converter.html:2728-2731` (option listeners), `jawi-converter.html:1767` (`OPTIONS` comment)

**Interfaces:**
- Consumes: `.nav-btn[data-tab]`, `.tab-panel[data-panel]` from Task 1.
- Produces: global-inside-IIFE `show(tab, focusPanel)` — `tab` is one of `"tukar|latih|songsang|nota"`, `focusPanel` is an optional boolean defaulting to `false`; no option UI listeners remain.

- [ ] **Step 1: Add `show(tab)`**

After `var $ = …` add `function show(tab) { … }` that: sets `hidden` on every `.tab-panel` whose `data-panel !== tab`, removes `hidden` from the matching panel, sets/removes `aria-current="page"` on every `.nav-btn` by comparing `data-tab`, then calls `.focus()` on the matching panel's `h2[tabindex="-1"]` when the call came from a click (pass `true` as second argument `focusPanel` and use it to guard focus). Do not focus on initial load.

- [ ] **Step 2: Remove option persistence**

Delete `loadOpts()`, `saveOpts()`, the `loadOpts()` call, and the four `$("opt*").checked = …` lines (2143–2167). Replace with one comment: `/* Ejaan rujukan DBP — OPTIONS tidak diubah oleh UI. */`. Add the same comment above `var OPTIONS = { affix: true, hamzah: true, qaf: true, digits: false };`. Keep `saveOpts` references nowhere; delete all four listeners at 2728–2731.

- [ ] **Step 3: Wire nav buttons**

Near the theme listener, add one delegated or per-button listener: `document.querySelectorAll(".nav-btn").forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-tab"), true); }); });`. Do not change `btnTheme` behavior.

- [ ] **Step 4: Verify engine tests**

Run: `npm test`
Expected: `jumlah 1442/1442` and `Songsang: 691/691`.

- [ ] **Step 5: Verify IDs**

Run: `node tools/check-ids.js`
Expected: `missing: (none)`.

- [ ] **Step 6: Commit**

```bash
git add jawi-converter.html
git commit -m "feat: wire tab navigation and lock engine to DBP reference"
```

### Task 4: UI smoke tests — adapt to tabs and reference-only engine

**Files:**
- Modify: `tools/ui-smoke.html:369-383`, `tools/ui-smoke.html:495-503`

**Interfaces:**
- Consumes: `.nav-btn[data-tab="latih"]` from Task 1 and `show(tab)` behavior from Task 3 (clicked via DOM, not called directly).
- Produces: all existing UI smoke checks pass with no removed IDs referenced.

- [ ] **Step 1: Replace switch-toggle check**

Change check name to `skor guna tetapan rujukan DBP`. Delete the `optAffix` lookup, `checked = false`, `change` dispatch and restore. At the start of the check, call `set('bapa')` and assert `d.getElementById('jawi').textContent.indexOf('باڤ') >= 0` with message `output bukan rujukan`. Then keep `startDeterministicPractice()`, the assertion that the question contains `bapa`, `answerAndCheck('باڤ')`, and the `1 / 10` score assertion.

- [ ] **Step 2: Add hidden-panel check**

Add a check `ujian tetap jalan bila panel Nota tersembunyi` that asserts `d.getElementById('panel-nota').hidden === true`, clicks `#btnRunTests`, and asserts `/lulus|Pass|1442/i` matches `d.getElementById('testLine').textContent`. Place it next to the existing `klik kata selepas Jalankan ujian kekal betul` check.

- [ ] **Step 3: Adapt no-auto-focus check**

Replace `var panel = d.getElementById('latih'); panel.open = true;` with `var nav = d.querySelector('.nav-btn[data-tab="latih"]'); assert(nav, 'tab latihan tiada'); nav.click();`. In `finally`, remove `panel.open = false` and keep `w.matchMedia = orig`. Keep the final assertion that `d.activeElement !== d.getElementById('latihJawab')`.

- [ ] **Step 4: Add stale-options check**

Add a check `storan lama tidak menjejaskan output`: set `w.localStorage.setItem('jawi-opts', JSON.stringify({affix:false,hamzah:false,qaf:false,digits:true}))`, dispatch `input` on `#rumi` with `bapa 2026`, and assert output contains `باڤ` and does not contain `٢٠٢٦`. Remove the key at the end.

- [ ] **Step 5: Add rail theme check**

In the existing `tema bertukar` check, after restoring `light`, click `d.querySelector('#navRail [data-tab="tukar"]')` and assert `aria-current === "page"` on it. Keep existing assertions unchanged.

- [ ] **Step 6: Run UI smoke**

Run: `npm run test:ui`
Expected: all checks pass, 0 failures.

- [ ] **Step 7: Commit**

```bash
git add tools/ui-smoke.html
git commit -m "test: adapt UI smoke to tab navigation"
```

### Task 5: Docs, device check, final verification

**Files:**
- Modify: `README.md:40-56`, `README.md:74-100`, `CHANGELOG.md:5-7`
- Verify: `jawi-converter.html`, `tools/ui-smoke.html`

**Interfaces:**
- Consumes: Tasks 1–4 deliverables.
- Produces: documentation matching shipped behavior.

- [ ] **Step 1: Update README**

In `## 3. Ciri lengkap`, delete the bullet about conversion switches and add a bullet: `Enjin mengikut tetapan rujukan DBP (imbuhan, hamzah, qaf akhir; angka kekal Rumi). Tiada suis pilihan ejaan.` In `## 2. Cara guna`, add: `Guna bar bawah (telefon) atau rail tepi (desktop) untuk bertukar antara Tukar, Latihan, Songsang dan Nota.`

- [ ] **Step 2: Update CHANGELOG**

Replace `Tiada.` under `## [Unreleased]` with `### Changed`, then a bullet describing the four-tab navigation, and `### Removed`, then a bullet describing the four ejaan switches and their localStorage persistence.

- [ ] **Step 3: Run full verification**

Run in order:
`npm test` → `jumlah 1442/1442`, `Songsang: 691/691`.
`node tools/check-ids.js` → `missing: (none)`.
`npm run test:ui` → 0 failures.

- [ ] **Step 4: Check phone layout in Chrome**

Open `jawi-converter.html` at 360px width. Confirm: bottom bar shows four labels; tapping Latihan, Songsang, Nota swaps panels; scrolling reaches the end of the active panel; content is not hidden behind the bar. Confirm desktop ≥881px shows the left rail and the bottom bar is gone.

- [ ] **Step 5: Commit**

```bash
git add README.md CHANGELOG.md
git commit -m "docs: describe tab navigation and DBP-only options"
```
