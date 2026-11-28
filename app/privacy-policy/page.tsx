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
  title: "Privacy Policy — Tools and Contact Data",
  description: "How this static Next.js portfolio handles browsing, browser-only tool inputs, contact drafts, optional contact endpoints and external links or maps.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const email = emailHref();
  const endpointConfigured = Boolean(site.contactFormEndpoint.trim());
  const privacySchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy",
    description: metadata.description,
    url: absoluteUrl("/privacy-policy"),
    dateModified: "2026-11-24",
    inLanguage: "en",
    about: { "@type": "Person", name: site.name, url: absoluteUrl() },
  };

  return (
    <>
      <PageHero
        eyebrow="Privacy policy"
        title="Your data."
        accent="What this site does."
        description="This policy describes the portfolio itself. It does not make claims for client projects, email providers, hosting providers or external destinations, which have their own terms."
      />

      <Section className="bg-white">
        <Container className="max-w-4xl">
          <p className="text-sm font-semibold text-body">Last updated: <time dateTime="2026-11-24">24 November 2026</time></p>

          <article className="prose-legal mt-8">
            <p className="text-lg leading-8 text-body">Muhammad Taha&apos;s portfolio is a Next.js website with no visitor accounts, application database, advertising profile or analytics integration. Its browser tools are designed to process supported inputs on your device. The contact form has a separate, clearly stated delivery status.</p>

            <section aria-labelledby="privacy-scope">
              <h2 id="privacy-scope">1. Scope and responsibility</h2>
              <p>This policy applies to browsing this portfolio and using its browser-based tools. It does not cover apps or websites built for clients, external profiles, linked websites, map providers, email applications or an optional contact-form provider. Their own privacy notices apply when you use those services.</p>
              <p>This is a personal portfolio for {site.name}. No registered company name, company number or office address is claimed while those details remain unconfirmed.</p>
            </section>

            <section aria-labelledby="privacy-browsing">
              <h2 id="privacy-browsing">2. Browsing and hosting information</h2>
              <p>The site code does not intentionally collect personal information as you read pages. It does not provide sign-up, subscriptions, comments, advertising tracking or analytics dashboards.</p>
              <p>A hosting or deployment provider may still process standard technical request information, such as an IP address, requested URL, timestamp, browser and device information, to deliver and protect the site. Those records are controlled by the provider. This policy does not invent a provider or a retention period for its logs.</p>
            </section>

            <section aria-labelledby="privacy-tools">
              <h2 id="privacy-tools">3. Browser-only tools</h2>
              <p>Supported tool inputs are intended to be processed in your browser. The portfolio does not provide a tool backend or database for uploading and storing those inputs. Form entries and generated output should not be treated as a secure document-management service.</p>
              <p>Tool data is not deliberately written to localStorage, sessionStorage or a visitor profile by this portfolio. Keeping a page open, downloading an output or copying it does not mean the website has saved a copy. Refreshing or closing the page can discard unsaved work.</p>
              <p>Loading an external resource, following an external link or opening an optional map preview can contact that third party. It may receive technical information such as your IP address and browser details under its own policy. Read the destination&apos;s notice before sending it sensitive information.</p>
            </section>

            <section aria-labelledby="privacy-contact">
              <h2 id="privacy-contact">4. Contact form, email fallback and optional endpoint</h2>
              <p>The enquiry form asks for your name, email address, an optional business or website detail, a service selection, a message and consent to use those details for the enquiry. It never asks for a password. Do not include secret keys, payment details, private customer lists or other confidential data.</p>
              <ul>
                <li><strong>No configured endpoint or real email:</strong> the form validates in the browser and can prepare a draft for copying. The message has not been sent or stored by the website. Entries remain only in the open page and are discarded on refresh.</li>
                <li><strong>Email fallback:</strong> if a real email address is configured but no endpoint is present, the form prepares a mailto link for your email application. The website does not send or store that email; your email provider handles anything you choose to send.</li>
                <li><strong>Optional endpoint:</strong> if an endpoint is configured later, the validated fields are transmitted to that service using fetch. The provider may process, retain or share them according to its own terms. This site does not claim a retention period for a provider that has not been selected and documented.</li>
              </ul>
              <p>An accepted HTTP response confirms only that the endpoint accepted the request. It does not prove that a message was read, that a reply will arrive or that a paid engagement exists. Scope, fees and responsibilities are agreed separately in writing.</p>
            </section>

            <section aria-labelledby="privacy-cookies">
              <h2 id="privacy-cookies">5. Cookies and browser storage</h2>
              <p>The portfolio does not use analytics, advertising pixels or tracking cookies, and it does not use browser storage for visitor profiles or saved contact drafts. See the <ButtonLink href="/cookie-policy" variant="text">Cookie Policy</ButtonLink> for the current position and the effect of third-party resources.</p>
            </section>

            <section aria-labelledby="privacy-sharing">
              <h2 id="privacy-sharing">6. Sharing and retention</h2>
              <p>The portfolio does not sell personal information or build advertising profiles. Information may be handled by the hosting provider, an email application or an optional contact endpoint only when you use the relevant channel. External websites and maps are separate recipients under their own policies.</p>
              <p>There is no portfolio-controlled visitor or enquiry database, so this policy does not state a site-controlled retention period. Hosting, email and endpoint providers may have their own retention practices. Those practices must be checked before a new provider is enabled.</p>
            </section>

            <section aria-labelledby="privacy-choices">
              <h2 id="privacy-choices">7. Your choices and possible rights</h2>
              <p>You can browse without submitting an enquiry, avoid entering sensitive data, use browser settings to limit storage and choose whether to follow external links. Depending on your location, you may have rights to access, correct or delete personal information, object to processing or complain to a relevant authority.</p>
              <p>A real privacy-contact email is not currently configured. Use the contact page to check the current delivery status rather than assuming that a placeholder address or unsent form will reach anyone. Do not send additional sensitive documents until a verified channel and its handling terms are available.</p>
            </section>

            <section aria-labelledby="privacy-security">
              <h2 id="privacy-security">8. Security and children</h2>
              <p>No method of transmission or storage is completely secure. Never send passwords, secret keys or confidential customer data through an enquiry. Any future contact endpoint should use HTTPS and have its provider terms reviewed before it is enabled.</p>
              <p>The portfolio is not directed to children and does not knowingly seek their personal information. Do not submit a child&apos;s personal data through the contact form.</p>
            </section>

            <section aria-labelledby="privacy-changes">
              <h2 id="privacy-changes">9. Changes to this policy</h2>
              <p>This page should be updated if the site adds analytics, non-essential storage, a contact provider, embedded maps or another data flow. The date above identifies this version; a changed configuration should not rely on an outdated description.</p>
            </section>
          </article>

          <aside aria-labelledby="privacy-contact-details" className="mt-12 rounded-[22px] bg-mint-section p-6 sm:p-8">
            <h2 id="privacy-contact-details" className="text-xl font-semibold tracking-[-0.02em] text-ink">Privacy contact and current configuration</h2>
            <p className="mt-3 text-sm leading-7 text-body">Direct email: {email ? <a href={email} className="break-all font-semibold text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:text-teal-900">{site.email}</a> : <span className="break-all font-semibold text-body">{site.email}</span>}</p>
            <p className="mt-2 text-sm leading-7 text-body">{endpointConfigured ? "A contact endpoint is currently configured. Its provider terms and retention practices must be documented before relying on this policy for that service." : "No contact endpoint is currently configured."} {email ? "A real email fallback is configured." : "The displayed email is a placeholder, not a working or monitored address."}</p>
            <div className="mt-5"><ButtonLink href="/contact" variant="text">Check contact options</ButtonLink></div>
          </aside>

          <LegalLinks current="/privacy-policy" />
        </Container>
      </Section>

      <CtaBand
        eyebrow="Privacy questions"
        title="Ask before sharing data."
        description="Describe the question without passwords, secret keys or private customer records. The contact page explains whether a delivery channel is currently available."
        primary="Contact Muhammad Taha"
      />

      <JsonLd data={privacySchema} />
    </>
  );
}
