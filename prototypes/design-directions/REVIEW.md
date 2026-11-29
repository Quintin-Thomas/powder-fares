# Powder Fares: three design directions (exploration round 1)

Isolated prototypes on branch `design/three-directions`. Nothing in `site/`, the data pipeline or the workflows was changed.

**View:** start the `powder-fares-root` preview (repo root on :8766), then open `/prototypes/design-directions/index.html`. The comparison page switches between:
- direction: Editorial, Wayfinding, Atlas, or all three
- viewport: 1440 or 390 px
- theme: light or dark

Each page also opens on its own: `editorial.html`, `wayfinding.html`, `atlas.html` (`?theme=light|dark` forces a theme).

## Files

| File | Purpose |
|---|---|
| `index.html` | Comparison page (same data, filters and viewport sizes across all three) |
| `editorial.html`, `wayfinding.html`, `atlas.html` | Full-page prototypes; each holds its own CSS tokens and markup |
| `common.js` | Theme switch, escaping, formatting, map projection, static controls (presentation only) |
| `data/content.js` | Frozen content (see provenance) |
| `data/snapshot-data.json` | The published `data.json` the content was extracted from |
| `tools/qa.js` | Development check: overflow, clipping, target size, WCAG contrast |

## Data provenance (nothing invented)

`data/content.js` was produced by running the real site code on the frozen snapshot:
- the code: `app.js`, `cards.js`, `clusters.js`, `quiz-core.js`
- the snapshot: published data generated 2026-11-29 02:48 UTC, extracted 03:00 UTC
- filters: Ikon · LAX · Jan–Apr · any length · best value · board bag on

What was taken from where:
- **Single-mountain results:** the top 4 in sort order, taken from the exact array passed to `PFCards.list`. The featured card is Sierra-at-Tahoe, the only resort with an approved photo.
- **Multi-mountain trip:** "Sun Peaks + SilverStar". I chose it because it's the only Ikon trip where both flight options are priced, so it shows the open-jaw vs round-trip comparison, a timing warning and winter-road cautions. Text was taken from the rendered `clusters.js` card.
- **Season plans:** `PFQuiz.generateSeasonPlans()` with 2 trips, Jan–Mar, lowest cost, "help me decide", anywhere.
- **Coordinates and elevations:** resort lat/lon and `elev_m` come from `data/resorts.json`. `elev_m` is labelled "snow-data point", because it's the elevation used for weather data, not the summit.
- **Not from Powder Fares data:** airport positions in the Atlas locators are published aerodrome reference points rounded to 0.01°. They're labelled as such on the page and must be verified before production use.
- **Photo:** only the approved Sierra-at-Tahoe photo is used, with its existing credit. No other images were added; every other card is non-photographic by design.

## The three directions

### A. Alpine Editorial: a travel magazine with a search engine inside
- **Distinctive because:**
  - a serif display face is used for destination names only
  - a full-width panoramic plate with a magazine caption and credit line
  - hairline rules and small-caps labels instead of card chrome
  - secondary results as a numbered, ruled index (the numbers are the real rank)
  - the multi-mountain trip reads like a feature: the open-jaw comparison sentence becomes the deck (subtitle)
- **Fits Powder Fares:** destination appeal comes from the type and the one verified photo, not from decoration. Every price and number stays in sans with tabular figures.
- **Falls short:**
  - it's the tallest of the three, so fewer results per screen
  - it depends most on photography, which exists for only one resort today
  - small caps and italics can read as "luxury" if overused

### B. Alpine Wayfinding: transit information design
- **Distinctive because:**
  - one grotesque family and a strict 12-column grid
  - airport codes are the largest type on the page
  - the route strip uses a solid line for flights and a dashed one for road, both always labelled
  - shapes carry meaning: a square is an airport, a triangle a mountain
  - secondary results form an aligned timetable
  - the multi-mountain trip is a line diagram, with the two flight options in a side-by-side comparison table
  - the season plans sit in a timetable
- **Fits Powder Fares:** it's the fastest to scan and compare, with exact numeric alignment. It also has the clearest "historical" labelling (a boxed HISTORICAL tag).
- **Falls short:**
  - the least emotional destination appeal
  - heavy black rules can feel severe in dark mode
  - on a phone the comparison tables become stacked label/value rows, which works but loses the side-by-side comparison

### C. Mountain Atlas: an atlas of ski trips
- **Distinctive because:**
  - locator maps drawn from real coordinates, with computed scale bars
  - flights drawn solid blue and roads dashed brown, with a key
  - coordinates set in monospace
  - "sheet" headings (range · state)
  - the multi-mountain trip gets a route map, with the open-jaw return shown as a dotted alternative
  - one original decorative contour band in the header, aria-hidden and never behind text
- **Fits Powder Fares:** it explains the geography of a trip: why the round trip adds 5.2 h of driving is visible on the map.
- **Falls short:**
  - locators are only honest at the scale the data supports; the 85-minute RNO → Sierra-at-Tahoe road leg is a few pixels long on a map that includes LAX
  - it adds SVG drawing code
  - airport coordinates are new data to maintain
  - without care it drifts towards "decorative map"

## Design tokens

| | Editorial | Wayfinding | Atlas |
|---|---|---|---|
| Light background / surface | `#F5F1E8` / `#FFFCF6` (warm paper) | `#FFFFFF` / panel `#F1F3F5` | `#F2F5F3` / `#FFFFFF` (cool, not beige) |
| Ink / muted | `#1C211E` / `#555B56` | `#0E1116` / `#48505C` | `#15302A` / `#4A5E58` |
| Action | pine `#1D5940` (white text) | signal blue `#0047C2` | forest `#1E6B52` |
| Semantic | warn `#8A4510` | marker `#B23F0C` (with text), ski `#0D6A3A`, warn `#8A4B00` | flight `#1B5A92`, road `#8A5300`, warn `#8A4510` |
| Dark background / surface | `#121614` / `#191E1B` | `#0C0F13` / `#151A21` | `#0E1816` / `#13211F` |
| Dark ink / action | `#ECE6DA` / `#8FCDAA` | `#F1F3F6` / `#8AABFF` | `#E4EEEA` / `#7FD2B1` |
| Display type | Iowan Old Style → Charter → Palatino → Georgia (serif), names only | Helvetica Neue → Helvetica → Arial, 700 | Avenir Next → Avenir → Segoe UI, 600–700 |
| Body / numbers | system sans; tabular lining figures | same family; tabular | Avenir Next; coordinates in ui-monospace |
| Scale (key sizes) | title 40–60, section 30, price 52, body 16 | codes 40, title 40, price 56, body 16 | title 40, section 24, price 50, body 16 |
| Shape | 0–4px radius; hairline rules; 2px section rules | 0 radius; 1.5–2px black rules | 6–8px radius; 1px rules |
| Photo | 4:1 plate with caption; dark: brightness .86 | 128px strip, credit on an opaque tag | 150px strip with caption; dark: brightness .86 |
| Dark-mode idea | night paper: warm charcoal, sage action | night signage: near-black panels, light-blue action, orange markers | night chart: deep green-black, light-blue flights, amber roads |

All three use only system and local fonts: no font downloads, no icon libraries, no new dependencies.

## Accessibility (measured with `tools/qa.js` in the browser)

| Check | Result |
|---|---|
| Horizontal scroll at 1440 and 390, light and dark (12 runs) | None |
| WCAG AA text contrast (about 210–240 text elements per page per run) | 0 failures in all 12 runs (photo areas excluded; all text on photos sits on opaque surfaces) |
| Clipped or off-screen text | None |
| Controls under 44px (selects, summaries, primary links, nav) | None. Inline text links are 40px |
| Keyboard focus (real Tab presses, Wayfinding) | Every control shows a 3px focus ring. Editorial and Atlas use the same `:focus-visible` rule at 2px |
| Duplicate grade letter | Fixed during QA (it read "A A historical snow"). Screen readers now hear "Historical snow grade A, Excellent" |
| Semantics | One h1; h2 per section; h3 per result; real `<select>`, `<details>`, `<table>` with captions; route strips have text alternatives; maps are `role="img"` with descriptive labels |
| Historical vs current vs forecast | Snow grades always say "historical" / "not a forecast". "On the ground now" is labelled as a dated observation. There's no 16-day forecast in this snapshot for these dates, so none is shown |

**Not tested:**
- Windows and Android font fallbacks (Georgia, Segoe, Arial would replace Iowan, Avenir, Helvetica)
- an actual screen reader
- 768px and 1024px widths, beyond the breakpoint CSS

## Anti-template audit (pf-anti-template-audit)

**Observed strengths to protect (all three):**
- the single featured result, which is the first result rather than a re-ranking
- the route motif
- price labelled "Estimated round-trip flight + board bag"
- fare age with the "may be out of date" warning
- exclusions shown once
- the multi-mountain day plan
- the open-jaw sentence

**Concerns, as location → evidence → effect → adjustment:**
1. **Editorial `.index`:** the rank numbers 02 and 03 are small and muted. They tell readers the order is the sort, not editorial picks. Keep them, but never style them as "award" numerals.
2. **Editorial `.feature` photo plate:** at 4:1 it is 360px tall at 1440, which pushes the price below the fold on short laptop screens. Cap it at around 280px in production.
3. **Wayfinding `.line` diagram:** a heavy 4px rail plus boxed labels on every day. Fine for 6 days; a 7-night trip would get dense. Consider a lighter rail on ski-only days.
4. **Wayfinding phone comparison table:** collapses to stacked rows, so the two options are no longer side by side. Test a two-column mini table on phones.
5. **Atlas featured locator:** the RNO → resort road leg is nearly invisible at the LAX scale. Use an inset (airport + resort only) or drop the flight leg from the featured map.
6. **Atlas contour band:** decorative and correctly isolated. Don't let it spread to cards: it would become texture for its own sake.
7. **All, "Fare about usual" chip:** fine as text. Keep it from becoming a coloured badge.
8. **All, prototype controls:** these are static. Production must keep the existing IDs and `localStorage` keys.

**Top 3 moves, whichever direction is chosen:**
1. Keep one expressive moment per screen: the photo plate, the route strip or the locator, not all three.
2. Keep prices and codes in one tabular sans everywhere.
3. Make "historical" a consistent visible tag, not only a phrase.

**Don't:**
- apply the Sierra-at-Tahoe photo, or any stock photo, to other resorts
- draw "maps" without coordinates
- add contour texture behind data
- turn rank numbers into badges
- use colour as the only difference between flight and road

## Design critique (pf-design-critique, 0–2 per criterion, from the rendered prototypes)

| Criterion | Editorial | Wayfinding | Atlas |
|---|---|---|---|
| First-glance comprehension | 2 | 2 | 2 |
| Choice architecture (comparison, no duplicated featured result) | 1: the index is good, but the feature is tall | 2: the timetable is best for comparing | 1: three-column cards are comfortable but slower to compare |
| Visual identity (ski travel, not generic) | 2 | 2 | 2 |
| Trust (estimates, fare age, historical, caveats) | 2 | 2 | 2 |
| Accessibility | 2 | 2 | 2 (map text kept at ≥12px equivalent; maps have text alternatives) |
| Responsive (390 to 1440, light and dark) | 2 | 1: comparison tables lose side-by-side on phones | 1: the featured locator is weak on phones |
| Implementation economy | 2: CSS plus markup | 2: CSS plus markup | 1: SVG locator code plus airport data |

**Web interface guidelines (offline Vercel rules), all three files:**
- **Pass:**
  - skip link, labels, `:focus-visible`, `tabular-nums`, `width`/`height` on images, `fetchpriority` on the hero image
  - `color-scheme` and `theme-color`, explicit `select` colours
  - no `transition: all`, no animation at all
  - "→" and "…" typography
- **Gap 1:** `theme-color` is static. It doesn't switch with the forced dark theme in Editorial and Atlas.
- **Gap 2:** the URL doesn't reflect filter state. That's the same as the current site, and out of scope for this round.
- **Gap 3:** Editorial and Atlas show plan totals as definition lists, one per plan. They're readable, but a single table with row headers (as in Wayfinding) would let screen readers compare plans.

## Comparison matrix

| | Editorial | Wayfinding | Atlas |
|---|---|---|---|
| Distinctive identity | High | High | High |
| Destination appeal | **Highest** (photo + type) | Lowest | Medium-high (geography) |
| Price and snow readability | High | **Highest** | High |
| Single-mountain scanning efficiency | Medium (tall feature, ruled index) | **Highest** (timetable) | Medium (cards) |
| Multi-mountain clarity | High (feature + day list) | **Highest** (line diagram + comparison table) | High (map explains the driving trade-off) |
| Season-planning compatibility | Good (two plan columns) | **Best** (timetable comparison) | Good |
| Mobile usability | **Best** | Good (tables stack) | Good (locator weak) |
| Dark mode | Good (warm, calm) | Good (strong, a little severe) | **Best** (night-chart palette) |
| Implementation complexity | Low | Low | Medium |
| Performance | One image; system fonts | One image; system fonts | One image plus small inline SVGs; system fonts |
| Maintainability | High | High | Medium (airport coordinates, projection code) |

## Recommendation (with trade-offs)

No single winner. They're good at different jobs:
- **Wayfinding** is the strongest tool. It makes comparison and multi-mountain decisions fastest, but it's the least inspiring.
- **Editorial** is the strongest identity for a portfolio piece and for first impressions, but it costs vertical space and leans on photography Powder Fares mostly doesn't have.
- **Atlas** has the most original idea. Its map explains the round-trip vs open-jaw driving trade-off better than any text, but it costs the most to build and keep honest.

**Possible hybrid (not built, per the brief):**
- Wayfinding's grid, route strip, timetable and multi-mountain comparison table as the structure
- Editorial's serif for destination names only, plus the captioned photo plate for verified resorts
- Atlas's locator only inside the multi-mountain card, where geography changes the decision

## Proposed next stage (needs approval)

1. Choose a direction or the hybrid.
2. Write a short token spec. Map the new tokens onto the existing `site/style.css` variables (`--bg`, `--card`, `--ink`, `--muted`, `--line`, `--accent`) so selectors don't break.
3. **Implement in order.** Each step goes on a branch with screenshots and tests:
   1. `style.css` tokens and type
   2. `cards.js` featured and compact markup
   3. `clusters.js` presentation only (`card()`, `timeline()`, `modeBlock()`)
   4. `quiz.js` `planCard()` and the planner styles
4. **Leave untouched:**
   - `planner-core.js`, `cluster-core.js`, `quiz-core.js`
   - pricing, scanning, data, workflows
   - existing `localStorage` keys
5. **Tests:** the existing JS and Python suites must pass unchanged. Add presentation tests like `tests/cards-cases.js` for any new markup.
6. **Approval gate** before merge: screenshots at 375, 768, 1280 and 1440, light and dark, plus a keyboard pass.

## Limitations of this round

- **Screenshots:** the browser screenshots exist only in this session; the sandbox can't save them to the repo. Use the comparison page to see the actual rendered pages at 1440 and 390 in both themes.
- **Fonts:** fonts differ by OS. All three were checked in Chrome on macOS only.
- **Controls:** they're static.
- **Snapshot age:** relative fare ages ("checked 1 h ago") are as of extraction.

## Product issue found while extracting content (not a design issue)

The season quiz dropped **1,155 of 1,438** candidate fares as "older than 4 days":
- `quiz-core.js` drops fares older than 96 hours
- since the four-runs change, the scanner re-checks trips more than 75 days out only every 7 days, and trips 31–75 days out every 4 days

So most far-out trips are invisible to the season planner for part of each week. That's a separate fix: either align the quiz's staleness limit with the refresh schedule, or show those fares with an age warning.
