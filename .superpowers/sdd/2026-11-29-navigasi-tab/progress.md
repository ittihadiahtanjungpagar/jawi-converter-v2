# SDD ledger — plan: docs/superpowers/plans/2026-11-29-navigasi-tab.md

Spec: docs/superpowers/specs/2026-11-29-navigasi-tab-design.md
Worktree: C:\Users\SufiGamerZ\.local\share\opencode\worktree\d0f3c8\navigasi-tab (detached HEAD)
Plan setup commit: 4d63e2f (design + plan)
Baseline: 1442/1442 engine, 691/691 songsang, check-ids `missing: (none)`, UI smoke 40/40 pass.
Model policy: implementers `opencode/nemotron-3.5-lightning-free`, task reviewers `opencode/hy4-flash-free`, final reviewer `opencode/big-pickle`.

## Pre-flight scan (run before Task 1)

| Tasks | Shared file/interface | Produces → consumes | Finding / ruling |
|---|---|---|---|
| 1 ↔ 2 | `jawi-converter.html`; nav markup | Task1 produces `.nav-btn[data-tab]`, `.tab-panel[data-panel]`, `#navBawah`, `#navRail`; Task2 styles those selectors | Selector names agree. No conflict. |
| 1 ↔ 3 | `jawi-converter.html`; nav markup + option checkboxes | Task1 adds `data-tab`/`data-panel` + `h2[tabindex="-1"]`, removes `opt*` markup; Task3 consumes attributes and removes `opt*` JS refs | Consistent. `check-ids.js` is the gate against orphan IDs. No conflict. |
| 2 ↔ 3 | `jawi-converter.html`; CSS vs JS | Task2 deletes `.switch*` CSS; Task3 deletes `loadOpts`/`saveOpts` and 4 listeners | Independent regions; sequential commits. No conflict. |
| 1/3 ↔ 4 | `tools/ui-smoke.html`; DOM contract | Tasks 1/3 produce `.nav-btn[data-tab]`, `#panel-nota`, `show(tab, focusPanel)`; Task4 clicks buttons via DOM, never calls `show` directly | Test uses `d.querySelector('.nav-btn[data-tab="latih"]')` and `#panel-nota`; consistent. |
| 4 ↔ 5 | verification | Task4 adapts smoke checks; Task5 runs full suite | Sequential. No conflict. |
| Task 1 self | one file, distinct regions | Step 1 replaces `<main>`; Step 2 moves secondary panels; Step 3 adds nav | All edits inside `jawi-converter.html:602-764`; no contradictory instructions. |
| Task 2 self | CSS | Step 1 adds nav styles; Step 2 deletes switch CSS; Step 3 updates media queries | Base `.app` padding-bottom 88px and 620px override 88px agree; rail shown ≥881px, bottom ≤880px. No conflict. |
| Task 3 self | JS signature | Interfaces: `show(tab, focusPanel)`, default false; Step 3 passes `true` on click | Agrees. |
| Task 4 self | smoke checks | Step 1 asserts `bapa` → `باڤ`; Step 4 sets stale `jawi-opts` all-false/digits-true and expects same output | Task3 removes `loadOpts`, so stale key ignored. Agrees. |
| Task 5 self | docs | README/CHANGELOG line numbers are hints, not exact anchors | Ruling: implementer locates sections by heading, not line number; no behavior change. |

Rulings: none blocking. Pre-flight clean.

## Tasks

- [x] Task 1: Markup — nav and four panels
- [x] Task 2: CSS — nav, panels, removal of switch styles
- [x] Task 3: JS — show(tab), remove option persistence
- [x] Task 4: UI smoke tests — adapt to tabs and reference-only engine
- [x] Task 5: Docs, device check, final verification

## Completions

Task 1: implementer DONE, commit 4c688cd, review found 4 Critical / 1 Important / 3 Minor.
Task 1: fix round 1/5 (6 addressed, 3 open — footer remnants/duplicate IDs, navRail aria-current, navRail wrapper deleted; new Critical breakage; commits 4c688cd..9716555).
Task 1: fix round 2/5 (commit bdfa64f; controller duplicate-ID scan found `btnRunTests`, `testLine`, `testOut`, `nota` still duplicated at jawi-converter.html:785-792 and :831-838; orphan `<summary>` block at :823-855; re-review not dispatched).
Task 1: fix round 3/5 (commit bb077e2; controller scan still finds `nota: 2` — second `details#nota` block at jawi-converter.html:823-840 after `</nav>`; re-review not dispatched).
Task 1: fix round 4/5 (commit a886ec8; fresh implementer; controller scan `duplicates: (none)`, check-ids `(none)`, engine 1442/1442, UI 40/40).
Task 1: complete (commits 4d63e2f..a886ec8, review clean after 4 fix rounds).
Task 1: minor (deferred): `.note-ico` CSS rule at jawi-converter.html:398 has no matching element after the orphan block was deleted; final review should triage.
Task 2: fix round 1/5 (Important rail active state + Minor dead `display:flex`; commit 30e5303).
Task 2: complete (commits a886ec8..30e5303, review clean).
Task 3: fix round 1/5 (controller found `SyntaxError: missing ) after argument list` from `panel.querySelector("h2[tabindex="-1"]")`; UI smoke times out; sent to original implementer).
Task 3: fix round 2/5 (implementer edited Task 4 test files and left temp files uncommitted; cleanup sent with instruction to commit only `jawi-converter.html`).
Task 3: complete (commits 30e5303..72f5f0e, review clean; UI smoke 39/40 pending Task 4).
Task 4: fix round 1/5 (two brief checks omitted to preserve 40/40; controller ruled 42/42 instead; commit d6ecae7).
Task 4: fix round 2/5 (review found 2 Important vacuous/missing assertions + 3 Minor; commit 30362f6).
Task 4: complete (commits 72f5f0e..30362f6, both Important findings addressed, no Critical/Important breakage; 42/42).
Task 4: minor (deferred): `tools/ui-smoke.html:159` has three statements on one line; report falsely claims it was split. Final review should triage.
Task 4: minor (deferred): `tools/ui-smoke.html:105-106` sets `panel-nota.hidden = true` without restoring prior value; optional, non-blocking. Final review should triage.
Task 4: minor (deferred): report lines 78, 81, 102 contradict the diff about finding 4/5 fixes; documentation-only.
Task 5: complete (commits 30362f6..82035b4, review clean; all verification passed).
Final review: dispatched on `opencode/big-pickle` over 42997c6..82035b4; returned 4 Important / many Minor, verdict "With fixes".
Final fix wave: dispatched (single subagent, complete findings list) pending.
- Final-review ARIA — Ruling: choose the simple consistent scheme — remove `role="tabpanel"` from the four panels and keep plain nav buttons with `aria-current="page"` (navigation semantics, not tab/widget semantics). Spec explicitly allows either consistent scheme; this avoids roving `tabindex` complexity. Cost if wrong: screen readers announce navigation rather than tabs, which the spec permits.
- Final-review breakpoint — Ruling: keep `@media (min-width: 881px)` for the rail. Plan pins bottom ≤880px and rail ≥881px; the spec's "≥880px" is the boundary description, not a one-pixel mandate. Cost if wrong: at exactly 880px the bottom bar shows instead of the rail.
Task 5: minor (deferred): `CHANGELOG.md:25,28` use nonstandard Malay forms `Empapan empat tab` / `Empatan empat pilihan ejaan`; final review should triage.
Task 5: minor (deferred): `CHANGELOG.md:24-25,27-28` lack a blank line after `### Changed` / `### Removed`, unlike existing style.
- Task 3 UI smoke — Ruling: after `opt*` markup is removed, the obsolete `skor kekal walaupun suis ditogol` check in `tools/ui-smoke.html` fails until Task 4 adapts it. Accept the exact result (expected 39/40) for Task 3 as long as no page error occurs and the app script parses; Task 4 must restore 40/40. Cost if wrong: the final branch ships a failing UI test.
- Task 4 smoke count — Ruling: Task 4 must add both new checks from the brief, bringing the suite from 40 to 42 checks. `tools/ui-smoke.spec.js` `EXPECTED` must be updated from `'40/40'` to `'42/42'`. The controller's earlier instruction to keep `40/40` and avoid `ui-smoke.spec.js` was wrong and is overridden. Cost if wrong: two specified behaviors stay untested.
- Task 3 scope — Ruling: Task 1 kept four `opt*` inputs hidden at jawi-converter.html:713-749 as a bridge. Task 3 must delete that whole `<section class="panel controls">` block in the same change that removes the JS references. Cost if wrong: hidden option UI and dead listeners ship in the final deliverable.

## Rulings

- Task 1 `check-ids.js` reports `missing: optAffix, optHamzah, optQaf, optDigits` after markup removal — Ruling: transient by design; Task 3 removes the JS references and restores `missing: (none)`. Cost if wrong: a later task ships orphan listeners and check-ids stays red.
- Task 1 reviewer Critical #4 (load-time TypeError from missing `opt*` inputs) — Ruling: keep the four `opt*` inputs in markup with `hidden` as a bridge until Task 3 deletes both markup and JS references; do not add JS null guards in Task 1. Cost if wrong: a hidden option element ships temporarily, but no runtime break and Task 3 removes it.
- Task 2 reviewer ⚠️ (`.controls`/`.switch` markup still present at jawi-converter.html:710-745, so Step 4 grep expectation unmet) — Ruling: expected and out of Task 2 scope (CSS only); Task 3 removes the hidden `opt*` inputs and their wrapper markup. Cost if wrong: Task 3 leaves stale hidden option UI behind.

## Final fix wave

Changes (single wave, no subagents dispatched):

- `jawi-converter.html`: added `.nav-btn` base button styling (`border:0`, `background:transparent`, `color:var(--muted)`, sans font, `cursor:pointer`, `border-radius:10px`, `min-width:0`), sized nav SVGs to `18px × 18px` with `flex:none;stroke-width:1.6`, added `.nav-btn:focus-visible` outline, merged duplicate active-state selectors, and added a visible focus cue for `h2[tabindex="-1"]:focus`. Removed `role="tabpanel"` from all four panels; kept plain nav buttons with `aria-current="page"`. Removed stale `.switch` reset token, `.note-ico`, empty `.tab-panel{}`, and renamed the saved-options comment to `Saiz dan tema`. Kept `@media (min-width: 881px)` unchanged.
- `tools/ui-smoke.html`: seeded stale `jawi-opts` before `frame.src` assignment, removed the key only after the output assertion, changed the hidden-panel check to assert `hidden === true` before any mutation (no mutation now), and split the rail-theme line into three statements. Check count stays exactly 42.
- `README.md`: removed the stale byte-count figure and size row; usage steps now name tab **Latihan** and tab **Songsang**.
- `CHANGELOG.md`: `Menambah` / `Menyingkirkan`; blank lines added after `### Changed` and `### Removed`.
- `.superpowers/sdd/2026-11-29-navigasi-tab/task-4-report.md`: corrected/superseded the claims that line 158 was split and that `hidden` was restored.

Verification outputs:

- `node tools/test-jawi.js` → `691/691 (100%)`, `Songsang: 691/691`, `Teks: 18/18, digit: 1/1, jumlah 1442/1442`.
- `node tools/check-ids.js` → `ids: 59 refs: 42`, `missing: (none)`.
- `& 'C:\Program Files\nodejs\npm.cmd' run test:ui` → `42 / 42 lulus`, `1 passed (1.5s)`, no page errors.
- Playwright layout (`360x740`, `1000x740`): bottom `flex` / rail `none` at 360; bottom `none` / rail `flex` at 1000; `.app` padding-bottom `88` at both; rail width `88`; visible nav SVG `18x18`; all four tabs switch with exactly one visible panel and one `aria-current="page"`; `pageErrors: []`. Result: `LAYOUT OK: 360x740 + 1000x740`.
- `git cat-file -s HEAD:jawi-converter.html` → `262318` bytes at pre-wave HEAD. README figure removed instead of recording a number that drifts on every file edit.
