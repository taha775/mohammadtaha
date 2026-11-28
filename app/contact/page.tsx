import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { CheckList, NumberedCard } from "@/components/numbered-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container, Section } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/content/services";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl, emailHref, isRealUrl, site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Contact — Discuss Your App or Website",
  description: "Send a project enquiry about a React Native app, backend, AI feature, local SEO or Next.js website. See the current delivery status and direct-channel placeholders honestly.",
  path: "/contact",
});

const enquiryChecklist = [
  "The product or website link, if one already exists.",
  "The intended user and the problem you want to solve.",
  "Any deadline, existing developer context or technical constraint.",
  "What you have already tried and what a useful outcome would look like.",
] as const;

const nextSteps = [
  {
    number: "01",
    title: "Review the context",
    description: "The intended user, current system, constraints and requested outcome are considered before recommending work.",
  },
  {
    number: "02",
    title: "Clarify the scope",
    description: "Questions, responsibilities, integrations and acceptance checks are made explicit. Unknowns are not filled with assumptions.",
  },
  {
    number: "03",
    title: "Agree written terms",
    description: "Any paid work follows a written proposal covering scope, fees, ownership, dependencies and review points.",
  },
] as const;

export default function ContactPage() {
  const email = emailHref();
  const whatsapp = whatsappHref();
  const socialChannels = [
    { label: "GitHub", value: site.github, href: isRealUrl(site.github) ? site.github : null },
    { label: "LinkedIn", value: site.linkedin, href: isRealUrl(site.linkedin) ? site.linkedin : null },
  ];
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Muhammad Taha",
    description: metadata.description,
    url: absoluteUrl("/contact"),
    inLanguage: "en",
    mainEntity: {
      "@type": "Person",
      "@id": absoluteUrl("/about#person"),
      name: site.name,
      jobTitle: "Software Engineer",
    },
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell me what you are building."
        accent="Start with the real problem."
        description="Share the intended user, the current situation and the outcome you need. You do not need a finished specification before starting a conversation."
        aside={
          <div lang="ur" dir="rtl" className="rounded-[24px] border border-white/20 bg-white/10 p-6 text-right sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mint-200">Urdu میں خوش آمدید</p>
            <p className="mt-4 text-lg leading-9 text-white">اپنی پروجیکٹ کا مقصد، صارفین اور موجودہ صورتحال سادہ الفاظ میں بتائیں۔ Urdu میں پیغام بھیجنا بالکل ٹھیک ہے۔</p>
            <p className="mt-4 text-sm leading-7 text-sage-200">براہِ کرم پاسورڈز، خفیہ کلیدیں یا نجی گاہک کا ڈیٹا شیئر نہ کریں۔</p>
          </div>
        }
      >
        <ButtonLink href="#enquiry">Start your enquiry</ButtonLink>
        <ButtonLink href="/faqs" variant="outline">Read the FAQs</ButtonLink>
      </PageHero>

      <Section id="enquiry" className="scroll-mt-28 bg-mint-section">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Project enquiry"
                title="A useful first message"
                accent="starts here."
                description="Concrete context is more useful than a long feature list. If the service is not clear, choose “Not sure yet” and describe the problem."
              />
              <h3 className="mt-9 text-base font-semibold text-ink">Helpful details</h3>
              <div className="mt-5"><CheckList items={enquiryChecklist} /></div>
              <div className="mt-8 rounded-2xl border border-white/80 bg-white/70 p-5">
                <h3 className="text-sm font-semibold text-ink">Privacy and sensitive information</h3>
                <p className="mt-3 text-sm leading-7 text-body">Never include passwords, secret keys, payment details or confidential customer lists. Read the <Link href="/privacy-policy" className="font-semibold text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:text-teal-900">Privacy Policy</Link> for the current browser-only, email and optional-endpoint behaviour.</p>
              </div>
            </div>
            <ContactForm serviceOptions={services.map((service) => service.shortTitle)} />
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="What happens next"
            title="A clear next step."
            accent="Not a sales pitch."
            description="When a working delivery channel is available, the intended sequence is below. There is no public response-time promise, and submitting an enquiry does not start paid work."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {nextSteps.map((step) => <NumberedCard key={step.number} number={step.number} title={step.title} className="h-full">{step.description}</NumberedCard>)}
          </div>
        </Container>
      </Section>

      <Section className="bg-card">
        <Container>
          <SectionHeading
            eyebrow="Direct channels"
            title="Use a real channel."
            accent="Placeholders are not links."
            description="The values below come from the site configuration. A channel is linked only after a real address or URL has been supplied; no fake email, WhatsApp or social profile is presented as active."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <article className="rounded-[22px] border border-line bg-white p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">Email</p>
              <h3 className="mt-4 text-lg font-semibold text-ink">Direct email</h3>
              {email ? <a href={email} className="mt-4 inline-block break-all font-semibold text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:text-teal-900">{site.email}</a> : <p className="mt-4 break-all font-semibold text-body">{site.email}</p>}
              <p className="mt-3 text-sm leading-6 text-body">{email ? "Opens your email app. You still need to send the message." : "Not configured. This placeholder is not a working or monitored address."}</p>
            </article>

            <article className="rounded-[22px] border border-line bg-white p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">WhatsApp</p>
              <h3 className="mt-4 text-lg font-semibold text-ink">WhatsApp enquiry</h3>
              {whatsapp ? <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block break-all font-semibold text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:text-teal-900">{site.whatsapp}</a> : <p className="mt-4 break-all font-semibold text-body">{site.whatsapp}</p>}
              <p className="mt-3 text-sm leading-6 text-body">{whatsapp ? "Opens WhatsApp in a new tab. No conversation is started automatically." : "Not configured. This placeholder does not open WhatsApp."}</p>
            </article>

            {socialChannels.map((channel) => (
              <article key={channel.label} className="rounded-[22px] border border-line bg-white p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">{channel.label}</p>
                <h3 className="mt-4 text-lg font-semibold text-ink">{channel.label} profile</h3>
                {channel.href ? <a href={channel.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block break-all font-semibold text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:text-teal-900">{channel.value}</a> : <p className="mt-4 break-all font-semibold text-body">{channel.value}</p>}
                <p className="mt-3 text-sm leading-6 text-body">{channel.href ? "Opens the external profile in a new tab." : "Not configured. No external profile link is shown."}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <JsonLd data={contactSchema} />
    </>
  );
}
