# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary: school students who receive a single `.html` file through WhatsApp and open it with Chrome or Safari on a phone.
- Secondary: teachers who send the file to a class and need the spelling to match DBP authority.
- Context: short, offline sessions on a phone. No hosting, installation, account, or data connection is assumed.

## Product Purpose

Convert Rumi Malay text to Jawi according to PUEJBMD 2020 and Kamus Dewan Perdana spelling, then let a student inspect each word, practise spelling, and check Jawi back to Rumi. Success means a student can copy correct Jawi into WhatsApp without a server and without sending text anywhere.

## Positioning

The product combines an audited PUEJBMD 2020 engine with word-level teaching. Each Jawi word opens a card with syllables, a student-friendly spelling note, and optional audio. The reverse mode labels non-unique matches as `anggaran` with alternatives instead of hiding uncertainty.

## Operating Context

- Deliverable is one file: `jawi-converter.html`. It is sent as a WhatsApp document and opened in a browser.
- The file is fully offline: no CDN, no `http`, no server, and no text leaves the browser.
- Navigation uses a fixed bottom bar on phones and a left rail on desktop.
- The Jawi keyboard is an in-app bottom sheet for phones without a Jawi system keyboard. It pins space and backspace, surfaces frequent and recent glyphs, and shows small Rumi cues.
- Language of the interface is Malay. Jawi output is right-to-left.

## Capabilities and Constraints

- Rumi to Jawi conversion with affixes, hamzah, final qaf, Arabic-Indic punctuation, and optional word duplication with `٢`.
- Engine options are fixed to the DBP reference: `affix: true`, `hamzah: true`, `qaf: true`, `digits: false`. No spellingalternative switches are exposed.
- Word cards with syllable breakdown, student-friendly notes, voice selection, and speech rate.
- Spelling practice with 10 words, fixed reference grading, best score in localStorage.
- Jawi to Rumi reverse lookup with exact phrase matching up to four tokens and `anggaran` labels.
- Draft, theme, size, voice, rate, best score, and recent glyphs persist in localStorage.
- Word cards are disabled after 200 words in long text.
- PWA and service workers are out of scope because a WhatsApp `.html` attachment cannot register them reliably.
- A Jawi system keyboard cannot be forced from a web page; the in-app sheet is the supported path.
- Perfect Jawi-to-Rumi restoration is lossy. The honest label and alternatives are the product decision.

## Brand Commitments

- Name: `Kamus Jawi`.
- Wordmark asset: the uploaded `Jawi` logo, embedded once as a data URI and reused in the header and empty state.
- Authority proof: DBP, PUEJBMD, Kamus Dewan Perdana, PRPM, and MUIP references are factual, not decorative.
- Voice: plain Malay, teacher-like, concise. No sales language, jokes at the point of error, or invented claims.

## Evidence on Hand

- `README.md`: usage, features, repository structure, test commands, and limitations.
- `jawiconverter.md`: audit history, spelling rules, and version log.
- `DEVICE-CHECKLIST.md`: physical-device checks for WhatsApp, Chrome, and Safari.
- `docs/`: development objectives, plans, and Playwright migration notes.
- `tools/test-jawi.js`: 691 word conversions, 18 text cases, 31 special cases, PUEJBMD/STEM/edge checks (1418/1442 counted checks; the other 24 are registered Jawi→Rumi losses).
- `tools/test-jawi-rumi.js`: 44 Jawi→Rumi acceptance checks.
- `tools/ui-smoke.spec.js`: 17 Playwright UI checks (run with `npm run test:ui`).

## Product Principles

1. One file, offline, no server. Distribution through WhatsApp decides the architecture.
2. DBP reference output is fixed. The app never offers a spelling that competes with the audited reference.
3. Show the mechanism. Word cards and `perlu semak` teach why a spelling looks the way it does.
4. Label uncertainty honestly. Reverse results say `anggaran` when a match is not unique.
5. Optimise for thumbs. Primary actions stay above the bottom nav and recovery keys stay pinned.

## Accessibility & Inclusion

- Phone text inputs use at least 16px to avoid iOS focus zoom.
- Touch targets are at least 44px.
- Visible focus rings, aria-live regions, reduced-motion support, and a persistent dark theme are present.
- Known gap from critique: `.kata` spans use `role="button"` with `tabindex="-1"`, so keyboard users cannot Tab to word-card explanations.
