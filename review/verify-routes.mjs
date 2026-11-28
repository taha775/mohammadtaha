import { mkdir, writeFile } from "node:fs/promises";
import { checkPage } from "./browser-check.mjs";

const baseUrl = process.argv[2] || "http://127.0.0.1:3000";
const serviceSlugs = ["app-development", "backend-apis", "ai-apps", "local-seo", "aeo-geo", "web-development"];
const citySlugs = ["lahore", "karachi", "islamabad", "rawalpindi", "faisalabad", "multan", "bahawalpur", "gujranwala", "sialkot"];
const toolSlugs = ["app-idea-validator", "json-formatter", "localbusiness-schema-generator", "app-store-keyword-checker", "google-review-link-generator", "google-review-qr-code-generator", "google-maps-embed-generator", "gbp-utm-link-builder", "exif-data-remover", "geotag-image-online"];
const routes = [
  "/", "/design-preview", "/services", ...serviceSlugs.map((slug) => `/services/${slug}`),
  "/work", "/apps", "/about", "/locations", ...citySlugs.map((slug) => `/locations/${slug}`),
  "/tools", ...toolSlugs.map((slug) => `/tools/${slug}`), "/blog", "/faqs", "/contact",
  "/privacy-policy", "/cookie-policy", "/terms", "/disclaimer",
  "/resources/pakistan-business-citation-sites",
];
const screenshotRoutes = new Set(["/", "/services", "/work", "/about", "/locations", "/tools", "/contact", "/faqs"]);

await mkdir("review/screenshots", { recursive: true });
const results = [];
let failures = 0;

for (const route of routes) {
  for (const viewport of [{ width: 390, height: 844, name: "mobile" }, { width: 1440, height: 1000, name: "desktop" }]) {
    const output = viewport.name === "mobile" && screenshotRoutes.has(route)
      ? `review/screenshots/${route === "/" ? "home" : route.slice(1).replaceAll("/", "-")}-mobile.png`
      : undefined;
    try {
      const result = await checkPage(`${baseUrl}${route}`, { ...viewport, output });
      const issues = [];
      if (result.h1Count !== 1) issues.push(`h1Count=${result.h1Count}`);
      if (result.title.length > 60) issues.push(`title length ${result.title.length}`);
      if (result.document.width > result.viewport.width) issues.push(`horizontal overflow ${result.document.width}>${result.viewport.width}`);
      if (result.overflow.length) issues.push(`${result.overflow.length} overflowing elements`);
      if (result.missingAlt) issues.push(`${result.missingAlt} images missing alt`);
      if (result.emptyLinks) issues.push(`${result.emptyLinks} links without href`);
      if (result.unnamedButtons) issues.push(`${result.unnamedButtons} unnamed buttons`);
      if (result.unlabelledInputs) issues.push(`${result.unlabelledInputs} unlabelled inputs`);
      if (result.exceptions.length) issues.push(`exceptions: ${result.exceptions.join(", ")}`);
      if (!result.seo.canonical || !result.seo.canonical.endsWith(route)) issues.push("missing or mismatched canonical");
      if (!result.seo.description || result.seo.description.length > 155) issues.push(`description length ${result.seo.description.length}`);
      if (!result.seo.ogTitle || !result.seo.ogImage) issues.push("missing Open Graph title or image");
      if (!result.seo.jsonLdTypes.includes("Person")) issues.push("missing Person JSON-LD");
      if (result.seo.jsonLdTypes.includes("invalid")) issues.push("invalid JSON-LD");
      if (result.seo.externalScripts) issues.push(`${result.seo.externalScripts} external scripts`);
      if (issues.length) failures += 1;
      results.push({ route, viewport: viewport.name, status: issues.length ? "fail" : "pass", issues, title: result.title, description: result.seo.description, height: result.document.height, jsonLdTypes: result.seo.jsonLdTypes });
      console.log(`${issues.length ? "FAIL" : "PASS"} ${viewport.name.padEnd(7)} ${route}${issues.length ? ` — ${issues.join("; ")}` : ""}`);
    } catch (error) {
      failures += 1;
      results.push({ route, viewport: viewport.name, status: "fail", issues: [error instanceof Error ? error.message : String(error)] });
      console.log(`FAIL ${viewport.name.padEnd(7)} ${route} — ${error instanceof Error ? error.message : String(error)}`);
    }
  }
}

const report = { checkedAt: new Date().toISOString(), baseUrl, routeCount: routes.length, checkCount: results.length, failures, results };
await writeFile("review/route-audit.json", JSON.stringify(report, null, 2));
console.log(`\n${results.length - failures}/${results.length} checks passed across ${routes.length} routes.`);
if (failures) process.exitCode = 1;
