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
  title: "Disclaimer — Information and Tool Limits",
  description: "Read the limits of this portfolio’s software, AI, SEO and browser-tool information, including unfinished drafts, unverified output and external services.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  const email = emailHref();
  const endpointConfigured = Boolean(site.contactFormEndpoint.trim());
  const disclaimerSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Disclaimer",
    description: metadata.description,
    url: absoluteUrl("/disclaimer"),
    dateModified: "2026-11-24",
    inLanguage: "en",
    about: { "@type": "Person", name: site.name, url: absoluteUrl() },
  };

  return (
    <>
      <PageHero
        eyebrow="Disclaimer"
        title="Useful information."
        accent="With honest limits."
        description="The portfolio explains services, methods and tools without inventing evidence or promising outcomes. Check context, test results and obtain appropriate advice before acting."
      />

      <Section className="bg-white">
        <Container className="max-w-4xl">
          <p className="text-sm font-semibold text-body">Last updated: <time dateTime="2026-11-24">24 November 2026</time></p>

          <article className="prose-legal mt-8">
            <p className="text-lg leading-8 text-body">This disclaimer applies to the content and browser tools on Muhammad Taha&apos;s portfolio. It should be read alongside the Privacy Policy, Cookie Policy and Terms of Use.</p>

            <section aria-labelledby="disclaimer-information">
              <h2 id="disclaimer-information">1. General information, not regulated advice</h2>
              <p>Site content describes software development, AI applications, local search and digital tools at a general level. It is not legal, financial, medical, tax or other regulated professional advice. Obtain advice from a qualified professional for a decision that requires it.</p>
              <p>No client relationship, confidentiality duty or paid engagement is created by reading the site, using a tool or preparing an enquiry. Project responsibilities must be set out in a separate written agreement.</p>
            </section>

            <section aria-labelledby="disclaimer-outcomes">
              <h2 id="disclaimer-outcomes">2. No guaranteed rankings, approvals or business outcomes</h2>
              <p>Search engines, map platforms, app stores, AI providers and customers control many outcomes. Work can focus on clear deliverables, testing and evidence, but it cannot guarantee a ranking, map position, app approval, download count, revenue, review removal, suspended-profile restoration or AI recommendation.</p>
              <p>GPS metadata is not a Google verification signal or a guaranteed ranking factor. A screenshot is not an analytics chart, and combined changes cannot automatically be attributed to one intervention.</p>
            </section>

            <section aria-labelledby="disclaimer-evidence">
              <h2 id="disclaimer-evidence">3. Portfolio evidence, placeholders and drafts</h2>
              <p>Known facts are presented as known facts. [FILL IN] values are placeholders, not claims about clients, results, prices, dates or contact details. No office, company registration or direct channel should be inferred from an unconfirmed value.</p>
              <p>Journal drafts are visibly incomplete and have no published article body or individual article route. Their titles and placeholder excerpts are not finished guidance. Any future project figure should identify its source, period, role and limitations before publication.</p>
            </section>

            <section aria-labelledby="disclaimer-tools">
              <h2 id="disclaimer-tools">4. Browser tools and generated output</h2>
              <p>Browser tools are provided for practical evaluation on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. Supported inputs are intended to be processed locally in the browser, but device resources, browser support and input quality can affect results.</p>
              <ul>
                <li>Check generated code, metadata, URLs, QR destinations and files before publishing or relying on them.</li>
                <li>A static QR code does not include scan tracking or an editable redirect.</li>
                <li>A campaign-URL tool does not create or configure an analytics account.</li>
                <li>A map-embed generator does not verify a business, guarantee a map position or control the map provider.</li>
                <li>No tool output guarantees accuracy, availability, security or suitability for a particular purpose.</li>
              </ul>
              <p>You remain responsible for the rights to your inputs and outputs and for reviewing them before use.</p>
            </section>

            <section aria-labelledby="disclaimer-ai">
              <h2 id="disclaimer-ai">5. AI-generated information</h2>
              <p>AI output can be incorrect, inconsistent, biased, incomplete or outdated. A model&apos;s answer is not independent verification. Product features that use AI need validation, fallbacks, user controls and a review of provider terms appropriate to the task and data.</p>
              <p>No appearance in an AI answer or recommendation is promised or treated as stable evidence of visibility.</p>
            </section>

            <section aria-labelledby="disclaimer-external">
              <h2 id="disclaimer-external">6. External links and maps</h2>
              <p>External websites, profiles, documents and maps are operated by third parties. Their content, availability, security, accuracy and privacy practices are outside this portfolio&apos;s control. A link is provided for convenience and does not imply endorsement.</p>
              <p>Opening an external destination or optional map preview may share technical information with that provider under its own policy. Review its terms before submitting information.</p>
            </section>

            <section aria-labelledby="disclaimer-changes">
              <h2 id="disclaimer-changes">7. Changes and questions</h2>
              <p>Content, tools and this disclaimer may change. The date above identifies this version. Check the current page, test output in your own conditions and use the contact page for non-sensitive questions after confirming that a delivery channel is available.</p>
            </section>
          </article>

          <aside aria-labelledby="disclaimer-contact" className="mt-12 rounded-[22px] bg-mint-section p-6 sm:p-8">
            <h2 id="disclaimer-contact" className="text-xl font-semibold tracking-[-0.02em] text-ink">Contact and current configuration</h2>
            <p className="mt-3 text-sm leading-7 text-body">Direct email: {email ? <a href={email} className="break-all font-semibold text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:text-teal-900">{site.email}</a> : <span className="break-all font-semibold text-body">{site.email}</span>}</p>
            <p className="mt-2 text-sm leading-7 text-body">{endpointConfigured ? "A contact endpoint is currently configured; accepting a request does not establish a client engagement." : "No contact endpoint is currently configured."} {email ? "A real email fallback is configured." : "The displayed email is a placeholder, not a working or monitored address."}</p>
            <div className="mt-5"><ButtonLink href="/contact" variant="text">Check contact options</ButtonLink></div>
          </aside>

          <LegalLinks current="/disclaimer" />
        </Container>
      </Section>

      <CtaBand
        eyebrow="Evidence first"
        title="Describe the decision you face."
        description="A useful enquiry explains the user, the current system and the result you need without sending confidential data or assuming a guaranteed outcome."
        primary="Discuss your project"
      />

      <JsonLd data={disclaimerSchema} />
    </>
  );
}
