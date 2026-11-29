# Alpine Atlas: refined direction (dark only)

Prototype: `prototypes/design-directions/alpine-atlas.html`. It's also the first option on the comparison page, `index.html`. It uses the same frozen, real data as the round-1 prototypes (`data/content.js`).

The prototype has one permanent dark theme:
- no light tokens
- no `prefers-color-scheme` branch
- no toggle
- `?theme=` is ignored

It changes nothing in `site/`.

## Colour system: Deep Atlantic (chosen 2026-11-29)

Chosen from three palettes (see `PALETTES.md`). It's the prototype default; `?palette=glacier`, `?palette=indigo` and `?palette=midnight` (the earlier navy) remain for reference.

| Role | Token | Value | Use |
|---|---|---|---|
| Page | `--bg` | `#091B29` deep ocean navy | Page background, `theme-color` |
| Card | `--surface` | `#122A3B` | Featured, compact, trip and plan cards; filter panel |
| Raised | `--raised` | `#1C3C51` | Panels inside cards: trip summary, price panel, flight options, plan totals, selects |
| Borders | `--border` / `--border-soft` | `#34586F` / `#26465B` | Card outlines and dividers (decorative) |
| Control border | `--ctl-border` | `#5F8399` | Select and outlined-button edges (3.7:1) |
| Text | `--ink` / `--muted` / `--faint` | `#EDF5F8` / `#ADC4D1` / `#90AABA` | Primary / secondary / prototype note |
| Accent | `--glacier` | `#82CDE4` | Links, eyebrows, selected states, "Fly" labels, best-option outline |
| Primary action | `--action` / hover / text | `#6AB6CC` / `#86C7DA` / `#05131C` | "Check fares on Google Flights", the only filled button |
| Ski | `--ski` | `#B9E6F2` | Ski-day dots and "Ski" labels (always with the word) |
| Road | `--road` | `#E2C58B` | "Drive" labels (always with the word) |
| Warning | `--warn` | `#F1C083` | Stale fares, winter roads, late arrival |
| Grade | `--grade-ring` / `--grade-bg` | `#82CDE4` / `#1B3E53` | Round A–F snow chips, labelled historical |
| Focus | `--focus` | `#BCE8F4` | 2px focus ring |
| Contour | `--contour` | `#142C3E` | Three faint lines in the header band only |

**Rules:**
- **What each colour means:** cool cyan-blue means action or travel, pale ice blue means snow and ski days, and warm amber means caution. No green.
- **Never colour alone:** every coloured element also carries a word.
- **Depth:** depth comes from three blue steps (page, card, raised), not shadows, glows, glass or gradients. The only exception is the short photo fade.
- **Photo:** 240px tall (170 on phones), `brightness(.94) saturate(.95)`, 36px fade, credit on an opaque chip.

**Measured contrast:**
- body text on card: 13.4:1
- muted text on raised panel: 6.4:1
- link on raised panel: 6.5:1
- button text: 8.2:1
- warning on raised panel: 7.0:1
- control edges: 3.7:1

QA at 1440, 390 and 320 px found no failures.

## Typography

- **Serif** (Iowan Old Style → Charter → Palatino → Georgia) is used only for the wordmark, section titles, resort and trip names, and plan names. Sizes: featured 44px (34 on phones), compact 22px, trip 34px, section 26px.
- **Sans** (Avenir Next → Avenir → Segoe UI → system) is used for everything else: labels at 12.5–13.5px semibold muted, values at 16px semibold, body at 15–16px.
- **Numbers** are sans with tabular lining figures. Prices are 48px (featured), 40px (trip), 30px (flight option) and 28px (compact).

## What changed from Mountain Atlas

| Mountain Atlas | Alpine Atlas |
|---|---|
| Light + dark, green accents (`#1E6B52` / `#7FD2B1`) | Dark only, midnight navy and glacier blue; no green |
| Featured card: locator map + coordinates + journey list | Map removed. A six-cell **trip summary**: Flight (LAX → RNO, airline, stops), Drive (1 h 25 min, RNO to resort), Dates (3 nights), Snow this week (A, historical, usual base), On the ground now, Pass access. Region is the eyebrow |
| Sans titles | Serif titles for destinations only (editorial tone), with sans labels and values |
| Price as a column with a left border | Price on its own raised panel; one filled button ("Check fares on Google Flights") |
| Photo 150px, flat | Photo 190px (130 on phones), dimmed, faded into the card, credit on a chip |
| Compact cards: route ribbon + coordinates | Compact cards: a small facts table (Flight, Drive, Dates, Snow), with price top-right. Coordinates removed |
| Multi-mountain: route map + journey log | Map removed. The live card's structure is kept: header, comparison sentence, day sequence (now with a dotted rail), pass and snow side panel, two flight options, exclusions |
| Nav as plain links | Nav as a rounded segmented control (44px targets) |
| Filters on a white strip | Filters inside one rounded surface |

**Kept:**
- rounded corners (14px cards, 10px controls, 6px chips)
- the contour band
- the calm single-column shell
- the featured photo and its credit
- every warning, caveat and exclusion from the real site

## Light and dark reasoning

There is no light mode, by decision. The live site currently has no theme toggle. It follows the OS through two `@media (prefers-color-scheme: dark)` blocks in `site/style.css` (guarded by `:root:not([data-theme="light"])`) and two `theme-color` meta tags in `site/index.html`. Nothing reads or writes a theme preference in `localStorage`.

**Production rollout (after approval):**
- move the Alpine Atlas tokens into `:root`
- keep the legacy variable names (`--bg`, `--card`, `--ink`, `--muted`, `--line`, `--accent`) as aliases
- delete the light values and the `prefers-color-scheme` blocks
- set `color-scheme: dark` and a single `theme-color` of `#0B1424`
- check every `data-theme` selector before removing it

No stored user preferences are affected.

## Verified in the browser

- **Layouts checked:**
  - Desktop 1440: shell, featured card, three compact cards, multi-mountain trip, season plans.
  - Mobile 390: the summary becomes two columns, the price panel stacks, cards go single-column, the day sequence stays aligned, and plan totals stay right-aligned.
- **Clean at every width (1440, 1024, 768, 390, 320):** no horizontal scroll, no clipped text, no contrast failures, all controls 44px.
- **Dark only:** the page stays dark with a forced `?theme=light`.

**Not done:**
- the manual planner table (only the guided plan results are shown)
- Windows and Android font fallbacks
- an actual screen reader

## Production files that would change (next stage, needs approval)

- **`site/style.css`:** tokens, dark-only, card, summary and price-panel styles
- **`site/cards.js`:** featured summary grid replaces the inline facts; compact facts table. Markup only; the existing card tests are updated only where markup changed, never numbers.
- **`site/clusters.js`:** class names and the dotted day rail (presentation only)
- **`site/quiz.js`:** plan-card markup
- **`site/index.html`:** nav and filter markup, plus the theme-color meta

**Unchanged:** `planner-core.js`, `cluster-core.js`, `quiz-core.js`, pricing, scanning, data and workflows.
