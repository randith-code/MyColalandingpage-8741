# My Cola — Design System

Retro-Americana soda advertising, translated to a modern one-page site. Inspiration: chunky
diner/burger-brand poster layout — cream paper, oxblood red blocks, marquee headlines, rotated
sticker badges, scrolling tickers.

## Palette

| Token | Hex | Use |
|---|---|---|
| `--cream` | `#F6E7CF` | primary page background |
| `--cream-deep` | `#EBD5B3` | secondary surfaces, halftone dots |
| `--red` | `#C4192A` | brand red — blocks, buttons, marquee bars |
| `--red-deep` | `#8E0F1C` | shadows, borders, section 2 base |
| `--maroon` | `#3A0A0C` | body text on cream, hard drop shadows |
| `--yellow` | `#F5B324` | accent — ticker, badges, underlines |
| `--ink` | `#1A0F0D` | max-contrast text |

Rule: cream dominant in section 1, red dominant in section 2. Yellow only as accent (ticker,
sticker, small caps) — never as a large field.

## Typography

- Display: **Alfa Slab One** — headlines, wordmark. Tight tracking (-0.02em), line-height 0.88,
  uppercase, hard offset shadow in `--maroon`.
- Body / UI: **Poppins** — 400/500/600/700. Body 17–19px, line-height 1.65.
- Micro caps: Poppins 600, 11–13px, `letter-spacing: 0.22em`, uppercase.
- Fluid display scale via `clamp()`: hero 3.2rem → 8.5rem.

## Layout

- Full-bleed sections, content max-width 1240px, 24px gutters.
- Asymmetric: hero headline is split into two marquee lines with the can breaking across them.
- Grid-breaking devices: rotated sticker badges (-8° / +6°), overlapping arch frame, sunburst
  rays behind the product.
- Borders are heavy (3–4px solid) with 6px hard offset shadows — no soft shadows anywhere.
- Radii: pills (999px) for buttons/badges, arch (999px top) for image frames, 0 for blocks.

## Backgrounds

Layered: base flat color + SVG noise/grain overlay at 5–8% + repeating radial halftone dots
(red on cream, cream on red) + conic sunburst rays behind the hero can.

## Motion

One orchestrated page-load: staggered `reveal` (translateY 24px + fade, 90ms steps) for
eyebrow → line 1 → can → line 2 → CTA → badges. Continuous: infinite ticker marquee, slow
can bob (6s), sticker spin (14s). CSS-only, `prefers-reduced-motion` respected.

## Components

- `.btn-primary` — red fill, cream text, 3px maroon border, 6px hard shadow, presses down on hover.
- `.btn-ghost` — transparent, maroon border, fills yellow on hover.
- `.sticker` — circular/pill badge, rotated, yellow or cream, maroon border.
- `.ticker` — full-bleed bar, infinite horizontal scroll, display font, bullet separators.
- Feature rows — oversized numeral in outline type + title + one-line copy, divided by 3px rules.

## Sections (2 total)

1. **Hero** — red top nav, sunburst + can, split marquee headline, CTAs, sticker badges,
   yellow ticker footer bar.
2. **Why My Cola** — red field, arch-framed glass photo with spinning sticker, three numbered
   feature rows, stat trio, cream footer strip with outlined wordmark.
