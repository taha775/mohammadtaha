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
  title: "Terms of Use — Site, Tools and Enquiries",
  description: "Terms for browsing Muhammad Taha’s static Next.js portfolio, using browser-only tools, following external links and submitting a project enquiry.",
  path: "/terms",
});

export default function TermsPage() {
  const email = emailHref();
  const endpointConfigured = Boolean(site.contactFormEndpoint.trim());
  const termsSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms of Use",
    description: metadata.description,
    url: absoluteUrl("/terms"),
    dateModified: "2026-11-24",
    inLanguage: "en",
    about: { "@type": "Person", name: site.name, url: absoluteUrl() },
  };

  return (
    <>
      <PageHero
        eyebrow="Terms of use"
        title="Clear terms."
        accent="For using this site."
        description="These terms cover the portfolio and its browser tools. Paid work needs a separate written agreement; a page view, tool run or enquiry does not create a client engagement."
      />

      <Section className="bg-white">
        <Container className="max-w-4xl">
          <p className="text-sm font-semibold text-body">Last updated: <time dateTime="2026-11-24">24 November 2026</time></p>

          <article className="prose-legal mt-8">
            <p className="text-lg leading-8 text-body">By using this portfolio, you agree to use it lawfully and within the limits described here. If you do not agree, do not use the site or its tools.</p>

            <section aria-labelledby="terms-scope">
              <h2 id="terms-scope">1. Scope of these terms</h2>
              <p>This site is a personal portfolio for {site.name}, built with Next.js. It has no visitor accounts, application database, payment system or project-management workspace. Browser tools are provided for evaluation and practical tasks, not as a hosted business service.</p>
              <p>These terms do not replace a proposal, statement of work, confidentiality agreement or other written terms for a client project. They also do not govern an external website, map provider, email application or contact endpoint.</p>
            </section>

            <section aria-labelledby="terms-enquiries">
              <h2 id="terms-enquiries">2. Enquiries are not engagements</h2>
              <p>Submitting or preparing an enquiry does not book a call, reserve availability, create a payment obligation or authorise work. Scope, deliverables, fees, review points, ownership, dependencies and timing must be agreed separately in writing.</p>
              <p>An endpoint accepting a request is not proof that it was read or that a reply will be sent. Where no endpoint or real email is configured, the form only validates and prepares a draft; nothing has been delivered.</p>
            </section>

            <section aria-labelledby="terms-use">
              <h2 id="terms-use">3. Acceptable use</h2>
              <p>Use the site and tools lawfully. Do not attempt unauthorised access, interfere with availability, introduce malicious code, infringe someone else&apos;s rights or use the contact form to send unlawful, abusive or deceptive material.</p>
              <ul>
                <li>Do not submit passwords, secret keys, payment details or confidential customer lists.</li>
                <li>Do not present generated output as verified evidence without checking it.</li>
                <li>Do not use a tool to create misleading QR destinations, deceptive links or content that violates another person&apos;s rights.</li>
                <li>Do not assume that automated access, reuse or redistribution of the site is permitted merely because it is publicly viewable.</li>
              </ul>
            </section>

            <section aria-labelledby="terms-content">
              <h2 id="terms-content">4. Site content and intellectual property</h2>
              <p>Site text, design and code are provided for viewing and use of this portfolio. No open-source or broader reuse licence is granted unless one is stated separately. Third-party product names, logos and linked materials remain the property of their respective owners.</p>
              <p>You are responsible for the information you enter into a tool and for checking that you have the rights to use, copy, publish or redistribute any input or output. Using a generator does not transfer ownership of third-party content or guarantee that an output is safe to publish.</p>
            </section>

            <section aria-labelledby="terms-tools">
              <h2 id="terms-tools">5. Browser tools and generated output</h2>
              <p>The tools are intended to run in the browser without sign-up, a paid tool API or a tool backend. Browser compatibility, device resources and user input can still affect results. Verify generated code, metadata, URLs and files before relying on them.</p>
              <p>A static QR code contains a destination directly and does not provide redirect or scan analytics. A campaign-URL generator adds parameters but does not configure an analytics system. Image metadata tools do not guarantee verification, restoration, visibility or a search-ranking improvement.</p>
            </section>

            <section aria-labelledby="terms-external">
              <h2 id="terms-external">6. External links and maps</h2>
              <p>External links are provided for convenience. Their availability, accuracy, security and data practices are controlled by their operators, not by this portfolio. A link is not an endorsement, and a map preview must not be treated as proof of an office or guaranteed location visibility.</p>
              <p>Review the destination&apos;s terms and privacy information before submitting information or relying on its content.</p>
            </section>

            <section aria-labelledby="terms-availability">
              <h2 id="terms-availability">7. Availability, accuracy and changes</h2>
              <p>The site and tools are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. No uptime, error-free operation or uninterrupted access is guaranteed. Content, features, configuration and these terms may change; the date above identifies this version.</p>
              <p>Draft journal entries and [FILL IN] placeholders are intentionally incomplete. They are not finished guidance, verified project evidence or a promise to publish on a particular date.</p>
            </section>

            <section aria-labelledby="terms-liability">
              <h2 id="terms-liability">8. No outcome guarantees and limits of liability</h2>
              <p>No search ranking, map position, app-store approval, download count, revenue, review removal, profile restoration, AI recommendation or model accuracy is guaranteed. Platforms, providers, users and other factors outside the site&apos;s control affect those outcomes.</p>
              <p>To the extent permitted by applicable law, the site and tools are provided without warranties beyond those stated here, and the site operator is not liable for losses arising from reliance on unverified output, external services or unauthorised use. Nothing in these terms excludes or limits a right or responsibility that cannot lawfully be excluded or limited.</p>
            </section>

            <section aria-labelledby="terms-agreements">
              <h2 id="terms-agreements">9. Project agreements and applicable law</h2>
              <p>A project agreement should identify the actual parties, scope, fees, intellectual-property terms, confidentiality, review responsibilities and applicable law. This portfolio does not invent a registered company entity or governing jurisdiction. Those details must be confirmed for any paid engagement.</p>
            </section>

            <section aria-labelledby="terms-contact">
              <h2 id="terms-contact">10. Questions about these terms</h2>
              <p>Use the contact page for non-sensitive questions about these terms and check its current delivery status. A placeholder address or unsent draft is not notice to the site operator.</p>
            </section>
          </article>

          <aside aria-labelledby="terms-contact-details" className="mt-12 rounded-[22px] bg-mint-section p-6 sm:p-8">
            <h2 id="terms-contact-details" className="text-xl font-semibold tracking-[-0.02em] text-ink">Contact and current configuration</h2>
            <p className="mt-3 text-sm leading-7 text-body">Direct email: {email ? <a href={email} className="break-all font-semibold text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:text-teal-900">{site.email}</a> : <span className="break-all font-semibold text-body">{site.email}</span>}</p>
            <p className="mt-2 text-sm leading-7 text-body">{endpointConfigured ? "A contact endpoint is currently configured; acceptance still does not create an engagement." : "No contact endpoint is currently configured."} {email ? "A real email fallback is configured." : "The displayed email is a placeholder, not a working or monitored address."}</p>
            <div className="mt-5"><ButtonLink href="/contact" variant="text">Check contact options</ButtonLink></div>
          </aside>

          <LegalLinks current="/terms" />
        </Container>
      </Section>

      <CtaBand
        eyebrow="Before paid work"
        title="Put the scope in writing."
        description="An enquiry can begin the conversation, but deliverables, fees, ownership and responsibilities belong in a separate agreed proposal."
        primary="Discuss your project"
      />

      <JsonLd data={termsSchema} />
    </>
  );
}
