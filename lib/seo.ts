import type { Metadata } from "next";
import { absoluteUrl, site } from "./site";

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noindex?: boolean;
};

export function createMetadata({
  title,
  description,
  path,
  type = "website",
  noindex = false,
}: MetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type,
      locale: "en_PK",
      images: [
        {
          url: `/og?title=${encodeURIComponent(title)}`,
          width: 1200,
          height: 630,
          alt: `${title} — ${site.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/og?title=${encodeURIComponent(title)}`],
    },
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: absoluteUrl(),
    jobTitle: "Software Engineer",
    description: site.positioning,
    address: {
      "@type": "PostalAddress",
      addressCountry: "PK",
    },
    knowsAbout: [
      "React Native",
      "TypeScript",
      "Mobile application development",
      "Backend development",
      "AI application development",
      "Next.js",
      "Local SEO",
    ],
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": absoluteUrl("/about#person") },
    areaServed: { "@type": "Country", name: "Pakistan" },
  };
}

export function toolSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: absoluteUrl(path),
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any modern web browser",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
    isAccessibleForFree: true,
  };
}

export function faqSchema(items: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
