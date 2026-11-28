import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { Container, Section } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/content/faqs";
import { createMetadata, faqSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "FAQs — Apps, AI, SEO and Enquiries",
  description: "Read 18 clear answers about working with Muhammad Taha, project scope, React Native, AI limitations, local SEO, browser tools and contact enquiries.",
  path: "/faqs",
});

const groups = [
  {
    id: "projects",
    title: "Projects and collaboration",
    description: "Starting points, scope, timelines, platforms, existing teams and ownership.",
    indices: [0, 1, 2, 4, 5, 6, 7],
  },
  {
    id: "ai-evidence",
    title: "AI, evidence and measurement",
    description: "Model choice, fallback behaviour, meaningful measures and the limits of outcome claims.",
    indices: [8, 9, 10, 11, 3],
  },
  {
    id: "local-search",
    title: "Local search and reputation",
    description: "Business-profile recovery, genuine reviews and the limits of geotagging.",
    indices: [12, 13, 15],
  },
  {
    id: "tools-contact",
    title: "Tools, contact and privacy",
    description: "Browser-only tools, what an enquiry does and whether Urdu is welcome.",
    indices: [14, 16, 17],
  },
] as const;

export default function FaqsPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Useful answers."
        accent="Before we start."
        description="Clear expectations reduce wasted work. These answers explain what can be scoped, what must be evidenced and which outcomes cannot be guaranteed."
      />

      <Section className="bg-white">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="All questions"
            title="The practical details."
            accent="With the limits stated."
            description={`${faqs.length} questions are grouped below. Open any question to read its answer; keyboard focus and expanded states are announced by the accordion.`}
          />

          <nav aria-label="FAQ categories" className="mt-9 flex flex-wrap gap-3">
            {groups.map((group) => (
              <Link key={group.id} href={`#${group.id}`} className="inline-flex min-h-10 items-center rounded-full border border-line bg-card px-4 py-2 text-xs font-semibold text-teal-800 transition hover:border-teal-600 hover:bg-mint-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600">
                {group.title}
              </Link>
            ))}
          </nav>

          <div className="mt-16 space-y-16">
            {groups.map((group, index) => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-28">
                <p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> 0{index + 1} / FAQ category</p>
                <h2 id={`${group.id}-title`} className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">{group.title}</h2>
                <p className="mt-3 text-sm leading-7 text-body">{group.description}</p>
                <div className="mt-7">
                  <FaqAccordion items={group.indices.map((questionIndex) => faqs[questionIndex])} defaultOpen={index === 0} />
                </div>
              </section>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Still unclear?"
        title="Bring the actual problem."
        description="A short description of the user, the current system and the decision you need to make is enough to begin. Scope and fees are agreed separately."
        primary="Discuss your project"
      />

      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
