# 02 — Design System (copied from abdulhadi.cc, 24 Nov 2026)

> Colours and fonts below are **visual approximations** sampled from
> screenshots — the reference site's stylesheet was not accessible, so
> treat hex values as "close, verify by eye" and tune until the site
> *looks* like the reference. Do not present these hex codes as the
> reference site's exact values.

## Theme

**Dark hero/footer + light body.** Not a full dark theme. Rhythm:
dark hero → white → pale-mint → white → dark inset panel → white →
dark CTA/footer. Alternate section backgrounds to pace long pages.

## Colours

| Token | Value | Use |
|---|---|---|
| Dark teal (hero/footer/panels) | `#0E3A37` – `#123F3C`, deeper `#0B2E2C` | Hero, footer, dark inset panels |
| Hero diagonal lightening | `#1A4A46` (top-left) | Subtle hero gradient + faint white grid lines / `+` marks |
| Accent teal-green | `#0FA08A` / `#0EA47E` | Links, hover card fill, active filter pill |
| Bright green | `#34D399` / `#3ED598` | Second line of H2s, stat numbers, eyebrow `✦` on light bg |
| Light mint | `#7BE3B0` / `#86EFAC` | Gradient end, highlights |
| Primary CTA gradient | `linear-gradient(90deg, #17B890, #7EF0A8)` | Pill CTA, white text, white circular `↗` badge at right end |
| Light backgrounds | `#FFFFFF`; pale-mint section `#E7F4EE` / `#E9F5F0`; pale grey-green card `#F3F5F4` / `#F4F6F5` | Body sections and cards |
| Headings | `#0F1513` / `#111827` | H1–H3 on light |
| Body text | `#5B6663` – `#6B7280` | Paragraphs on light |
| Text on dark | White headings; muted sage `#B8CFC8` / `#9FB8B1` body; breadcrumb `#8AA8A0` | Dark sections |
| Borders | `#E3E8E6` (light); translucent white 15–20% (on dark) | Hairlines, card borders |
| Chat badge red | `#EF4444` | Floating chat widget badge only |

## Typography

- **Sans (headings + body):** Inter-like neutral grotesque (use **Inter**
  via `next/font`). Tight tracking. H1 ~56–64px / 700–800; H2 ~40–48px /
  700; H3 ~24–28px / 600; body ~16–17px / 400; line-height ~1.6–1.7.
- **Serif accent:** bold italic serif for the logo and hero signature
  ("Muhammad Taha") — use **Instrument Serif** italic (Playfair-style).
- **Eyebrows:** sans, uppercase, ~12–13px, letter-spacing 0.15–0.2em,
  weight 500–600, prefixed with `✦` (e.g. `✦ SERVICES`).
- **H2 pattern:** two lines; second line in bright green
  (e.g. "Services / *Offered*").
- **Meta labels:** tiny uppercase tracked sans
  (e.g. `WORK / REPORTED PERIOD`, `FEATURED / REACT NATIVE / PAKISTAN`).

## Layout

- Max content width **1180–1200px**, centred.
- Section padding **80–110px** vertical; card gaps **20–24px**.
- Radius: cards/images **20–24px**; buttons/nav/filter pills fully
  rounded (**999px**); small chips pill-shaped; icon badges circular.
- Buttons: primary = gradient pill + white arrow disc; secondary/ghost =
  white pill with teal text on dark, or white-outline pill in the nav;
  text links teal/green with `↗`.
- **Header/nav:** floating centred pill (translucent teal-grey, thin
  light border) with italic-serif name left, links
  Home / About / Services⌄ / Work / Locations / Tools⌄ / Contact,
  active page marked with a `•` dot + light-green text, "Let's talk ↗"
  pill at right. **Not sticky** — disappears on scroll down. Only fixed
  element: bottom-right chat/WhatsApp widget.
- **Section rhythm:** eyebrow + H2 + short intro, then a 2/3/4-column
  card grid or a split text/image row.

## Motion / smoothness (the "smoothness" Taha asked about)

- **Scroll reveal:** cards below the fold fade + blur in gently when
  scrolled into view (Framer Motion `whileInView`, opacity 0→1,
  blur 6px→0, y 24→0, ~0.6s, `easeOut`). No hard pops, no parallax.
- **Hover:** service cards flip from pale grey to solid teal-green with
  white text, white circular icon badge and a lifted shadow; "Explore
  service ↗" chip inverts to white/teal. Filter pills and links change
  state the same way. Transition ~0.3s.
- **FAQ:** collapsible accordions (smooth height animation).
- **Nav dropdowns:** `⌄` chevrons.
- **No** loading spinner, hero entrance animation, or parallax.
- **Performance:** the reference feels fast after load; keep it fast —
  `next/image`, no layout shift, minimal JS.

## Components to build (shared)

`Navbar` (floating pill) · `Footer` (dark, 5-column, map embed on
homepage only) · `SectionHeading` (eyebrow + two-line H2) ·
`ServiceCard` (hover flip) · `NumberedCard` (01–04 with pale-mint
number disc) · `StatCallout` (big teal number + source link) ·
`CaseCard` (screenshot in white frame + WORK/REPORTED PERIOD meta) ·
`FaqAccordion` · `CtaBand` (gradient pill CTA) · `CityPills` ·
`FilterPills` (solid-teal active state) · `GlassCard` (hero, faint
grid + `+` marks).

## Responsive

- Desktop 1919px reference; container 1200px; grids 2–4 columns.
- Under 1024px: nav becomes a hamburger; grids stack to 1 column;
  H1 ~40px, H2 ~32px; section padding 56–64px.
- Mobile (390px) must be checked visually before desktop polish.
  (The reference's mobile behaviour was not directly verified.)
