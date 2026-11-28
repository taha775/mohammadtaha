# 05 — Free Tools Specs (rebuild in Next.js, client-side only)

All tools are **free, no sign-up, processed in the browser**. No upload,
no backend storage, no API key. Every tool page shares this skeleton:
free/no-sign-up banner → what it does → 3-step how-to → limits/context →
4-item "Before you publish or share the result" checklist → FAQs →
CTA "Need help applying what you found?"

## From the reference (rebuild as-is)

### 1. LocalBusiness Schema Generator — `/tools/localbusiness-schema-generator`
- **Inputs:** business name, website URL, subtype, optional phone, image,
  hours, profile links; address + service area + coordinates optional.
  Use `PK` country code for Pakistani businesses.
- **Output:** editable LocalBusiness JSON-LD to copy; validate with
  Schema.org validator / Google Rich Results Test.
- **Limits:** valid JSON ≠ rich-result eligibility; do not invent review
  ratings; do not publish a private home address or fictional branches.

### 2. Google Review Link Generator — `/tools/google-review-link-generator`
- **Inputs:** official Google review link or full Place ID (`ChI…`);
  short format `g.page/r/…/review` supported.
- **Output:** direct, checkable review destination link.
- **Limits:** no business-name search, no automatic lookup, no paid API;
  ordinary Maps share links rejected; cannot post a review.

### 3. Google Review QR Code Generator — `/tools/google-review-qr-code-generator`
- **Inputs:** review link or Place ID; PNG size 512 / 1024 / 2048.
- **Output:** downloadable PNG QR, generated locally (use `qrcode` lib).
- **Limits:** no scan analytics, no editable redirect; neutral request
  only ("Share your experience" — no reward, no sentiment filtering).

### 4. Google Maps Embed Generator — `/tools/google-maps-embed-generator`
- **Inputs:** Google Maps embed iframe or `/maps/embed` URL (`pb`
  parameter) via Share → Embed a map; accessible iframe title; height.
- **Output:** customised responsive iframe code to copy.
- **Limits:** no API key/billing; ordinary share links and `/embed/v1`
  API URLs not supported.

### 5. GBP UTM Link Builder — `/tools/gbp-utm-link-builder`
- **Inputs:** destination URL + UTM source/medium/campaign (content
  optional). Example: source=google, medium=organic, campaign=gbp.
  Preserve existing query params/fragments; replace existing UTM values.
- **Output:** tagged website URL for the Google Business Profile.
- **Limits:** does not connect/install GA4; labels visits only.

### 6. GeoTag Image Online — `/tools/geotag-image-online`
- **Inputs:** genuine JPEG (PNG/WebP not supported) + signed decimal
  lat/long; "Read existing GPS" to inspect current metadata.
- **Output:** separate geotagged JPEG copy (write GPS, read back,
  offer download); original preserved.
- **Limits:** other EXIF retained; GPS metadata is not a Google
  verification signal; do not misrepresent a business.

### 7. EXIF Data Remover — `/tools/exif-data-remover`
- **Inputs:** JPEG or PNG (40 MP processing limit); choose JPEG/PNG output.
- **Output:** fresh copy without EXIF, GPS, XMP or comments; preview
  before downloading.
- **Limits:** JPEG re-encoding can change quality and loses transparency
  (use PNG for transparency); does not blur faces/plates/documents.

## Taha's new tools (additions)

### 8. App Idea Validator — `/tools/app-idea-validator` **[NEW]**
- **Inputs:** idea in one line, target user, problem it solves,
  monetisation (free/paid/ads/subscription), platforms (iOS/Android/both).
- **Output:** score out of 100 across Problem clarity / Audience /
  Competition / Monetisation / Build effort, with one-line verdict and
  the single biggest risk. All logic client-side, simple weighted rubric.
- **Limits:** a score is a starting check, not market proof — say so.

### 9. ASO Keyword Checker — `/tools/app-store-keyword-checker` **[NEW]**
- **Inputs:** app title, short description, 3–5 target keywords.
- **Output:** checklist: keyword in title? in short description?
  title ≤ 30 chars (Play) / ≤ 30 (App Store)? duplicate keywords?
  competitor-style notes. Client-side string checks only.
- **Limits:** does not fetch live store data or search volume — say so.

### 10. JSON Formatter — `/tools/json-formatter` **[NEW]**
- **Inputs:** paste JSON; buttons Format / Minify / Validate / Copy.
- **Output:** pretty-printed JSON with line numbers, or a clear error
  with line/column. Client-side `JSON.parse` only.
- **Limits:** nothing leaves the browser — say so.

## Implementation notes

- Each tool is one route + one client component; shared `ToolLayout`
  (banner, how-to, limits, checklist, FAQs, CTA).
- Use `qrcode` for QR, `piexifjs` (or equivalent) for EXIF read/write.
- File inputs never upload: use `FileReader` / `URL.createObjectURL`.
- Every tool page gets unique title/meta + FAQ schema.
