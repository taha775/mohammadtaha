export type ToolDefinition = {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Developer tools" | "Structured information" | "Google Business Profile" | "Image privacy";
  description: string;
  metaDescription: string;
  limits: readonly string[];
  faqs: readonly { question: string; answer: string }[];
};

export const toolChecklist = [
  "Check the input against your real, public business information.",
  "Test every generated link, file or code snippet before publishing.",
  "Keep private addresses, customer data and credentials out of the result.",
  "Verify the output independently when it affects a live website or sensitive image.",
] as const;

export const tools: readonly ToolDefinition[] = [
  {
    slug: "app-idea-validator",
    title: "App Idea Validator",
    shortTitle: "App Idea Validator",
    category: "Developer tools",
    description: "Score an early app idea across problem clarity, audience, competition, monetisation and build effort.",
    metaDescription: "Free browser-only app idea validator. Score problem clarity, audience, competition, monetisation and build effort without signing up.",
    limits: ["The score is a starting check, not market proof.", "Competition and build effort are self-assessed from your answers.", "No live market, store or keyword data is fetched.", "A high score does not predict downloads, revenue or funding."],
    faqs: [
      { question: "Is this app idea validation accurate?", answer: "It applies a transparent, simple rubric to your answers. It cannot replace customer interviews, market research or a working prototype." },
      { question: "Does my idea leave the browser?", answer: "No. The scoring logic runs in your browser and does not send your idea to a server." },
      { question: "What should I do with a low score?", answer: "Read the weakest category and biggest risk, then test that assumption with evidence before building more." },
    ],
  },
  {
    slug: "json-formatter",
    title: "JSON Formatter",
    shortTitle: "JSON Formatter",
    category: "Developer tools",
    description: "Format, minify and validate JSON with line numbers and a useful parse-error location.",
    metaDescription: "Free online JSON formatter and validator. Format, minify and validate JSON in your browser with line numbers and error locations.",
    limits: ["Nothing is uploaded or sent to a server.", "JSON.parse validates syntax, not your API contract or business rules.", "Comments and trailing commas are not valid JSON.", "Large pasted documents can use significant browser memory."],
    faqs: [
      { question: "Is my JSON data private?", answer: "The formatter runs entirely in your browser. The pasted text is not submitted to this website." },
      { question: "Why does my API response fail validation?", answer: "Check for comments, trailing commas, unescaped characters or HTML error content. A successful JSON parse only confirms valid syntax." },
      { question: "Can I format a JSON file?", answer: "Paste its contents into the editor. Version one does not upload or save files." },
    ],
  },
  {
    slug: "localbusiness-schema-generator",
    title: "LocalBusiness Schema Generator",
    shortTitle: "LocalBusiness Schema Generator",
    category: "Structured information",
    description: "Create editable LocalBusiness JSON-LD from public business details, with optional address, hours and profile links.",
    metaDescription: "Free LocalBusiness schema generator. Create editable JSON-LD in your browser for a Pakistani business without sign-up or an API key.",
    limits: ["Valid JSON does not guarantee rich-result eligibility.", "Do not invent review ratings, branches or credentials.", "Do not publish a private home address.", "Schema must match visible page content and be tested before launch."],
    faqs: [
      { question: "Does this guarantee a Google rich result?", answer: "No. Google decides eligibility and display. Valid structured data only helps describe the page." },
      { question: "Should I add aggregateRating?", answer: "Only when you have genuine, eligible reviews and follow the relevant guidelines. This tool does not invent ratings." },
      { question: "Can I use a service-area business address?", answer: "Only publish an address when it is genuinely public and appropriate. Service-area and home-based businesses should protect private addresses." },
    ],
  },
  {
    slug: "app-store-keyword-checker",
    title: "App Store Keyword Checker",
    shortTitle: "ASO Keyword Checker",
    category: "Developer tools",
    description: "Check app title and short-description length, target-keyword placement and obvious duplicate keywords.",
    metaDescription: "Free app store keyword checker for basic ASO review. Check title and short-description keyword placement locally, with no live store data.",
    limits: ["This is a string checklist, not an ASO ranking tool.", "No live store data or search volume is fetched.", "Store limits and policies can change; verify current rules.", "Keyword repetition does not prove relevance or conversion."],
    faqs: [
      { question: "Does this show keyword search volume?", answer: "No. It checks the text you provide using simple local rules and does not query app-store data." },
      { question: "What title length does it check?", answer: "It checks a 30-character target for both the Play Store short title and App Store title. Confirm the current field rules in each store console." },
      { question: "Are duplicate keywords always bad?", answer: "Unnecessary repetition can waste limited space, but natural language and store-specific indexing rules matter. Treat the note as a prompt to review, not a penalty score." },
    ],
  },
  {
    slug: "google-review-link-generator",
    title: "Google Review Link Generator",
    shortTitle: "Google Review Link Generator",
    category: "Google Business Profile",
    description: "Turn an official Google review link or full Place ID into a direct, checkable review destination.",
    metaDescription: "Free Google review link generator. Create a direct review URL from an official review link or full Place ID, entirely in your browser.",
    limits: ["No business-name search or automatic Place ID lookup is included.", "Ordinary Maps share links are rejected.", "The tool does not verify ownership or post reviews.", "Never reward reviews or filter requests by sentiment."],
    faqs: [
      { question: "Can I enter a business name?", answer: "No. Use the official review link or a full Place ID supplied by Google. This version does not call a lookup API." },
      { question: "Why is my Maps share link rejected?", answer: "Ordinary Maps links do not reliably identify a review destination. Copy the official review link or full Place ID instead." },
      { question: "Does this guarantee more reviews?", answer: "No. It only creates a direct destination. Review behaviour depends on customers and Google's policies." },
    ],
  },
  {
    slug: "google-review-qr-code-generator",
    title: "Google Review QR Code Generator",
    shortTitle: "Google Review QR Generator",
    category: "Google Business Profile",
    description: "Generate a downloadable PNG QR code for an official Google review link or full Place ID, locally in your browser.",
    metaDescription: "Free Google review QR code generator. Create a downloadable PNG QR for a review link or Place ID locally, with no sign-up or tracking.",
    limits: ["No scan analytics or editable redirect is included.", "A changed destination requires a new QR code.", "A Google account is still required to leave a review.", "Use neutral wording and never offer an incentive."],
    faqs: [
      { question: "Can I track QR scans?", answer: "Not with this static QR code. It contains the destination directly and has no redirect or scan analytics." },
      { question: "What PNG sizes are available?", answer: "Choose 512, 1024 or 2048 pixels square. Larger files are useful for print but take more space." },
      { question: "Can I ask only happy customers to scan it?", answer: "No. Review requests should be neutral and should not filter by sentiment or offer rewards." },
    ],
  },
  {
    slug: "google-maps-embed-generator",
    title: "Google Maps Embed Generator",
    shortTitle: "Google Maps Embed Generator",
    category: "Google Business Profile",
    description: "Convert a supported Google Maps embed iframe or /maps/embed URL into responsive, accessible iframe code.",
    metaDescription: "Free responsive Google Maps embed generator. Turn a supported embed URL into accessible iframe code without an API key or sign-up.",
    limits: ["Use the code from Google Maps → Share → Embed a map.", "Ordinary share links and /embed/v1 API URLs are not supported.", "No API key or billing account is required.", "Do not publish a private address merely to fill space."],
    faqs: [
      { question: "Do I need a Google Maps API key?", answer: "No. This tool reshapes an existing Google Maps embed URL; it does not create an API-based map." },
      { question: "Why is my share link not supported?", answer: "A normal share link is different from an embed URL. Choose Embed a map in Google Maps and copy the iframe src value." },
      { question: "Does the preview load automatically?", answer: "No. The preview is opt-in so the page does not contact Google until you ask for it." },
    ],
  },
  {
    slug: "gbp-utm-link-builder",
    title: "GBP UTM Link Builder",
    shortTitle: "GBP UTM Link Builder",
    category: "Google Business Profile",
    description: "Add or replace UTM values on a Google Business Profile website link while preserving other parameters and fragments.",
    metaDescription: "Free GBP UTM link builder. Tag your business-profile website URL while preserving existing query parameters and fragments, all in the browser.",
    limits: ["This does not install or connect GA4.", "It labels website visits, not calls, directions, WhatsApp outcomes or revenue.", "Do not place personal or sensitive data in campaign values.", "UTM tags provide measurement context, not a ranking benefit."],
    faqs: [
      { question: "Will this set up Google Analytics?", answer: "No. It creates a tagged URL. Your analytics system must already be configured to receive and report the campaign values." },
      { question: "Are existing query parameters preserved?", answer: "Yes. Existing non-UTM parameters and the URL fragment are preserved, while supported UTM fields are replaced." },
      { question: "What values should I use?", answer: "A common convention is source=google, medium=organic and campaign=gbp. Choose a consistent naming system you can maintain." },
    ],
  },
  {
    slug: "exif-data-remover",
    title: "EXIF Data Remover",
    shortTitle: "EXIF Data Remover",
    category: "Image privacy",
    description: "Create a fresh JPEG or PNG copy without EXIF, GPS, XMP or comment metadata, with a local preview before download.",
    metaDescription: "Free browser-only EXIF remover for JPEG and PNG. Strip metadata and GPS locally, preview the result and download a clean copy.",
    limits: ["JPEG re-encoding can change quality.", "JPEG output removes transparency; choose PNG for transparent images.", "Visible faces, plates, documents and signs are not blurred.", "WebP is not supported, and processing is limited to 40 megapixels."],
    faqs: [
      { question: "Is my image uploaded?", answer: "No. The image is decoded, redrawn and downloaded locally in your browser." },
      { question: "Does this blur private information in the image?", answer: "No. It removes metadata, not visible content. Inspect faces, number plates, documents and signs before sharing." },
      { question: "Will the original file change?", answer: "No. The original is preserved and the output is a separate, newly encoded file." },
    ],
  },
  {
    slug: "geotag-image-online",
    title: "GeoTag Image Online",
    shortTitle: "GeoTag Image Online",
    category: "Image privacy",
    description: "Write signed GPS coordinates into a separate JPEG copy, read the metadata back and verify before downloading.",
    metaDescription: "Free browser-only JPEG geotagging tool. Add GPS EXIF coordinates to a separate copy, read them back and download locally.",
    limits: ["Only genuine JPEG files are supported.", "Other EXIF fields are retained; use the remover for privacy.", "GPS metadata is not a Google verification or ranking signal.", "Never use metadata to misrepresent a location or expose a private address."],
    faqs: [
      { question: "Can I geotag a PNG or WebP?", answer: "No. This version writes EXIF GPS data into JPEG files only." },
      { question: "Does geotagging improve Maps rankings?", answer: "No. GPS metadata does not verify a Google Business Profile or guarantee local-search visibility." },
      { question: "What happens to existing EXIF data?", answer: "Existing metadata is retained where possible, while the GPS fields are updated. Use the EXIF remover first if you need a clean metadata set." },
    ],
  },
];

export function getTool(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}
