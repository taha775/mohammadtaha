# 07 — Build Prompts for Antigravity (run in order)

Copy one prompt at a time into Antigravity. Check the result in the
browser before the next prompt. The agent has `AGENTS.md` and this
`docs/` folder in the project.

## Prompt 1 — Scaffold

> Set up the project exactly as described in `docs/AGENTS.md` and
> `docs/01-project-brief.md`: Next.js 14+ App Router, TypeScript strict,
> Tailwind CSS, `next/font` (Inter + Instrument Serif), Framer Motion.
> Create the folder structure (`app/`, `components/`, `lib/`, `content/`),
> install dependencies, and confirm `npm run build` passes with an
> empty homepage.

## Prompt 2 — Design system

> Implement the design system in `docs/02-design-system.md` as Tailwind
> theme tokens and shared components: colours, fonts, radius, spacing,
> `SectionHeading` (eyebrow + two-line H2), gradient pill CTA,
> `NumberedCard`, `ServiceCard` (hover colour-flip), `StatCallout`,
> `FaqAccordion`, floating pill `Navbar`, dark `Footer`. Build a
> `/design-preview` page showing every component, and verify it visually
> at 390px and 1440px.

## Prompt 3 — Homepage

> Build the homepage (`/`) exactly per `docs/03-sitemap-and-pages.md`
> section  "Homepage sections", using the components from Prompt 2 and
> placeholder copy marked `[FILL IN]` where real details are missing.
> Hero with portrait placeholder + glass card, stat strip, problem cards
> 01–04, services grid, 4-step process, measurement cards, featured
> project panel, city pills, journal cards, 6 FAQs, dark CTA + footer.
> Verify build + visual check.

## Prompt 4 — Services

> Build `/services` (hub) and the 6 service pages in
> `docs/04-services-and-additions.md`, following the shared page skeleton
> in `docs/03-sitemap-and-pages.md` (hero → problem → 6 included items →
> process → FAQs → CTA). Add the comparison table on the hub page.
> Every service page: unique title/meta + Service JSON-LD.

## Prompt 5 — Work, Apps & About

> Build `/work` (project library with filter pills) and `/work/[slug]`
> (case-study template: snapshot → outcome → workstreams → limits →
> FAQ), `/apps` (app showcase), and `/about` (bio, 4 focus areas,
> Clear/Considered/Accountable values, FAQs). Use only `[FILL IN]`
> placeholders for projects — do not invent any project, client or number.

## Prompt 6 — Locations

> Build `/locations` (hub of 9 city briefs) and the 9 city pages from
> `docs/03-sitemap-and-pages.md`, using the shared city template with
> each city's distinct angle. Every city page states remote collaboration
> and no walk-in office. Add `areaServed` JSON-LD per city.

## Prompt 7 — Tools

> Build `/tools` (hub) and all 10 tools in `docs/05-tools-specs.md`
> using the shared `ToolLayout`. All tools run 100% client-side, no
> sign-up, no upload. Test each tool in the browser with a real input
> (e.g. generate a QR, format JSON, strip EXIF from a test image).

## Prompt 8 — Blog, FAQs, Contact, Legal

> Build `/blog` (index, 2 starter posts as `[FILL IN]` drafts — do not
> invent article text), `/faqs` (18 questions, FAQPage schema),
> `/contact` (enquiry form with validation, Urdu welcome note, no
> password field, WhatsApp + email channels), and the 4 legal pages
> (`/privacy-policy`, `/terms`, `/disclaimer`, `/cookie-policy`).

## Prompt 9 — SEO & launch

> Implement everything in `docs/06-seo-and-indexing.md`: sitemap +
> robots, per-route metadata + canonical + OG, JSON-LD, `next/image`
> everywhere, Lighthouse check (Performance ≥ 90 mobile), 390px visual
> check on every page, `npm run build` clean. List any remaining
> `[FILL IN]` placeholders for Taha to fill before launch.
