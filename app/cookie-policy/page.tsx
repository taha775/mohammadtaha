import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { LegalLinks } from "@/components/legal-links";
import { ButtonLink } from "@/components/ui/button-link";
import { Container, Section } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl, emailHref, site } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Cookie Policy — No Tracking",
  description: "Read this portfolio’s cookie and browser-storage position: no analytics or advertising tracking, in-memory browser tools, and separate third-party map or contact services.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  const email = emailHref();
  const endpointConfigured = Boolean(site.contactFormEndpoint.trim());
  const cookieSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Cookie Policy",
    description: metadata.description,
    url: absoluteUrl("/cookie-policy"),
    dateModified: "2026-11-24",
    inLanguage: "en",
    about: { "@type": "Person", name: site.name, url: absoluteUrl() },
  };

  return (
    <>
      <PageHero
        eyebrow="Cookie policy"
        title="No tracking cookies."
        accent="A smaller data footprint."
        description="This portfolio does not use analytics, advertising pixels or tracking cookies. Hosting mechanisms and optional third-party destinations are explained separately rather than assumed."
      />

      <Section className="bg-white">
        <Container className="max-w-4xl">
          <p className="text-sm font-semibold text-body">Last updated: <time dateTime="2026-11-24">24 November 2026</time></p>

          <article className="prose-legal mt-8">
            <p className="text-lg leading-8 text-body">The site is a Next.js portfolio with browser-based tools. It does not require an account, does not run analytics and does not use cookies to profile visitors or target advertising.</p>

            <section aria-labelledby="cookies-position">
              <h2 id="cookies-position">1. Cookies set for tracking</h2>
              <p>The portfolio code does not set analytics, advertising or cross-site tracking cookies. It does not load a consent-managing advertising script or use a cookie to remember a visitor profile.</p>
              <p>Because no non-essential tracking cookies are used, the site does not present a tracking-cookie consent banner. This does not give permission for a future integration to add tracking without a new review, updated disclosures and any consent required by applicable law.</p>
            </section>

            <section aria-labelledby="cookies-hosting">
              <h2 id="cookies-hosting">2. Hosting and necessary request handling</h2>
              <p>A hosting or deployment provider may process technical request information to deliver and protect the website. Standard request logs are not the same thing as an advertising cookie, but they may still be personal information under applicable law.</p>
              <p>If a hosting provider uses strictly necessary cookies or similar technologies, its own documentation governs them. This page does not invent a provider, a cookie list or an expiry period. The <ButtonLink href="/privacy-policy" variant="text">Privacy Policy</ButtonLink> explains the broader data position.</p>
            </section>

            <section aria-labelledby="cookies-storage">
              <h2 id="cookies-storage">3. Browser storage and tool data</h2>
              <p>The portfolio does not use localStorage or sessionStorage for visitor profiles, analytics identifiers or saved contact-form drafts. Supported tool inputs are intended to remain in browser memory while the tool is in use.</p>
              <p>Copying a result, downloading a generated file or opening a preview is an action you initiate. It does not mean the portfolio has stored the result in a database. Closing or refreshing a page may discard unsaved work.</p>
            </section>

            <section aria-labelledby="cookies-third-parties">
              <h2 id="cookies-third-parties">4. External links, maps and contact services</h2>
              <p>Following an external link takes you to a separate service. That destination may set its own cookies or use browser storage under its own policy. Linking to it does not make its practices part of this portfolio.</p>
              <p>If an optional external map or other embed is loaded, the provider may receive technical information such as your IP address and browser details and may use its own storage technologies. Review the provider&apos;s controls before loading sensitive location or business information.</p>
              <p>If a contact endpoint is configured, it may use provider-side cookies or similar mechanisms when the form is submitted. An email fallback instead hands the prepared message to your email application. The portfolio does not claim to control either third party&apos;s storage.</p>
            </section>

            <section aria-labelledby="cookies-controls">
              <h2 id="cookies-controls">5. Managing cookies and storage</h2>
              <p>You can inspect or clear cookies and site storage through your browser settings. Blocking all storage may affect external services or browser features even though the portfolio&apos;s tools are designed to work without a sign-up or tracking profile.</p>
              <ul>
                <li>Use your browser&apos;s site-data controls to review or remove stored data.</li>
                <li>Avoid entering sensitive information into browser tools and contact drafts.</li>
                <li>Read a third party&apos;s privacy and cookie information before following its link or loading its embed.</li>
                <li>Remember that private-browsing modes reduce some local persistence but do not make a destination or hosting provider anonymous.</li>
              </ul>
            </section>

            <section aria-labelledby="cookies-changes">
              <h2 id="cookies-changes">6. Changes to this policy</h2>
              <p>This page should be revised before analytics, advertising, non-essential browser storage, an external embed or a contact provider is introduced. The date above identifies the current description; it is not a promise that the configuration will remain unchanged.</p>
            </section>
          </article>

          <aside aria-labelledby="cookies-contact" className="mt-12 rounded-[22px] bg-mint-section p-6 sm:p-8">
            <h2 id="cookies-contact" className="text-xl font-semibold tracking-[-0.02em] text-ink">Cookie questions and current configuration</h2>
            <p className="mt-3 text-sm leading-7 text-body">Direct email: {email ? <a href={email} className="break-all font-semibold text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:text-teal-900">{site.email}</a> : <span className="break-all font-semibold text-body">{site.email}</span>}</p>
            <p className="mt-2 text-sm leading-7 text-body">{endpointConfigured ? "A contact endpoint is currently configured; review that provider’s own cookie and storage documentation." : "No contact endpoint is currently configured."} {email ? "A real email fallback is configured." : "The displayed email is a placeholder, not a working or monitored address."}</p>
            <div className="mt-5"><ButtonLink href="/contact" variant="text">Check contact options</ButtonLink></div>
          </aside>

          <LegalLinks current="/cookie-policy" />
        </Container>
      </Section>

      <CtaBand
        eyebrow="Storage questions"
        title="Clarity before a third-party click."
        description="External destinations have their own policies. Use the contact page only for non-sensitive questions and check its current delivery status first."
        primary="Contact Muhammad Taha"
      />

      <JsonLd data={cookieSchema} />
    </>
  );
}
