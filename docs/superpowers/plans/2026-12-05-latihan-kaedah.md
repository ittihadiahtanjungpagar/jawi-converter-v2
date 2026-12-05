# Latihan Jawi — kaedah ejaan Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make Latihan Jawi teach PEJYD spelling methods, not just memorised answers, while keeping the deliverable one offline HTML file.

**Architecture:** Add pure, DOM-free helpers to the engine section of `jawi-converter.html` so Node tests can exercise them: a category classifier, Fisher–Yates shuffle, distractor picker and wrong-spelling generator. Practice UI then reads those helpers. Existing manual categories in `BACA_WORDS` stay authoritative; the rest are derived from engine notes and Jawi patterns.

**Tech Stack:** One embedded vanilla-JS IIFE, Node test harness, Playwright UI tests.

**Spec:** User request in conversation, 2026-12-05; attached `Latihan Eja dan Baca Jawi (PEJYD) (1).html` as reference for eight categories and wrong spellings.

## Global Constraints

- Deliverable stays `jawi-converter.html`, one offline file; no CDN, no `http`, no external runtime file.
- UI language: Malaysian Malay only. Indonesian words only inside `tools/bahasa-larangan.js` detector list.
- Existing Node suite `1442/1442` and in-page `709/709` must stay green.
- File size must stay below CI limit 524,288 bytes.
- `TESTS` / `BACA_WORDS` answers must stay unique; no Latin letters in Jawi fields.
- Defer class features (theme sets, timer, copy results) to a separate round.

## Review Focus

- `BACA_WORDS` entry `mata` currently `ماتا`; engine says `مات`. Test pins correct value.
- Manual categories must win over auto classification; test `homo` entry `lantik`.
- Distractors must never include the answer or duplicates; test.
- Shuffle must not bias; test with stubbed `Math.random`.
- Wrong-spelling generation must produce a plausible different Jawi string; test.
- Extra UI ids must exist and not break `check-ids.js`.

---

### Task 1: Data fix and pure helpers

**Files:**
- Modify: `jawi-converter.html` — `BACA_WORDS` entry `mata`; engine section before `6. ANTARA MUKA`
- Modify: `tools/test-jawi.js` — export extra helpers, add guard tests

**Interfaces:**
- Produces: `KAEDAH`, `kaedahBaca(row, notes)`, `kacau(arr)`, `pilihGangguan(rows, answerIndex, count, kaedahId)`, `ejaanSalah(jawi, rumi, notes)`

- [ ] **Step 1: Write failing tests** in `tools/test-jawi.js`
- [ ] **Step 2: Run `node tools/test-jawi.js`; verify they fail for missing helpers**
- [ ] **Step 3: Implement helpers in the engine section**
- [ ] **Step 4: Run `node tools/test-jawi.js`; verify all green**
- [ ] **Step 5: Commit**

### Task 2: Practice UI wiring

**Files:**
- Modify: `jawi-converter.html` — Latihan markup, CSS, practice state functions
- Modify: `tools/ui-smoke.spec.js` — new UI test

**Interfaces:**
- Consumes: helpers from Task 1

- [ ] **Step 1: Write failing Playwright test for category filter, count selector, new mode button**
- [ ] **Step 2: Run `npm run test:ui`; verify it fails**
- [ ] **Step 3: Implement markup and state wiring**
- [ ] **Step 4: Run `npm run test:ui` and `node tools/check-ids.js`; verify green**
- [ ] **Step 5: Commit**

### Task 3: Feedback, retries and audio

**Files:**
- Modify: `jawi-converter.html`
- Modify: `tools/ui-smoke.spec.js`

- [ ] **Step 1: Write failing test for wrong-word storage and Baca best score**
- [ ] **Step 2: Verify red**
- [ ] **Step 3: Implement summary, retry list, hint, highlight and audio button**
- [ ] **Step 4: Verify green; full suite, detector, size, offline**
- [ ] **Step 5: Commit**
