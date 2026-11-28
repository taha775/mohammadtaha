# 03 — Sitemap & Pages (Next.js App Router routes)

Reference: abdulhadi.cc has 40 pages. Taha's version keeps the same
shape, adapted to a developer portfolio. **38 routes in v1.**

## Route map

| # | Route | Page type | Purpose |
|---|---|---|---|
| 1 | `/` | Homepage | Positioning, services, process, featured project, cities, journal, FAQ, CTA |
| 2 | `/services` | Hub | 4 core services framed as problems + comparison table |
| 3 | `/services/app-development` | Service | React Native app development |
| 4 | `/services/backend-apis` | Service | Backend, APIs, databases |
| 5 | `/services/ai-apps` | Service | AI features, AI models, chat/voice/vision in apps |
| 6 | `/services/local-seo` | Service | Local SEO + GBP (adapted from reference) |
| 7 | `/services/aeo-geo` | Service | AEO & GEO — AI search visibility (adapted from reference) |
| 8 | `/services/web-development` | Service | Next.js websites & web apps **[ADDITION]** |
| 9 | `/work` | Hub | Project library with filter pills (All / Apps / AI / Web / SEO) |
| 10 | `/work/[slug]` | Case study | One project per page — `[FILL IN]` real projects only |
| 11 | `/apps` | Hub **[ADDITION]** | Taha's own apps / app ideas showcase |
| 12 | `/about` | About | Bio, focus areas, values, fit |
| 13 | `/locations` | Hub | 9 city briefs (remote collaboration, no offices) |
| 14–22 | `/locations/[city]` | City ×9 | Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Bahawalpur, Gujranwala, Sialkot — same template, distinct angle each (see below) |
| 23 | `/tools` | Hub | Index of 8 free browser-only tools |
| 24 | `/tools/app-idea-validator` | Tool **[ADDITION]** | Score an app idea (problem, audience, monetisation) |
| 25 | `/tools/json-formatter` | Tool **[ADDITION]** | Format/validate JSON for APIs |
| 26 | `/tools/localbusiness-schema-generator` | Tool | LocalBusiness JSON-LD (from reference) |
| 27 | `/tools/app-store-keyword-checker` | Tool **[ADDITION]** | ASO keyword checklist for Play Store / App Store |
| 28 | `/tools/google-review-link-generator` | Tool | Place ID → direct review link (from reference) |
| 29 | `/tools/google-review-qr-code-generator` | Tool | Review link → downloadable PNG QR (from reference) |
| 30 | `/tools/google-maps-embed-generator` | Tool | Maps embed → responsive iframe code (from reference) |
| 31 | `/tools/gbp-utm-link-builder` | Tool | UTM-tagged GBP link (from reference) |
| 32 | `/tools/exif-data-remover` | Tool | Strip EXIF/GPS from images, client-side (from reference) |
| 33 | `/tools/geotag-image-online` | Tool | Add GPS EXIF to JPEG, client-side (from reference) |
| 34 | `/blog` | Blog index | Journal — start with 2–3 real posts, no filler |
| 35 | `/faqs` | FAQ | ~18 consolidated questions |
| 36 | `/contact` | Contact | Enquiry form + WhatsApp + email |
| 37 | `/privacy-policy` | Legal | Data, form storage, analytics |
| 38 | `/terms` + `/disclaimer` + `/cookie-policy` | Legal | Terms, results disclaimer, cookies |

> The reference's `/pakistan-business-citation-sites/` (65-entry directory
> table) becomes Taha's **resource page** `/resources/pakistan-business-citation-sites`
> — keep it, it is the site's biggest traffic page. Optional in v1 if
> time is short, but do not drop the idea.

## Shared page skeleton (most content pages)

Hero/intro → "the problem" (numbered 01–04 cards) → numbered details →
scope/context → process (3–4 steps) → FAQs → CTA → footer.
City pages use the reference's 16-part template (hero with city angle →
service model → business context → 3 named problems → 3-step approach →
use cases → services → bio block → deliverables → process → project
evidence → coverage → starting exercise → AEO Q&As → brief contents →
city FAQ). Keep the skeleton; rewrite every word for Taha.

## Homepage sections (in order — copy the reference rhythm)

1. Dark-teal hero: eyebrow `APP DEVELOPMENT · BACKEND · AI APPS · SEO`,
   H1 "Software Engineer & App Developer in Pakistan", intro, gradient
   "Book a Consultation ↗" CTA; right side portrait + glass card
   ("⌖ Your idea. / A clearer product direction. / Strategy ·
   Build · Launch") + italic-serif signature "Muhammad Taha".
2. Stat strip "Work you can look into." — 3 real stats only
   (`[FILL IN]` — e.g. apps shipped, years, stores). No invented numbers.
3. Problem cards 01–04 (idea but no app / app but no users / backend
   keeps breaking / AI feature nobody uses).
4. Services 2×2 (or 3×2 with the 6 services).
5. "One product. One connected build." — 01 Idea → 02 Design →
   03 Build → 04 Launch & measure.
6. App development section, backend section, AI section (one each,
   like the reference's GBP and AEO/GEO sections).
7. About/principles (Clear communication / Agreed priorities /
   Client-owned accounts / Evidence with context).
8. Scope 01–04 (one screen / several screens / full app / store + ASO).
9. Process 01 Audit & understand → 02 Prioritize & agree →
   03 Build & implement → 04 Measure & refine.
10. Measurement cards (Work completed / Visibility / User actions /
    Next priorities).
11. Featured project (screenshot in pale-mint panel + WORK/REPORTED
    PERIOD meta).
12. City pills (Lahore, Karachi, Islamabad…).
13. Journal (2 cards), 6 FAQs, dark CTA + map, 5-column dark footer.

## City page angles (adapt the reference's, for a developer)

| City | Angle |
|---|---|
| Lahore | From an idea to a launched app |
| Karachi | The right app for the right audience (multi-branch / multi-team) |
| Islamabad | Explain the product before the first build (B2B/SaaS) |
| Rawalpindi | Make the scope understandable (twin-city coverage) |
| Faisalabad | Separate a product idea from a service business |
| Multan | Answer the question before the first call (WhatsApp-first) |
| Bahawalpur | Help a first-time client decide |
| Gujranwala | Turn a vague request into a clear build brief |
| Sialkot | One business, two audiences (local + export buyers) |

Every city page states: remote collaboration, no local walk-in office.
