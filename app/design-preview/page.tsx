import type { Metadata } from "next";
import { CityPills } from "@/components/city-pills";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { NumberedCard } from "@/components/numbered-card";
import { MapPlaceholder, PortraitPlaceholder, ProjectPlaceholder } from "@/components/placeholder-art";
import { ServiceCard } from "@/components/service-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container, Section } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/content/services";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Design Preview",
  description: "Component and responsive design preview for the Muhammad Taha portfolio.",
  path: "/design-preview",
  noindex: true,
});

const previewFaqs = [
  { question: "Is this accordion keyboard accessible?", answer: "Yes. Each question is a real button with expanded state and a labelled content region." },
  { question: "Does motion respect reduced preferences?", answer: "Yes. Reveals and accordion transitions are disabled when reduced motion is requested." },
];

export default function DesignPreviewPage() {
  return (
    <>
      <PageHero eyebrow="Internal preview" title="The portfolio" accent="design system." description="A component-level view of the colours, typography, cards, controls and content patterns used across the site.">
        <ButtonLink href="/">Back to homepage</ButtonLink>
        <span className="inline-flex items-center rounded-full border border-white/20 px-5 py-3 text-sm text-sage-100">Check at 390px and 1440px</span>
      </PageHero>

      <Section>
        <Container>
          <SectionHeading eyebrow="01 / Foundations" title="Colour, type" accent="and space." description="Dark teal anchors the experience. White and pale mint keep long pages readable. Bright mint is reserved for accents on dark surfaces." />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              ["#0B2E2C", "Deep teal", "text-white"],
              ["#123F3C", "Dark teal", "text-white"],
              ["#087F6C", "Accent teal", "text-white"],
              ["#A7F3D0", "Bright mint", "text-teal-950"],
              ["#E7F4EE", "Pale mint", "text-teal-950"],
              ["#F3F5F4", "Soft card", "text-teal-950"],
            ].map(([color, label, text]) => <div key={color} className={`flex aspect-square flex-col justify-between rounded-[20px] p-4 ${text}`} style={{ backgroundColor: color }}><span className="font-mono text-[10px] opacity-75">{color}</span><span className="text-sm font-semibold">{label}</span></div>)}
          </div>
          <div className="mt-14 grid gap-10 border-t border-line pt-12 lg:grid-cols-2">
            <div><p className="eyebrow text-teal-700">Sans / Inter</p><p className="mt-5 text-5xl font-bold tracking-[-0.05em] text-ink">Clear by design.</p><p className="mt-4 max-w-md leading-8 text-body">Body copy uses a comfortable measure, generous line height and a neutral green-grey that remains readable on white.</p></div>
            <div><p className="eyebrow text-teal-700">Serif / Instrument Serif</p><p className="mt-5 font-serif text-6xl italic leading-none text-teal-700">A human signature.</p><p className="mt-4 max-w-md leading-8 text-body">The italic serif gives headings a warmer counterpoint without becoming a decorative barrier to readability.</p></div>
          </div>
        </Container>
      </Section>

      <Section className="bg-mint-section">
        <Container>
          <SectionHeading eyebrow="02 / Controls" title="One clear" accent="next action." description="Pill buttons use the teal-to-mint gradient, accessible dark-teal labels and a white arrow disc." />
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/contact">Book a consultation</ButtonLink>
            <ButtonLink href="/about" variant="light">Explore the work</ButtonLink>
            <ButtonLink href="/faqs" variant="outline">Read the FAQs</ButtonLink>
            <ButtonLink href="/tools" variant="text">Browse free tools</ButtonLink>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <label className="block"><span className="field-label">Your name</span><input className="field" placeholder="Enter your name" /></label>
            <label className="block"><span className="field-label">Project type</span><select className="field" defaultValue=""><option value="" disabled>Select a project type</option><option>Mobile app</option><option>Backend</option><option>AI feature</option><option>Website</option></select></label>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="03 / Cards" title="Structure with" accent="room to breathe." description="Numbered problem cards and service cards share the same radius, border and restrained hover behaviour." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {["The idea has no first release", "The backend is not dependable", "The AI feature has no clear use", "The website does not answer"].map((title, index) => <NumberedCard key={title} number={`0${index + 1}`} title={title}>Start by defining the user, the problem and the evidence that would show the work is useful.</NumberedCard>)}
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.slug} service={service} compact />)}
          </div>
        </Container>
      </Section>

      <Section className="bg-card">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <PortraitPlaceholder className="max-w-lg" />
            <div>
              <SectionHeading eyebrow="04 / Media" title="Placeholders that" accent="tell the truth." description="Missing portraits, screenshots and map details are labelled instead of being replaced with fake people, clients or performance charts." />
              <p className="mt-6 leading-8 text-body">Replace each placeholder with approved material, use explicit image dimensions and preserve the same aspect ratio to avoid layout shift.</p>
              <div className="mt-8"><CityPills limit={5} /></div>
            </div>
          </div>
          <div className="mt-14"><ProjectPlaceholder label="approved project visual" /></div>
          <div className="mt-14"><MapPlaceholder /></div>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="05 / Disclosure" title="Answers without" accent="the fine-print maze." description="Questions remain available to keyboard and assistive-technology users, with a smooth height transition when motion is allowed." />
          <div className="mt-10"><FaqAccordion items={previewFaqs} defaultOpen /></div>
        </Container>
      </Section>

      <CtaBand title="Ready to build the real pages?" description="The shared system is in place. Content routes and browser-only tools follow the same patterns." primary="Return to the site" />
    </>
  );
}
