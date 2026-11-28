/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://muhammad-taha.example",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: ["/design-preview", "/og"],
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
  },
  changefreq: "monthly",
  priority: 0.7,
  transform: async (config, url) => ({
    loc: url,
    lastmod: config.autoLastmod === false ? undefined : new Date().toISOString(),
    changefreq: url === "/blog" ? "weekly" : "monthly",
    priority: url === "/" ? 1 : url.split("/").filter(Boolean).length === 1 ? 0.8 : 0.7,
  }),
  additionalPaths: async () => [
    ...["app-development", "backend-apis", "ai-apps", "local-seo", "aeo-geo", "web-development"].map((slug) => ({ loc: `/services/${slug}`, changefreq: "monthly", priority: 0.8 })),
    ...["lahore", "karachi", "islamabad", "rawalpindi", "faisalabad", "multan", "bahawalpur", "gujranwala", "sialkot"].map((slug) => ({ loc: `/locations/${slug}`, changefreq: "monthly", priority: 0.7 })),
    ...["app-idea-validator", "json-formatter", "localbusiness-schema-generator", "app-store-keyword-checker", "google-review-link-generator", "google-review-qr-code-generator", "google-maps-embed-generator", "gbp-utm-link-builder", "exif-data-remover", "geotag-image-online"].map((slug) => ({ loc: `/tools/${slug}`, changefreq: "monthly", priority: 0.8 })),
  ],
};

export default config;
