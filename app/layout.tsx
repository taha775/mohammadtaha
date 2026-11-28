import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { FloatingContact } from "@/components/floating-contact";
import { Navbar } from "@/components/navbar";
import { JsonLd } from "@/components/ui/json-ld";
import { personSchema } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Muhammad Taha — React Native & AI App Developer",
    template: "%s | Muhammad Taha",
  },
  description: "Software engineer building React Native apps, practical backends, AI-powered products and fast Next.js websites. Remote collaboration from Pakistan.",
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: ["React Native developer Pakistan", "AI app developer", "mobile app developer Pakistan", "Next.js developer"],
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: site.name,
    url: "/",
    title: "Muhammad Taha — React Native & AI App Developer",
    description: site.positioning,
    images: [{ url: "/og?title=Muhammad%20Taha", width: 1200, height: 630, alt: "Muhammad Taha — Software Engineer" }],
  },
  twitter: { card: "summary_large_image", title: "Muhammad Taha — React Native & AI App Developer", description: site.positioning },
};

export const viewport: Viewport = {
  themeColor: "#0B2E2C",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body className="min-h-screen bg-white text-ink antialiased">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        <main id="main-content">{children}</main>
        <Footer />
        <Suspense fallback={null}>
          <FloatingContact />
        </Suspense>
        <JsonLd data={{ ...personSchema(), "@id": absoluteUrl("/about#person") }} />
      </body>
    </html>
  );
}
