import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { CheckList, NumberedCard } from "@/components/numbered-card";
import { CityPills } from "@/components/city-pills";
import { ButtonLink } from "@/components/ui/button-link";
import { Container, Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cities } from "@/content/locations";
import { absoluteUrl } from "@/lib/site";
import { createMetadata, faqSchema, serviceSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Software Development Across Pakistan",
  description:
    "Explore nine city briefs for remote app, backend, AI and web development. Choose by workflow, not office location; no walk-in offices are claimed.",
  path: "/locations",
});

const locationFaqs = [
  {
    question: "Are these local offices?",
    answer:
      "No. Every brief describes remote collaboration and a service area. Muhammad Taha does not claim an office, address or walk-in location in any of the nine cities.",
  },
  {
    question: "Which city page should I use?",
    answer:
      "Use the page that best matches the real customer journey and business workflow. If you serve several cities, start with the primary workflow rather than publishing a page for every place name.",
  },
  {
    question: "Do city pages guarantee local search visibility?",
    answer:
      "No. A city page can clarify a genuine service area and answer useful questions, but it does not guarantee a Maps position, a search ranking or an AI recommendation.",
  },
  {
    question: "Can we work together if my city is not listed?",
    answer:
      "Yes. Collaboration is remote across Pakistan and worldwide. Choose the closest relevant brief for context, or use the contact page to describe the actual workflow directly.",
  },
] as const;

const cityGuide = [
  {
    number: "01",
    title: "Start with the customer",
    description:
      "Choose the city your customers genuinely associate with the service. A searched place name is not, by itself, a reason to claim coverage.",
  },
  {
    number: "02",
    title: "Match the real workflow",
    description:
      "Use the brief whose questions fit the work: a first app launch, branch routing, a SaaS scope, local enquiries or an export-buyer journey.",
  },
  {
    number: "03",
    title: "Keep coverage honest",
    description:
      "For several locations, document the actual service areas and operating differences. Do not invent branches, addresses or duplicate business profiles.",
  },
] as const;

const remoteDetails = [
  "Meetings, reviews and handover happen remotely across Pakistan and worldwide.",
  "No local walk-in office, reception or public business address is claimed in any listed city.",
  "A city page describes a useful service context, not a promise of local presence or platform visibility.",
] as const;

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Pakistan city briefs for remote software development",
  description:
    "Nine workflow-led city briefs for remote app, backend, AI and web development, with no local office claims.",
  url: absoluteUrl("/locations"),
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: cities.length,
    itemListElement: cities.map((city, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${city.name} software development brief`,
      url: absoluteUrl(`/locations/${city.slug}`),
    })),
  },
};

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={collectionSchema} />
      <JsonLd
        data={serviceSchema(
          "Remote software development across Pakistan",
          "Workflow-led app, backend, AI and Next.js web development through remote collaboration, without local walk-in office claims.",
          "/locations",
        )}
      />
      <JsonLd data={faqSchema(locationFaqs)} />

      <PageHero
        eyebrow="Locations"
        title="Different cities."
        accent="Different product questions."
        description="Nine practical briefs for teams across Pakistan, shaped around real customer journeys rather than office addresses. All work is collaborative and remote."
        aside={
          <div className="rounded-[26px] border border-white/15 bg-white/5 p-6 text-white sm:p-8">
            <p className="eyebrow text-mint-200"><span aria-hidden="true">✦</span> Remote by design</p>
            <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">A service area is not an office.</h2>
            <p className="mt-4 text-[15px] leading-7 text-sage-200">
              These pages help a business explain its workflow and next step. They do not claim local premises, staff or rankings.
            </p>
            <div className="mt-6"><CheckList items={remoteDetails} dark /></div>
          </div>
        }
      >
        <ButtonLink href="#city-briefs">Find your city brief</ButtonLink>
        <ButtonLink href="/contact" variant="outline">Discuss remote work</ButtonLink>
      </PageHero>

      <Section id="how-to-use" className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Choose a brief"
            title="Choose by workflow,"
            accent="not by postcode."
            description="The right page depends on what the business does and what the customer needs to decide. Start with one primary journey, then document any genuine local differences."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {cityGuide.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.06}>
                <NumberedCard number={item.number} title={item.title} className="h-full bg-card">
                  {item.description}
                </NumberedCard>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 rounded-[24px] border border-line bg-mint-section p-6 sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-ink">Need a quick route?</h3>
                <p className="mt-2 max-w-2xl text-[15px] leading-7 text-body">
                  Open a city brief, answer its starting question and compare the use cases. You can still contact Taha directly if none is an exact fit.
                </p>
              </div>
              <ButtonLink href="/contact" variant="text">Describe your workflow</ButtonLink>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="city-briefs" className="bg-mint-section">
        <Container>
          <SectionHeading
            eyebrow="Nine city briefs"
            title="One country."
            accent="Nine useful starting points."
            description="Each brief has its own angle, common problems, practical exercise and questions. The shared foundation is remote collaboration and an honest account of what the work can deliver."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cities.map((city, index) => (
              <Reveal key={city.slug} delay={(index % 3) * 0.05}>
                <Link
                  href={`/locations/${city.slug}`}
                  aria-label={`Read the ${city.name} city brief`}
                  className="group flex h-full flex-col rounded-[24px] border border-white/80 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-teal-600 hover:shadow-[0_24px_55px_-28px_rgba(14,58,55,0.45)] sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.18em] text-teal-700">{String(index + 1).padStart(2, "0")}</span>
                    <span className="rounded-full bg-mint-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-teal-800">City brief</span>
                  </div>
                  <h3 className="mt-8 text-[1.65rem] font-semibold tracking-[-0.035em] text-ink">{city.name}</h3>
                  <p className="mt-3 font-serif text-[1.35rem] italic leading-tight text-teal-700">{city.angle}</p>
                  <p className="mt-5 text-[15px] leading-7 text-body">{city.summary}</p>
                  <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-teal-800">
                    Read the {city.name} brief
                    <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="Remote coverage"
              title="Based in Pakistan."
              accent="Working without borders."
              description="City context can improve a brief, but it should never be used as a substitute for a real address or operating model. Collaboration happens online, with written scope and review points."
            />
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.025em] text-ink">Explore another city</h3>
              <div className="mt-6"><CityPills /></div>
              <p className="mt-7 text-sm leading-7 text-body">
                Looking for the wider service model? <Link href="/services" className="font-semibold text-teal-700 underline decoration-mint-200 underline-offset-4 hover:text-teal-900">Compare app, backend, AI, SEO and web services</Link>.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-card">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Location FAQs"
            title="Useful answers"
            accent="before choosing a page."
            description="The important distinctions are service coverage, genuine eligibility and what a city brief can honestly establish."
          />
          <div className="mt-10"><FaqAccordion items={locationFaqs} /></div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Remote collaboration"
        title="Bring the real workflow."
        description="Share the customer, the task and the constraint. The first step is a useful brief and a clear scope, not a claim about local presence."
        primary="Discuss your project"
      />
    </>
  );
}
