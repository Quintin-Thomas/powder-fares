# Alpine Atlas: palette exploration (dark only)

Colour only. Layout, type, data and structure are identical in all three.

**View:**
- `palettes.html` has four views (desktop featured card, desktop compact cards, desktop multi-mountain, mobile featured + compact), side by side or stacked.
- Each palette also opens on its own: `alpine-atlas.html?palette=glacier|atlantic|indigo`.
- Without `?palette=` you get the previous midnight-navy version, for reference.

**Applies to all three:**
- **Photo is the strongest element:** 240px tall (170 on phones, was 190/130), lighter treatment (`brightness(.94)`, was `.82`), a shorter 36px fade, and the credit on an opaque chip.
- **Simpler contour band:** 3 faint, slow lines in a 22px band (was 6 lines in 40px).
- **Calmer buttons:** the filled button colour is a desaturated step of each accent, with dark text.
- **Visible control edges:** a dedicated `--ctl-border` token gives select and button outlines at least 3:1.
- **Theme colour:** the browser `theme-color` follows the palette background.

## Tokens (your starting values first; the rest are refinements)

| Token | A. Glacier Slate | B. Deep Atlantic | C. Midnight Indigo |
|---|---|---|---|
| Background | `#101820` | `#091B29` | `#101625` |
| Cards | `#1A2934` | `#122A3B` | `#1B2440` |
| Raised panels | `#243746` | `#1C3C51` | `#29334F` |
| Accent (links, eyebrows, selected) | `#7FB8D6` | `#82CDE4` | `#94ACDD` |
| Primary text | `#EAF1F5` | `#EDF5F8` | `#EEF0FA` |
| Muted / faint text | `#B2C2CD` / `#95A7B4` | `#ADC4D1` / `#90AABA` | `#B6BCD5` / `#989FBC` |
| Button / hover / button text | `#6EA6C2` / `#88B9D2` / `#0A141B` | `#6AB6CC` / `#86C7DA` / `#05131C` | `#8299CB` / `#9AAED8` / `#0B1020` |
| Card border / soft divider | `#3D5568` / `#2D4353` | `#34586F` / `#26465B` | `#434E73` / `#323C5C` |
| Control border (3:1) | `#6B8598` | `#5F8399` | `#6D7AA1` |
| Warning (amber) | `#EDBE84` | `#F1C083` | `#EEC086` |
| Road / ski labels | `#DDC08C` / `#B4D9EC` | `#E2C58B` / `#B9E6F2` | `#E0C590` / `#BFCFF0` |
| Focus ring | `#B9DDF0` | `#BCE8F4` | `#C6D3F3` |
| Contour band | `#1D2A35` | `#142C3E` | `#1E263C` |

No green anywhere. Warnings are warm amber in every palette, a different hue from the cool accents, and they always carry words ("may be out of date", "Winter roads").

## Measured contrast (WCAG; text needs ≥4.5, control edges ≥3)

| Pair | Glacier | Atlantic | Indigo |
|---|---|---|---|
| Primary text on card | 13.0 | 13.4 | 13.5 |
| Muted text on raised panel (tightest text pair) | 6.7 | 6.4 | 6.6 |
| Faint text on page | 7.2 | 7.2 | 6.9 |
| Link on card / on raised panel | 6.9 / 5.7 | 8.3 / 6.5 | 6.7 / 5.5 |
| Button text on button | 7.0 | 8.2 | 6.6 |
| Button against card (how much it stands out) | 5.6 | 6.5 | 5.4 |
| Warning on card / on raised panel | 8.7 / 7.2 | 8.9 / 7.0 | 9.1 / 7.5 |
| Control border against its panel | 3.9 | 3.7 | 3.6 |
| Focus ring against page | 12.5 | 13.3 | 12.0 |

`tools/qa.js` checked about 228 text elements per palette at 1440, 390 and 320 px: no contrast failures, no horizontal scroll, no clipping, and every control at least 44px.

## Design critique (pf-design-critique + offline web guidelines, colour lens)

| | A. Glacier Slate | B. Deep Atlantic | C. Midnight Indigo |
|---|---|---|---|
| Character on screen | Quietest and most "premium print": blue-grey surfaces recede, so the photo and the white prices carry the page | Most immersive and most clearly "blue": cards read as deep water; the cyan accent is lively | Most "evening app": the slight violet makes it feel refined but less alpine |
| Photo prominence | **Strongest.** The grey surfaces don't compete with the blue sky and lake in the photo | Good. The navy echoes the lake, so the photo blends into the card more | Good. Indigo contrasts with the photo's blues without echoing them |
| Price and data readability | High; white numbers on calm grey | High; the strongest link and button contrast | High |
| Warning vs accent separation | Clear (amber vs steel blue) | Clear (amber vs cyan) | Clear (amber vs periwinkle) |
| Interactive states | Button stands out at 5.6:1; the calmest | **Clearest:** 6.5:1 | 5.4:1. The periwinkle button sits closest to the card colour of the three |
| Risk | Can look slightly grey or flat on low-quality screens | Cyan can feel a touch "tech" if used more widely | Purple drift could look generic "dark SaaS" |
| Fits "ski travel, not dashboard" | 2/2 | 2/2 | 1/2 |

Web-guidelines items checked for all three:
- `color-scheme: dark` and `theme-color` per palette
- explicit `select` background and text colours
- `:focus-visible` rings
- no `transition: all`, no animation
- tabular numbers
- image `width`/`height` attributes

**Recommendation:**
- **A. Glacier Slate** best meets "photography is the strongest element" and "sophisticated, premium alpine".
- **B. Deep Atlantic** is the pick if you want the brand to read unmistakably blue and a little more energetic.
- I'd set aside **C. Midnight Indigo**: it is accessible, but the least alpine.

**Not tested:** Windows and Android font rendering, a real screen reader, and how these colours look on low-quality or uncalibrated screens.
