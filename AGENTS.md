# AGENTS.md — Muhammad Taha Portfolio (Next.js)

> Standing instructions for the Antigravity agent building this site.
> Keep this file at the project root. It outranks any generic default.

## Project

Build a personal portfolio website for **Muhammad Taha** — Software
Engineer, React Native & AI App Developer (4 years experience) — using
Next.js (App Router, TypeScript, Tailwind CSS). Design and structure are
modelled on abdulhadi.cc (see `docs/02-design-system.md` and
`docs/03-sitemap-and-pages.md`); copy the *structure and design system*,
never the reference site's text, brand, photos or case-study numbers.

## Stack (do not change without asking)

- Next.js 14+ App Router, TypeScript (strict), Tailwind CSS.
- `next/font` for fonts (Inter + Instrument Serif — see design system).
- Framer Motion for scroll reveals and micro-interactions only.
  No heavy animation libraries, no parallax.
- No backend, no database, no auth. All 8 tools run 100% client-side.
- Contact form: client-side validation + `mailto:` fallback; wire the
  real endpoint later (Formspree/Resend) — leave a single clearly-marked
  config value for it, do not hard-code a provider.
- Deploy target: Vercel. `next-sitemap` for sitemap + robots.

## Rules

1. **Never invent facts.** No fake clients, stats, testimonials, prices or
   case-study numbers. Unknown values stay as `[FILL IN]` placeholders.
2. **Honest tone, like the reference:** no "guaranteed #1 ranking",
   no "best developer" hype. State what is done, how, and what is measured.
3. **Follow the design system exactly** (`docs/02-design-system.md`):
   colours, fonts, radius, spacing, eyebrow + two-line H2 pattern,
   numbered 01–04 cards, gradient pill CTA, floating pill nav.
4. **Performance budget:** Lighthouse Performance ≥ 90 on mobile,
   no layout shift, images in `next/image` with explicit sizes,
   `next/font` (no external font CDN).
5. **Accessibility:** semantic HTML (`header`, `main`, `section`, `footer`,
   real `h1`–`h3` hierarchy, one `h1` per page), alt text on every image,
   keyboard-focusable nav/accordion, colour contrast ≥ 4.5:1 for body text.
6. **SEO on every page:** unique title + meta description, canonical URL,
   Open Graph tags, JSON-LD (Person + relevant service schema) — see
   `docs/06-seo-and-indexing.md`.
7. **Responsive first:** mobile 390px layout must be clean before desktop
   polish. Nav collapses to a hamburger under 1024px; grids stack to 1 column.
8. **One page at a time.** Build in the order in `docs/07-build-prompts.md`.
   After each step, verify with `npm run build` and a visual check; fix
   errors before moving on.
9. **File organisation:** `app/` routes per page, `components/` for shared
   UI (Navbar, Footer, SectionHeading, ServiceCard, FaqAccordion, CtaBand),
   `lib/` for tool logic and data, `content/` for page data as typed TS
   objects (no hard-coded copy inside components where avoidable).
10. **Do not** add a blog CMS, admin panel, payments, or a database unless
    Taha asks. Do not add tracking scripts (no GA) until he confirms.
