# Jawi Audio Tuning Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the word-card audio clearer and faster by selecting an installed Malay voice when available and letting the user choose voice and speed otherwise.

**Architecture:** Keep the single offline HTML file. Add a small audio settings object in the page IIFE, change `speakRumi(word)` to use a resolved voice and saved rate, and add voice/rate controls inside the word-card dialog. Browser UI smoke tests pin behavior; the spelling engine and its Node suite stay untouched.

**Tech Stack:** Plain HTML/CSS/JavaScript in one file, Web Speech API, `localStorage`, no dependencies.

**Spec:** `docs/superpowers/specs/2026-11-28-jawi-audio-tuning-design.md`

## Global Constraints

- Deliverable remains `jawiconverterv2\jawi-converter.html`; Desktop original untouched.
- One HTML file, fully offline; no CDN, no `http`, no new external files in the deliverable.
- Node engine suite stays `720/720`; page suite stays `709/709`.
- Do not run `build.js`; it overwrites the new UI from old `shell.html`.
- No git repo: each task ends with a checkpoint copy in `tools/checkpoints/` and a ledger line.
- Malay UI copy; caveman-style terse reporting to the user.

## Review Focus

- No Malay voice installed: expected graceful English fallback, no uncaught error — pinned in Task 2 smoke test `Dengar tidak mencetuskan ralat`.
- Voices arrive asynchronously: picker must appear after `voiceschanged` — pinned in Task 2 smoke test `senarai suara diisi dari getVoices()`.
- Saved voice no longer installed: stale `jawi-voice` ignored, no throw — pinned in Task 2 smoke test `suara tersimpan yang hilang tidak merompak`.
- Rate extremes and bad storage values: clamp `0.8`–`1.4`, default `1.0`, never `NaN` — pinned in Task 2 smoke test `laju klip dan disimpan`.
- Repeated `Dengar` taps: previous utterance cancelled, no overlap — pinned in Task 2 smoke test `Dengar berulang tidak bertindih`.

---

### Task 1: Voice selection and rate core

**Files:**
- Modify: `jawiconverterv2\jawi-converter.html` — section 6 UI helpers, existing `speakRumi()` and localStorage helpers.

**Interfaces:**
- Consumes: `window.speechSynthesis`, `window.SpeechSynthesisUtterance`, `esc()`, `toast()`.
- Produces: `AUDIO = { voiceURI: string|null, rate: number, voices: SpeechSynthesisVoice[] }`; `bestVoice(): SpeechSynthesisVoice|null`; `loadAudioOpts(): void`; `saveAudioOpts(): void`; `speakRumi(word: string): boolean`.

- [ ] **Step 1: Add failing UI smoke assertions for audio core**

In `tools\ui-smoke.html`, open a word card first, then stub `speechSynthesis.speak` to capture the utterance and stub `speechSynthesis.getVoices` where needed. Add checks with these exact assertions:
  - `lalai rate 1.0 pada utterance` — click `[data-dengar]` with no saved rate; assert the captured `rate === 1`.
  - `pilih suara ms-MY bila ada` — fake voices `[{ name: "Rizwan", lang: "ms-MY", localService: true, default: false, voiceURI: "fake-ms" }]`; click `[data-dengar]`; assert `captured.voice.voiceURI === "fake-ms"` and `captured.lang === "ms-MY"`.
  - `tiada suara Melayu guna lalai` — fake voices `[{ name: "David", lang: "en-US", localService: true, default: true, voiceURI: "en-default" }]`; click `[data-dengar]`; assert `captured.voice.voiceURI === "en-default"` and `captured.lang === "en-US"`.
  Restore both stubs after each check.

- [ ] **Step 2: Run smoke test to verify failure**

Run: open `http://127.0.0.1:8765/tools/ui-smoke.html` in browser.
Expected: the three new checks FAIL because the captured utterance has `lang = "ms-MY"`, no `voice`, or `rate = 0.9`.

- [ ] **Step 3: Implement audio state and selection**

In the page IIFE, define `AUDIO`, `loadAudioOpts()`, `saveAudioOpts()` and `bestVoice()`.

`loadAudioOpts()` reads `jawi-rate` via `parseFloat`, clamps to `0.8`–`1.4`, defaults `1.0` on `NaN`, and reads `jawi-voice` as a string. Wrap in `try/catch`.

`bestVoice()` reads `speechSynthesis.getVoices()` directly so it sees late-arriving voices. Order: saved URI matching a current voice → voice with `/^ms(-|$)/i.test(lang)` and `localService === true` → any `/^ms(-|$)/i` voice → voice with `default === true` → first voice → `null`.

Add `speechSynthesis.addEventListener("voiceschanged", ...)` to refresh `AUDIO.voices` from `speechSynthesis.getVoices()` for the picker.

- [ ] **Step 4: Rewrite `speakRumi(word)`**

Signature stays `speakRumi(word: string): boolean`. Inside one `try`:
  - return `false` if either Web Speech API object is missing;
  - `speechSynthesis.cancel()`;
  - resolve `var voice = bestVoice()`;
  - create `new SpeechSynthesisUtterance(word)`;
  - if `voice`: set `u.voice = voice` and `u.lang = voice.lang`; else set `u.lang = "ms-MY"`;
  - set `u.rate = AUDIO.rate`, `u.pitch = 1`, `u.volume = 1`;
  - `speechSynthesis.speak(u)`; return `true`. Any throw returns `false`.

- [ ] **Step 5: Run smoke test to verify pass**

Run: reload `tools\ui-smoke.html`.
Expected: the three new checks PASS; existing 8 checks still PASS.

- [ ] **Step 6: Checkpoint**

Copy `jawi-converter.html` to `tools\checkpoints\09-audio.html` and add a ledger line recording Node `720/720` and smoke results.

### Task 2: Card controls and regression coverage

**Files:**
- Modify: `jawiconverterv2\jawi-converter.html` — `openKata()` dialog markup and event wiring.
- Modify: `tools\ui-smoke.html` — five Review Focus checks.
- Modify: `jawiconverter.md`, `.superpowers\sdd\jawi-redesign\progress.md` — record change.

**Interfaces:**
- Consumes: `AUDIO`, `bestVoice()`, `loadAudioOpts()`, `saveAudioOpts()`, `speakRumi()`.
- Produces: card controls `[data-voice]`, `[data-rate]`, `[data-rate-out]`, `[data-dengar]`; persisted keys `jawi-voice`, `jawi-rate`.

- [ ] **Step 1: Add failing smoke tests for the five Review Focus inputs**

Add checks to `tools\ui-smoke.html` named exactly:
  - `senarai suara diisi dari getVoices()` — assert a `[data-voice]` select exists and its option count equals `speechSynthesis.getVoices().length` when that count is greater than zero.
  - `laju klip dan disimpan` — set `[data-rate]` to `1.25`, dispatch `input`, assert `[data-rate-out]` reads `1.25` and `localStorage.getItem("jawi-rate") === "1.25"`.
  - `suara tersimpan yang hilang tidak merompak` — set `localStorage.setItem("jawi-voice", "no-such-voice")`, stub voices to only the `en-default` voice, click `[data-dengar]`; assert no throw and `captured.voice.voiceURI === "en-default"` (stale URI ignored).
  - `Dengar tidak mencetuskan ralat` — click `[data-dengar]`; assert no page error captured in `errors`.
  - `Dengar berulang tidak bertindih` — click `[data-dengar]` three times; assert `speechSynthesis.cancel` was called at least three times (stub and restore it inside the iframe).

- [ ] **Step 2: Run smoke test to verify failure**

Run: reload `tools\ui-smoke.html`.
Expected: the five new checks FAIL because controls and handlers do not exist.

- [ ] **Step 3: Add controls to `openKata()`**

When `window.speechSynthesis && window.SpeechSynthesisUtterance`, append to the card body after `.kad-actions`:
  - `<label>` with `Suara` and `<select class="btn" data-voice>` whose options are `voice.name + " · " + voice.lang` and value `voice.voiceURI`; no options when `getVoices()` is empty.
  - `<label>` with `Laju` and `<input type="range" data-rate min="0.8" max="1.4" step="0.05">` plus `<output data-rate-out>`.
  - Mark the selected option using `bestVoice() && bestVoice().voiceURI`.
  - Keep the existing `[data-dengar]` button.

- [ ] **Step 4: Wire control events**

In `openKata()` after `dlg.showModal()`:
  - `[data-rate]` `input` handler: clamp `parseFloat(this.value)`, write `AUDIO.rate`, update `[data-rate-out]`, call `saveAudioOpts()`.
  - `[data-voice]` `change` handler: set `AUDIO.voiceURI` to selected value, call `saveAudioOpts()`.
  - Existing `[data-dengar]` handler stays; it calls `speakRumi(d.word)` and only toasts on `false`.
  - On `voiceschanged`, if the card dialog is open, rebuild the `[data-voice]` options using the same rule as Step 3.

- [ ] **Step 5: Run all verification**

Run:
  - `node tools\test-jawi.js` → expect `jumlah 720/720`.
  - Reload `http://127.0.0.1:8765/jawi-converter.html` → page test `709 / 709 lulus · 100%`, 0 console errors.
  - Reload `tools\ui-smoke.html` → expect `13/13` (8 original + 5 new) or higher, 0 failures.
  - Iframe at 360px → no horizontal overflow with card open.

- [ ] **Step 6: Update records and final checkpoint**

Update `jawiconverter.md` (tools list, verification table, log) and the SDD ledger. Copy the final file to `tools\checkpoints\09-audio.html` (overwriting the Task 1 checkpoint).

## Execution Handoff

User has previously chosen Native execution for this project. Ask once to confirm the plan captures the change, then use `superpowers:executing-plans`.
