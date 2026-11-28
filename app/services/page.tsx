import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { CheckList, NumberedCard } from "@/components/numbered-card";
import { ProjectPlaceholder } from "@/components/placeholder-art";
import { ServiceCard } from "@/components/service-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container, Section } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/content/services";
import { createMetadata, faqSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "App, AI, Web & Local Search Services",
  description:
    "Six problem-led services covering React Native apps, backend APIs, AI integration, local SEO, AEO/GEO and Next.js websites.",
  path: "/services",
});

const scopeReasons = [
  "A focused review can be enough before a larger build.",
  "Connected work is added only when a dependency or user need supports it.",
  "Responsibilities, acceptance checks and fees are agreed in writing before paid work.",
] as const;

const hubProcess = [
  {
    number: "01",
    title: "Review",
    description:
      "Inspect the idea, product, public pages or current system. Name the observed problem and the evidence still missing before recommending a change.",
  },
  {
    number: "02",
    title: "Agree",
    description:
      "Write down the scope, responsibilities, dependencies and acceptance checks. Fees follow that review rather than a public package.",
  },
  {
    number: "03",
    title: "Implement",
    description:
      "Deliver reviewable increments, record decisions and separate completed work from outcomes controlled by stores, platforms or users.",
  },
] as const;

const hubFaqs = [
  services[0].faqs[2],
  services[1].faqs[1],
  services[2].faqs[1],
  services[3].faqs[0],
] as const;

const connectedSlugs = ["app-development", "backend-apis", "local-seo"] as const;
const connectedServices = services.filter((service) =>
  connectedSlugs.some((slug) => slug === service.slug),
);
const additionalSlugs = ["ai-apps", "aeo-geo", "web-development"] as const;
const additionalServices = services.filter((service) =>
  additionalSlugs.some((slug) => slug === service.slug),
);

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={faqSchema(hubFaqs)} />

      <PageHero
        eyebrow="Services"
        title="Choose the work"
        accent="by the problem."
        description="Apps, backends, AI features, websites and search work can stand alone or connect. The scope should follow the issue, not a pre-built bundle."
      >
        <ButtonLink href="/contact">Discuss your project</ButtonLink>
        <ButtonLink href="#compare-services" variant="outline">Compare services</ButtonLink>
      </PageHero>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Six starting points"
            title="Start with what is"
            accent="not working."
            description="Each service is framed around a real problem. Explore the one that matches your situation, then define the smallest useful scope together."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 0.06}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-mint-section">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <SectionHeading
              eyebrow="Right-sized scope"
              title="Do you need"
              accent="all services?"
              description="No. A single review, one connected workflow or a focused release may be enough. More services should solve a defined dependency, not make the proposal look bigger."
            />
            <div className="rounded-[26px] border border-white/80 bg-white p-7 sm:p-9">
              <p className="font-serif text-4xl italic text-teal-700">No bundle required.</p>
              <p className="mt-5 text-[16px] leading-8 text-body">
                Start with the problem you can describe and the outcome you can observe. If another discipline is needed, its place in the work should be explicit.
              </p>
              <div className="mt-7">
                <CheckList items={scopeReasons} />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="How scope works"
            title="Review. Agree."
            accent="Then implement."
            description="A short, visible decision process keeps the work grounded and makes it easier to tell what is included, what is waiting and what has actually changed."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {hubProcess.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.06}>
                <NumberedCard number={step.number} title={step.title} className="h-full">
                  {step.description}
                </NumberedCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="compare-services" className="scroll-mt-28 bg-card">
        <Container>
          <SectionHeading
            eyebrow="Service comparison"
            title="Choose the work"
            accent="by need."
            description="Use the problem column to find the right conversation. Example outputs are tangible starting points, not promised results or fixed packages."
          />
          <div
            className="mt-10 overflow-x-auto rounded-[24px] border border-line bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
            role="region"
            aria-label="Service comparison table; scroll horizontally on small screens"
            tabIndex={0}
          >
            <table className="w-full min-w-[780px] border-collapse text-left">
              <caption className="sr-only">Compare services by when to discuss them and an example output.</caption>
              <thead className="bg-teal-950 text-white">
                <tr>
                  <th scope="col" className="px-6 py-5 text-xs font-semibold uppercase tracking-[0.14em]">Service</th>
                  <th scope="col" className="px-6 py-5 text-xs font-semibold uppercase tracking-[0.14em]">Discuss it when</th>
                  <th scope="col" className="px-6 py-5 text-xs font-semibold uppercase tracking-[0.14em]">Example output</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.slug} className="border-t border-line align-top">
                    <th scope="row" className="w-[27%] px-6 py-6">
                      <Link
                        href={`/services/${service.slug}`}
                        className="text-[15px] font-semibold leading-6 text-teal-800 underline-offset-4 transition hover:text-teal-600 hover:underline"
                      >
                        {service.title}
                      </Link>
                      <span className="mt-2 block font-mono text-[10px] tracking-[0.16em] text-body">{service.number}</span>
                    </th>
                    <td className="w-[40%] px-6 py-6 text-sm leading-7 text-body">{service.problem}</td>
                    <td className="w-[33%] px-6 py-6 text-sm leading-7 text-body">{service.deliverables[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Connected work"
            title="Different disciplines."
            accent="One customer experience."
            description="A screen, an API, an AI response and a search listing are parts of the same product journey. Decisions in one area can change what the others need to do."
          />
          <div className="dark-grid mt-12 overflow-hidden rounded-[28px] p-7 text-white sm:p-10 lg:p-12">
            <div className="grid gap-8 md:grid-cols-3">
              {connectedServices.map((service) => (
                <article key={service.slug} className="border-l border-white/20 pl-5">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-mint-200">{service.number}</span>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em]">
                    <Link href={`/services/${service.slug}`} className="transition hover:text-mint-200">
                      {service.shortTitle}
                    </Link>
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-sage-200">{service.description}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-5 border-t border-white/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
              <p className="text-sm font-semibold text-sage-100">Connect these only when the scope calls for them:</p>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {additionalServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="text-sm font-semibold text-mint-200 underline-offset-4 transition hover:text-white hover:underline"
                  >
                    {service.shortTitle} <span aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
            </div>
            <p className="mt-7 max-w-3xl text-sm leading-7 text-sage-300">
              Google Business Profile and citation cleanup are workstreams inside <Link href="/services/local-seo" className="font-semibold text-sage-100 underline underline-offset-4">Local SEO</Link>, not separate service routes or guaranteed placements.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="bg-mint-section">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Project evidence"
                title="Real work."
                accent="Context before claims."
                description="This space is reserved for an approved project. It stays a placeholder until the project name, Taha&apos;s role, source and measured period can be stated accurately."
              />
              <dl className="mt-8 grid gap-5 border-y border-teal-800/15 py-6 sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-body">Work</dt>
                  <dd className="mt-2 text-sm font-semibold text-ink">[FILL IN — project and role]</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-body">Reported period</dt>
                  <dd className="mt-2 text-sm font-semibold text-ink">[FILL IN]</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-body">Source</dt>
                  <dd className="mt-2 text-sm font-semibold text-ink">[FILL IN]</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-body">Outcome</dt>
                  <dd className="mt-2 text-sm font-semibold text-ink">[FILL IN — measured, not estimated]</dd>
                </div>
              </dl>
              <div className="mt-7">
                <ButtonLink href="/work" variant="text">See the project library</ButtonLink>
              </div>
            </Reveal>
            <Reveal>
              <ProjectPlaceholder label="approved services project screenshot" />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-white pt-0">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="FAQs"
            title="Useful answers"
            accent="before a scope."
            description="These questions come from the service records themselves. They set expectations without promising outcomes outside the work&apos;s control."
          />
          <div className="mt-10">
            <FaqAccordion items={hubFaqs} defaultOpen />
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="A clearer first step"
        title="Start with the problem."
        description="Share what exists now, what is getting in the way and what a useful next step would look like. Scope and fees are agreed after a review."
        primary="Discuss your project"
      />
    </>
  );
}
