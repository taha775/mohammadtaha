# 06 — SEO & Indexing Plan (for the new Next.js site)

## What the reference does (copy it)

- WordPress + Rank Math sitemap: `sitemap_index.xml` → post + page
  sitemaps; `robots.txt` allows all except `/wp-admin/`, lists the sitemap.
- Every page: unique title + meta description, canonical, Open Graph.
- JSON-LD: LocalBusiness on tool/service pages; Person on About.
- Honest measurement language everywhere (no guaranteed outcomes).
- City pages target "service + city" keywords; tools pages target
  "[tool] online / generator / free" keywords.

## Next.js implementation

1. **`next-sitemap`** (or App Router `app/sitemap.ts` + `app/robots.ts`):
   generate `sitemap.xml` with every route in `03-sitemap-and-pages.md`,
   `lastmod` = build date, `changefreq` monthly (weekly for `/blog`).
2. **`robots.ts`:** allow all, disallow `/api/` (if any), point to the sitemap.
3. **Metadata API:** `generateMetadata` per route — unique title
   (≤ 60 chars) + description (≤ 155 chars), canonical, OG image
   (1200×630, one shared template with page title).
4. **JSON-LD per page type** (inline `<script type="application/ld+json">`):
   - All pages: `Person` (Muhammad Taha, jobTitle, sameAs: GitHub/LinkedIn).
   - Service pages: `Service` (+ `provider` Person).
   - City pages: `Service` + `areaServed` (City, PK).
   - Tools: `WebApplication` (applicationCategory, offers price 0).
   - FAQs: `FAQPage` schema from the accordion content.
5. **Performance:** `next/image`, font subsetting, no render-blocking
   third-party scripts in v1.

## Indexing plan (after launch — Taha's own process)

1. Add the property in Google Search Console (his account
   zhentechsolutions31@gmail.com), submit `sitemap.xml` once.
2. Request indexing via URL Inspection, **in order, ~10–11 URLs per day**
   (Google's daily quota — his own experience: ~5–11 successful
   requests/day, then quota blocks and URL Inspection itself can block).
   Start with `/`, `/services`, `/about`, `/contact`, then services,
   then tools, then city pages.
3. Keep going even if quota shows (his standing instruction), but stop
   a batch if URL Inspection itself blocks — retry next day.
4. Track progress in a file like his gramstocups/classrooomscreens
   progress files: date, batch, succeeded / quota / errors, next resume
   point. Never re-submit the sitemap.
5. Blog: publish 1 real post per week minimum; request indexing for
   each new post the same day.

## Keyword targets (starter set — verify with a keyword tool before finalising)

- "React Native developer Pakistan", "mobile app developer Pakistan",
  "AI app developer", "app developer Lahore/Karachi/Islamabad",
  "Next.js developer Pakistan", "local SEO expert Pakistan",
  "AEO GEO services Pakistan", "Google Business Profile expert Pakistan".
- Tools: "localbusiness schema generator", "google review link generator",
  "google review qr code generator", "exif remover online",
  "json formatter online", "app idea validator".
