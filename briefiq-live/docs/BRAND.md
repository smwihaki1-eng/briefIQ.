# BriefIQ — Brand Identity Reference

One file with everything: logo, colors, type, shape language, motion, voice.
Compiled 2026-07-12 from the shipped site (`index.html`, `css/*.css`, `js/doodle-trail.js`).
When code and this document disagree, the code is the truth — update this file.

---

## 1. Logo

**Primary wordmark — "briefiq."**
- Text: lowercase `briefiq` + orange period
- Font: **Archivo Black**, letter-spacing −1px
- Wordmark color: `#1B4BFF` (logo blue) · period: `#FF4D00` (CTA orange)
- Sub-line: `CREATIVE INTELLIGENCE OS` in **Space Mono**, 8.5–9px, letter-spacing 1.6px, `#111`
- Used on: landing sidebar, mobile top bar, login, support, admin

**App sticker mark — "BriefIQ"** (app.html only)
- "Brief" cream on red sticker + tilted "IQ", font **Titan One** (`.slogo` in `css/studio.css`)
- Treat as the app's in-product mark, not the marketing wordmark

**Favicon:** rounded square `#1B4BFF` with white lowercase "b" (inline SVG in each page head)

**Social/OG image:** `assets/og-image.png` (1200×630) — headline + Brief Health scorecard.
Editable source: `assets/og-image.svg` (regenerate PNG: `sips -s format png og-image.svg --out og-image.png`)

**Signature doodles** (part of the identity, all `#FF4D00` or `#1500FF`):
- Orange coil scribble replacing letters (hero "ly~ing")
- Blue squiggle-arrow doodle
- Spinning asterisk ✳ (used as bullet, decoration, and the ✳ prefix on every section kicker)
- Mouse trail: orange squiggle line + **blue** (`#1500FF`) rotating asterisk head (`js/doodle-trail.js`)

---

## 2. Color palette

### Core brand
| Color | Hex | Role |
|---|---|---|
| Design Blue | `#1500FF` | Primary brand color — statement bands, Pro card, scorecard, links hover, doodle head |
| Logo Blue | `#1B4BFF` | Wordmark, sidebar card 01, blue ribbon, favicon |
| CTA Orange | `#FF4D00` | Every primary action button, logo period, kicker asterisks, checkmarks |
| Ink | `#0d0d0d` | Dark panels, footer, borders, hard shadows |
| Paper | `#f0eee9` | Page background (warm off-white) |

### Card / accent brights (the neo-brutalist set)
| Color | Hex | Role |
|---|---|---|
| Orange-red | `#FF5219` | "Who it's for" card 03, accents on dark |
| Marquee Red | `#E8262B` | Red ribbon marquees |
| Amber | `#FFB800` | Card 02, "Most popular" badge, yellow hero blocks |
| Green | `#00A651` | Card 04 / pricing hero, table checkmarks |
| Bright Green | `#3DFF7E` | Checks & accents on dark/blue backgrounds only |
| Lime | `#C6FF3D` | "Offline engine" pill |
| Purple | `#9B51FF` | "Analyse a Brief" sidebar CTA, Manual Mode |
| Purple hover | `#8A3DF5` | Hover state of purple CTA |

### Text
| Color | Hex | Role |
|---|---|---|
| Headline ink | `#2b2b28` | Big Anton headlines on light |
| Body | `#33322e` | Long-form paragraphs |
| Secondary | `#55534e` | Card body text, labels |
| Muted (light bg) | `#6b6b64` / `#6c6a62` | Mono micro-labels on white/paper (WCAG AA — do not lighten) |
| Muted (dark bg) | `#8a8a83` | Mono micro-labels on `#0d0d0d` only |
| Body on dark | `#c9c9c9` | Paragraphs on ink panels |
| Off-white on dark | `#f2efe8` | Headlines on ink panels |
| On-blue tints | `#b9c2ff` (labels) / `#dbe4ff` (body) | Text on `#1500FF` |

**Contrast rules:** dark text on brights (`#0d0d0d`/`#111`, or the tuned darks `#33150a` on orange, `#4a3400` on amber, `#002a10` on green). `#3DFF7E` and `#8a8a83` are dark-background-only. Muted grays on light backgrounds must be `#6c6a62` or darker.

---

## 3. Typography

| Font | Weights | Role |
|---|---|---|
| **Anton** | 400 (single) | Display headlines — always UPPERCASE, tight line-height (.94–1.1). Hero 104px, page titles 76–96px, section titles 40–52px, card titles 29–34px, prices 40–42px. Never bold (font-weight:400 — faux-bold distorts it) |
| **Archivo Black** | 400 | Logo wordmark only |
| **Space Grotesk** | 400 / 500 / 700 | Everything else — body 13–19px, buttons 700 |
| **Space Mono** | 400 / 700 | Kickers, micro-labels, ALL-CAPS eyebrow text (8.5–12px, letter-spacing 1–2px), always with a `✳` prefix on section kickers |
| **Titan One** | 400 | App sticker logo only (app.html) |

Loaded from Google Fonts with `display=swap`. Per-page links carry only the families that page uses.

**Kicker pattern:** `✳ 01 — SECTION NAME` — Space Mono, uppercase, letter-spacing 2px.

---

## 4. Shape & surface language

- **Cards:** border-radius **22px**, generous padding (26–38px)
- **Small cards / inputs:** radius **12–16px**
- **Pills (buttons, tags, ribbons):** radius **100px**
- **Borders:** `1.5px solid #111` on light surfaces
- **Hard shadow (signature):** `7px 7px 0 #0d0d0d` — flat, no blur
- **Grid-paper texture:** repeating 58px line grid over colored heroes
- **Marquee ribbons:** full-width `100px`-radius bars with scrolling text, separators `⚡` `◆` `✳`
- Flat color always — no gradients

## 5. Motion

Keyframes (`index.html`): `marq` (marquee scroll), `rise` (entrance), `popIn`, `spinRing` (asterisk spin), `coilDraw` (scribble draw-on), `bob`, `wiggle`, `floaty`, `pulse`.
Hover: small translates (−2/−3px), hard-shadow reveals, color swaps. Transitions .15–.22s.
**All motion respects `prefers-reduced-motion: reduce`** (global kill-switch + doodle-trail opts out).

## 6. Voice

- Diagnostic, confident, a little confrontational: "The brief is lying to you. We find the truth."
- Diagnose-before-prescribe framing everywhere; "senior planning department" energy
- Short declaratives; em-dashes; sentence case body with UPPERCASE display
- Honest about limits ("BILLING NOT LIVE YET", "works offline, no keys needed")
- Africa-first, emerging-markets-native positioning — "built from Nairobi to Jakarta, not adapted from New York"

## 7. Do / Don't

- ✅ Anton for display, never for body; Space Mono only for micro-labels
- ✅ One orange CTA per view; purple is reserved for "Analyse a Brief" in the sidebar
- ✅ Hard shadows, flat brights, 1.5px ink borders
- ❌ No gradients, no blurred shadows, no faux-bold Anton
- ❌ Never claim "Powered by Stripe"/payment collection until billing is live
- ❌ Don't put `#3DFF7E` or `#8a8a83` text on light backgrounds (fails contrast)
