---
name: Kamus Jawi
description: Offline Rumi-to-Jawi converter for WhatsApp delivery, built around DBP spelling and word-level teaching.
colors:
  paper: "#F3EEE4"
  surface: "#FFFCF7"
  surface-2: "#F8F2E7"
  ink: "#14181D"
  ink-2: "#38404A"
  muted: "#5E584D"
  line: "#DED5C3"
  line-2: "#ECE4D5"
  navy: "#1B3A5C"
  navy-soft: "#E8EEF5"
  gold: "#8A5E0A"
  gold-soft: "#F6EACF"
  warn: "#7A5308"
  warn-soft: "#F8EBCB"
  ok: "#15803D"
  danger: "#B42318"
  ink-light: "#FFFFFF"
  surface-dark: "#0D1116"
  accent-soft: "#B4D2F0"
typography:
  display:
    fontFamily: "Iowan Old Style, Palatino Linotype, Book Antiqua, Palatino, Georgia, serif"
    fontSize: "1.26rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    lineHeight: 1.55
  label:
    fontFamily: "ui-monospace, Cascadia Mono, Consolas, Courier New, monospace"
    fontSize: "0.7rem"
  jawi:
    fontFamily: "JawiEmbed, Scheherazade New, Sakkal Majalla, Traditional Arabic, Segoe UI, serif"
    fontSize: "2rem"
    lineHeight: 2.1
  typeScale:
    xs: "0.7rem"
    sm: "0.75rem"
    base: "0.8rem"
    md: "0.85rem"
    lg: "1rem"
    xl: "1.15rem"
    2xl: "1.5rem"
    jl: "1.3rem"
    jw: "1.75rem"
    mark: "2.5rem"
rounded:
  sm: "10px"
  md: "12px"
  lg: "18px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  xxl: "20px"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "0 13px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    padding: "0 13px"
    height: "34px"
  nav-btn:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "4px 6px"
    size: "0.72rem"
  pane:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 18px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "32px"
---

# Design System: Kamus Jawi

## Overview

**Creative North Star: "The Ruled Jawi Notebook"**

Between an exercise book and a reference desk. Warm paper, ruled Jawi output, navy authority labels, and gold teaching cues. The interface is quiet on purpose: the spelling is the event, not the chrome around it. Density is moderate on desktop and thumb-first on phones.

Dark mode is a tonal inversion of the same paper model, not a separate identity. The embedded `Jawi` wordmark is the only brand image. It appears in the header and empty state and is never redrawn as a glyph.

**Key Characteristics:**

- Warm, low-saturation surfaces with one navy primary.
- Ruled RTL output panel as the visual anchor.
- Compact sticky actions above the bottom nav on phones.
- Teaching cues appear next to the decision, not in a distant help page.
- Motion is short and functional: 160–180ms state changes only.

## Colors

Palet kertas memerlukan warna sekunder yang minimum.

### Primary

- **Navy Tinta** (#1B3A5C):Primary action, active navigation, focus, and the wordmark's reading companion. It carries authority without shouting.

### Neutral

- **Kertas Suam** (#F3EEE4):Page background. Warm enough to feel like a notebook, light enough for long reading.
- **Permukaan Bersih** (#FFFCF7):Cards, panes, and the bottom sheet.
- **Kertas Kedua** (#F8F2E7):Pane headers and footers; one step darker than the main surface.
- **Tinta** (#14181D):Primary text and dark-theme toast background.
- **Tinta Kedua** (#38404A):Secondary text and buttons.
- **Tinta Senyap** (#5E584D):Counters, placeholders, and hints. Passes 4.5:1 on `#FFFCF7` when used without opacity.
- **Garis** (#DED5C3) and **Garis Halus** (#ECE4D5):Borders and dividers in both themes.

### Tertiary

- **Emas Pengajar** (#8A5E0A) and **Emas Lembut** (#F6EACF):Badges, hero of the word card, and subtle inner accents.
- **Amaran** (#7A5308) and **Amaran Lembut** (#F8EBCB):`perlu semak` cue. Always paired with text.

### Named Rules

**The One Navy Rule.** Navy is the only saturated primary. Gold and warn never compete with it for primary actions.

**The No Faded Placeholder Rule.** Placeholder text uses `var(--muted)` at full opacity. Opacity is not used to soften body text.

## Typography

**Display Font:** Iowan Old Style stack, for `h1` and practice questions.
**Body Font:** Segoe UI Variable Text stack, for UI copy.
**Label Font:** ui-monospace stack, for character counts and numeric output.
**Jawi Font:** embedded `JawiEmbed`, with Scheherazade New fallback, for Jawi output and keys.

**Character:** Serif headings give the notebook feel. The sans body stays neutral and fast to scan. Jawi is set large and ruled, never reduced to a label size.

### Hierarchy

- **Display** (600, 1.26rem, 1.2):App name and practice question.
- **Title** (600, 0.84rem, uppercase, 0.09em tracking):Pane headings and section summaries.
- **Body** (400, 15px, 1.55):Explanations and notes.
- **Label** (400, 0.7rem, tabular):Counts, scores, and numeric output.
- **Jawi** (400, 2rem, 2.1):Converted output. 1.75rem at ≤620px.

### Named Rules

**The Ruled Line Rule.** Jawi output always sits on the ruled background. Copying strips the rule; reading keeps it.

## Layout

Desktop uses an 88px left rail and a 1120px max-width content column. The workspace is a two-pane grid with a 40px swap gutter. At ≤880px the rail disappears, the bottom bar appears, and the workspace becomes one column. At ≤620px horizontal padding drops to 13px and the Jawi output scales down.

Phone rhythm: tight 6–8px groups for controls, 12px between grouped sections, 20px above major sections. The `Salin` bar is sticky at `bottom: calc(88px + env(safe-area-inset-bottom))` so it stays above the nav.

The keyboard is a bottom sheet above the nav. Its frequent row and pinned space/backspace row stay visible; the full key list scrolls inside `.papan-scroll` with `overscroll-behavior: contain`.

## Elevation & Depth

Depth is soft and ambient. Surfaces are mostly defined by borders; shadows appear only where something floats or needs attention.

### Shadow Vocabulary

- **Ambient panel** (`0 1px 2px rgba(38,32,20,.05)`):Cards at rest.
- **Workspace lift** (`0 24px 48px -34px rgba(38,32,20,.55)`):The main workspace only.
- **Sticky action** (`0 14px 30px -24px rgba(38,32,20,.6)`):`Salin` bar and toast.
- **Sheet edge** (`0 -12px 32px -24px rgba(38,32,20,.7)`):Jawi keyboard bottom sheet.
- **Toast** (`0 14px 30px -12px rgba(0,0,0,.5)`):Undo toast above bottom nav.

### Named Rules

**The Border First Rule.** A surface gets a border before it gets a shadow. Shadow is reserved for lift over content.

## Shapes

Rounded but not pill-shaped by default. Cards use 18px, inputs and buttons 10–12px, chips and badges 999px. The bottom sheet rounds only its top corners on phones; on desktop it rounds three corners and keeps the rail-side edge square.

## Components

### Buttons

- **Shape:** 10px radius; 44px minimum height on touch.
- **Primary:** Navy fill, surface text, 13px horizontal padding, 160ms color transition.
- **Secondary:** Surface fill, ink-2 text, line border.
- **Focus:** 2px navy outline with 2px offset.

### Navigation

- **Shape:** Icon above label, 18px SVG, 0.72rem label, 52px bottom-bar height and 56px rail height.
- **Active:** `aria-current="page"` swaps to navy text and navy-soft background.
- **Phone:** Fixed bottom bar with safe-area inset.
- **Desktop:** Fixed 88px rail.

### Cards and Panes

- **Shape:** 18px radius, 1px line border.
- **Background:** Surface, with surface-2 headers and footers.
- **Depth:** Ambient panel shadow; workspace adds the only wide lift.
- **Stack:** Non-card groups use `.stack` with 12px gap to avoid nested cards.

### Inputs and Fields

- **Shape:** 12px radius, 1px line border, surface or surface-2 background.
- **Focus:** 2px navy outline, inset on the main textareas.
- **Placeholder:** Muted at full opacity.

### Chips and Badges

- **Shape:** Pill.
- **Chip:** Surface fill, line border, ink-2 text.
- **Badge:** Warn-soft fill, warn text, text always present.
- **Cue:** A small text hint beside the review badge, never icon-only.

### Jawi Keyboard Sheet

- **Shape:** Top-rounded sheet, pinned frequent and control rows.
- **Keys:** 44px square, Jawi glyph primary, small Rumi cue bottom-right.
- **Scroll:** Full key list scrolls inside the sheet; space and backspace never scroll away.

## Do's and Don'ts

### Do:

- **Do** keep the Jawi output ruled and right-to-left.
- **Do** use `var(--muted)` at full opacity for placeholders.
- **Do** keep `Salin` above the bottom nav on phones.
- **Do** pair every warning colour with Malay text.

### Don't:

- **Don't** add a second saturated primary colour.
- **Don't** fade body copy with opacity to create hierarchy.
- **Don't** nest cards inside cards; use `.stack` and dividers.
- **Don't** use emoji or generic icons in place of the authored 18px SVG set.

## Jawi → Rumi engine (migrasi 8 Disember 2026)

### Keputusan

- Satu fail HTML kekal. Kamus tidak dimuat dengan `fetch`; data gzip-base64 ditanam dan dibuka dengan `DecompressionStream` (API pelayar terbina, bukan rangkaian).
- Priority calon: **DBP > MUIP > pasangan asal**. Semua varian Jawi daripada `rumijawi-cache.json` (DBP/MUIP) dan `rumijawi.tsv` dijadikan kunci Jawi→Rumi.
- `سمبيلن` mengekalkan dua calon; turutan `sembilan` (DBP) then `sambilan` (MUIP).
- `normalizeJawi()` tidak diubah kerana dikongsi oleh latihan dan semakan ejaan. Fungsi baharu `normalizeJawiRumi()` melakukan normalisasi PUEJBMD 2020 untuk arah Jawi→Rumi sahaja.
- Set imbuhan Jawi ditukar kepada awalan `د`, `مڠ`, `بر`, `ڤڠ`, `ڤم`, `من` dan akhiran `له`, `کن`, `ان`, `ڽ`. Setiap serpihan mesti ada entri kamus sebelum dipakai.
- Alternatif kekal `<details class="jawi-rumi-alt">` dengan semua calon. Mekanisme token boleh klik milik Rumi→Jawi (`data-d`/`LAST_DEBUG`); guna semula akan mengganggu reka bentuk itu.
- Label sumber `[tekaan]`; status `perlu semak` dipaparkan berasingan daripada label `anggaran`. Tiada dakwaan `[gold]` kerana `gold.csv` tidak wujud.
- Had saiz CI dinaikkan daripada `524288` kepada `1500000` bait.

### Aliran

`initJrmap()` → `normalizeJawiRumi()` → padanan frasa/teks penuh → lookup `jrmap` → pemisahan imbuhan → transkripsi peraturan. Jika kamus belum siap, output sementara guna fallback `TESTS`/`EXCEPTIONS`, kemudian rendered semula sebaik `JRMAP_READY`.

### Batasan rule-based

Transkripsi fallback ialah pemetaan huruf tetap + dftong `ai/au/oi` + pilihan `w/y` lawan `u/i` mengikut jiran vokal. Ia **tidak** melaksanakan analisis suku kata penuh bagi alif/ya/wau, hamzah, qaf/kaf atau ta marbutah, dan tidak menggantikan kamus; hasilnya ditanda `[tekaan]` + `perlu semak`. Kata yang awalannya tiada entri berdiri sendiri (contoh `مڠ`) tidak dipisahkan automatik.
