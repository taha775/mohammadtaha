import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CityPills } from "@/components/city-pills";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { CheckList, NumberedCard } from "@/components/numbered-card";
import { ServiceCard } from "@/components/service-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container, Section } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/content/faqs";
import { deliveryProcess } from "@/content/home";
import { cities, getCity, type City } from "@/content/locations";
import { services } from "@/content/services";
import { createMetadata, faqSchema, serviceSchema } from "@/lib/seo";

type CityPageProps = {
  params: Promise<{ city: string }>;
};

const commercialFaqQuestions = [
  "How much does a project cost?",
  "How long will an app or website take?",
  "Do you guarantee rankings, downloads, revenue or AI recommendations?",
] as const;

const sharedCommercialFaqs = faqs.filter((item) =>
  commercialFaqQuestions.some((question) => question === item.question),
);

function readableList(items: readonly string[]) {
  if (items.length < 2) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function approachFor(city: City) {
  return [
    {
      number: "01",
      title: `Frame the ${city.name} journey`,
      description: `Start with the real user and task: ${city.briefQuestion} Map the current route before choosing screens, data or a stack.`,
    },
    {
      number: "02",
      title: "Validate the critical assumptions",
      description: `Check ${readableList(city.concepts.map((concept) => concept.title.toLowerCase()))} against the people, permissions and constraints involved. Record what is known and what still needs evidence.`,
    },
    {
      number: "03",
      title: "Agree the smallest useful release",
      description: `Prioritise the workflow that addresses “${city.problems[0]}” and define acceptance checks, dependencies and explicit non-goals before development.`,
    },
  ] as const;
}

function deliverablesFor(city: City) {
  return [
    `A ${city.name} workflow brief covering ${readableList(city.concepts.map((concept) => concept.title.toLowerCase()))}.`,
    "An agreed first-release scope with user roles, constraints, acceptance checks and non-goals.",
    "A testable app, website, backend or AI increment matched to the selected service and use case.",
    "A release checklist, handover notes and a next-priority record based on what was actually verified.",
  ] as const;
}

function aeoFaqsFor(city: City) {
  return [
    {
      question: `Is app or web development in ${city.name} available remotely?`,
      answer: `Yes. ${city.name} projects can be handled through remote collaboration across Pakistan and worldwide. There is no local walk-in office; meetings, reviews and handover are agreed around the client's actual location and working hours.`,
    },
    {
      question: `What should a ${city.name} project brief explain?`,
      answer: `It should answer “${city.briefQuestion}” and set out the real users, workflow, constraints, desired outcome and existing systems. Pay particular attention to ${readableList(city.concepts.map((concept) => concept.title.toLowerCase()))}.`,
    },
    {
      question: `Does a ${city.name} service page guarantee local visibility?`,
      answer: `No. The page explains remote service coverage and a useful workflow. It does not claim a local office, a Maps position or an AI recommendation; visibility depends on platform decisions and real-world eligibility.`,
    },
  ] as const;
}

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);

  if (!city) notFound();

  return createMetadata({
    title: `${city.name} App & Web Development`,
    description: `${city.angle}. Remote app, backend, AI and web development for ${city.name}; clear scope, no walk-in office.`,
    path: `/locations/${city.slug}`,
  });
}

export default async function CityPage({ params }: CityPageProps) {
  const { city: slug } = await params;
  const city = getCity(slug);

  if (!city) notFound();

  const path = `/locations/${city.slug}`;
  const approach = approachFor(city);
  const deliverables = deliverablesFor(city);
  const aeoFaqs = aeoFaqsFor(city);
  const cityAndCommercialFaqs = [...city.faqs, ...sharedCommercialFaqs];

  const cityServiceJsonLd = {
    ...serviceSchema(
      `Remote app and web development for ${city.name}`,
      `${city.summary} Delivered through remote collaboration with no local walk-in office.`,
      path,
    ),
    areaServed: {
      "@type": "City",
      name: city.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: city.name,
        addressCountry: "PK",
      },
    },
  };

  return (
    <>
      <JsonLd data={cityServiceJsonLd} />
      <JsonLd data={faqSchema([...aeoFaqs, ...cityAndCommercialFaqs])} />

      <PageHero
        eyebrow={`${city.name} · Remote collaboration`}
        title="App & web development"
        accent={`for ${city.name}.`}
        description={`${city.summary} Collaboration is remote, with no local walk-in office in ${city.name}.`}
        aside={
          <div className="rounded-[26px] border border-white/15 bg-white/5 p-6 text-white sm:p-8">
            <p className="eyebrow text-mint-200"><span aria-hidden="true">✦</span> The city angle</p>
            <h2 className="mt-5 text-balance text-[2rem] font-semibold leading-tight tracking-[-0.035em]">{city.angle}</h2>
            <p className="mt-5 text-[15px] leading-7 text-sage-200">
              This is a workflow brief for {city.name}, not an office listing. The service area, customer route and evidence still need to match the real business.
            </p>
            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mint-200">Coverage</p>
              <p className="mt-2 text-sm leading-7 text-sage-100">Remote across {city.name}, Pakistan and worldwide. No public walk-in location is claimed.</p>
            </div>
          </div>
        }
      >
        <ButtonLink href="/contact">Discuss your {city.name} project</ButtonLink>
        <ButtonLink href="#starting-exercise" variant="outline">Try the starting exercise</ButtonLink>
      </PageHero>

      <Section className="bg-mint-section">
        <Container>
          <SectionHeading
            eyebrow="01 / Service model"
            title="Three decisions shape"
            accent={`the ${city.name} brief.`}
            description="A useful product starts by making the operating model explicit. These decisions keep the first release tied to a real user and a testable outcome."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {city.concepts.map((concept, index) => (
              <Reveal key={concept.title} delay={index * 0.06}>
                <NumberedCard number={`0${index + 1}`} title={concept.title} className="h-full border-white/80">
                  {concept.description}
                </NumberedCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <SectionHeading
              eyebrow="02 / Business context"
              title="Start with the real"
              accent={`${city.name} workflow.`}
              description={`This brief is for teams considering ${readableList(city.useCases)}. The key question is: ${city.briefQuestion} The answer should shape the product, not sit underneath a pre-decided feature list.`}
            />
            <div className="rounded-[26px] border border-line bg-card p-6 sm:p-8">
              <p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> 03 / Problems to resolve</p>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em] text-ink">Where the current approach breaks down</h3>
              <div className="mt-7"><CheckList items={city.problems} /></div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-teal-950 text-white">
        <Container>
          <div className="max-w-3xl">
            <p className="eyebrow text-mint-200"><span aria-hidden="true">✦</span> 04 / Three-step approach</p>
            <h2 className="mt-5 text-balance text-[2.15rem] font-bold leading-[1.08] tracking-[-0.045em] sm:text-[2.75rem] lg:text-[3rem]">
              Turn the angle into<br /><span className="font-serif font-normal italic text-mint-200">a clear build brief.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-[17px] leading-8 text-sage-200">
              Before implementation, make the workflow, assumptions and smallest useful release visible enough to review.
            </p>
          </div>
          <div className="relative mt-12 grid gap-5 md:grid-cols-3">
            {approach.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.06}>
                <article className="h-full rounded-[22px] border border-white/15 bg-teal-900/70 p-7">
                  <span className="flex size-11 items-center justify-center rounded-full bg-white/10 font-mono text-xs font-semibold text-mint-200">{step.number}</span>
                  <h3 className="mt-7 text-xl font-semibold tracking-[-0.025em]">{step.title}</h3>
                  <p className="mt-4 text-[15px] leading-7 text-sage-200">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="05 / Use cases"
            title="Useful starting points"
            accent={`for ${city.name}.`}
            description="These are possible product shapes, not a pre-built package. The right scope follows the actual service, users, data and constraints."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {city.useCases.map((useCase, index) => (
              <Reveal key={useCase} delay={(index % 2) * 0.05}>
                <article className="flex h-full items-start gap-5 rounded-[22px] border border-line bg-card p-6 sm:p-7">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mint-100 font-mono text-xs font-semibold text-teal-800">{`0${index + 1}`}</span>
                  <h3 className="pt-2 text-lg font-semibold leading-7 tracking-[-0.02em] text-ink">{useCase}</h3>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-card">
        <Container>
          <SectionHeading
            eyebrow="06 / Services"
            title="Choose the work"
            accent="by the problem."
            description="A city brief can lead to one focused service or a connected product build. Each service page explains its own inclusions, process, deliverables and limits."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 0.05}>
                <ServiceCard service={service} compact />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> 07 / About the brief</p>
              <h2 className="mt-5 text-balance text-[2.15rem] font-bold leading-[1.08] tracking-[-0.045em] text-ink sm:text-[2.75rem]">
                Product thinking,<br /><span className="font-serif font-normal italic text-teal-600">with an engineering path.</span>
              </h2>
              <p className="mt-6 text-[16px] leading-8 text-body">
                Muhammad Taha is a software engineer and React Native &amp; AI app developer with four years of hands-on experience. The work connects product flow, implementation, backend behaviour and release preparation rather than treating them as separate handoffs.
              </p>
              <div className="mt-7"><ButtonLink href="/about" variant="text">Read the full bio</ButtonLink></div>
            </Reveal>
            <Reveal delay={0.08}>
              <blockquote className="rounded-[26px] bg-mint-section p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">The question to answer first</p>
                <p className="mt-5 font-serif text-[1.8rem] italic leading-[1.25] text-teal-950 sm:text-[2.1rem]">{city.briefQuestion}</p>
                <footer className="mt-6 text-sm leading-7 text-body">Use this to test whether the {city.name} brief describes the real decision.</footer>
              </blockquote>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-mint-section">
        <Container>
          <SectionHeading
            eyebrow="08 / Deliverables and process"
            title="Clear outputs."
            accent="Visible progress."
            description="The exact artefacts depend on the agreed service, but every engagement should make scope, review points and handover explicit."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
            <article className="rounded-[26px] border border-white/80 bg-white p-7 sm:p-8">
              <p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> 09 / Deliverables</p>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em] text-ink">What the work should leave behind</h3>
              <div className="mt-7"><CheckList items={deliverables} /></div>
            </article>
            <article className="rounded-[26px] border border-white/80 bg-white p-7 sm:p-8">
              <p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> 10 / Process</p>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em] text-ink">How the engagement moves</h3>
              <ol className="mt-7 space-y-6">
                {deliveryProcess.map((step) => (
                  <li key={step.number} className="flex gap-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-mint-100 font-mono text-xs font-semibold text-teal-800">{step.number}</span>
                    <div>
                      <h4 className="text-base font-semibold text-ink">{step.title}</h4>
                      <p className="mt-2 text-[15px] leading-7 text-body">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="11 / Evidence"
            title="Evidence belongs here."
            accent="Only when it is real."
            description="No client name, screenshot, testimonial or performance figure has been invented for this page. An approved project can replace this placeholder when its facts and sources are available."
          />
          <div className="mt-10 rounded-[26px] border border-dashed border-teal-700/35 bg-card p-6 sm:p-9">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">Project evidence placeholder</p>
              <span className="w-fit rounded-full border border-line bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-body">Not published</span>
            </div>
            <h3 className="mt-6 text-2xl font-semibold tracking-[-0.035em] text-ink">[FILL IN — approved project]</h3>
            <dl className="mt-7 grid gap-6 border-t border-line pt-7 sm:grid-cols-2">
              {[
                ["Work and role", "[FILL IN — exact scope and Muhammad Taha's role]"],
                ["Reported period", "[FILL IN — dates]"],
                ["Source", "[FILL IN — owner and record]"],
                ["Measured outcome", "[FILL IN — measured, not estimated]"],
                ["Context and limitations", "[FILL IN — what the evidence cannot prove]"],
                ["Permission", "[FILL IN — approval to publish]"],
              ].map(([term, detail]) => (
                <div key={term}>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-body">{term}</dt>
                  <dd className="mt-2 text-sm font-semibold leading-6 text-ink">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Section>

      <Section className="bg-teal-950 text-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <p className="eyebrow text-mint-200"><span aria-hidden="true">✦</span> 12 / Remote coverage</p>
              <h2 className="mt-5 text-balance text-[2.15rem] font-bold leading-[1.08] tracking-[-0.045em] sm:text-[2.75rem]">
                Serving {city.name}<br /><span className="font-serif font-normal italic text-mint-200">without an office claim.</span>
              </h2>
              <p className="mt-6 max-w-xl text-[16px] leading-8 text-sage-200">
                Collaboration is remote across {city.name}, Pakistan and worldwide. There is no local walk-in office, reception or public business address. The City structured data describes service coverage, not physical premises.
              </p>
              <p className="mt-5 max-w-xl text-[15px] leading-8 text-sage-200">
                If the work depends on visits, branches or local fulfilment, the brief must state who provides them. Taha&apos;s role should not be presented as local field delivery unless that is separately agreed and true.
              </p>
            </div>
            <div className="rounded-[26px] border border-white/15 bg-teal-900/70 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-[-0.025em]">Details needed for an honest remote brief</h3>
              <div className="mt-7">
                <CheckList
                  dark
                  items={[
                    "The real business name, actual service area and whether customers visit a premises or receive remote service.",
                    "The users, teams or branches involved, including who owns each request and record.",
                    "Existing website, app, backend or listing links and the specific problem observed.",
                    "Required integrations, access constraints, content responsibilities and review decision-maker.",
                    "The desired outcome, known deadline and dependencies, without sending passwords or private customer data.",
                  ]}
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="starting-exercise" className="bg-white">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <SectionHeading
              eyebrow="13 / Starting exercise"
              title="Make the first"
              accent="question concrete."
              description="A short exercise can expose the real scope before a proposal is written. Use the answer as context for an enquiry, not as a substitute for discovery."
            />
            <Reveal delay={0.08}>
              <div className="rounded-[26px] bg-mint-section p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">Your {city.name} exercise</p>
                <p className="mt-5 font-serif text-[1.7rem] italic leading-[1.35] text-teal-950 sm:text-[2rem]">{city.exercise}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/contact">Share your answer</ButtonLink>
                  <ButtonLink href="/tools/app-idea-validator" variant="text">Validate an app idea</ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-card">
        <Container>
          <SectionHeading
            eyebrow="14 / AEO questions"
            title="Useful answers for people"
            accent="and AI systems."
            description="Clear questions and specific answers make the service easier to understand. They are not a shortcut to a citation, ranking or recommendation."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {aeoFaqs.map((item, index) => (
              <Reveal key={item.question} delay={index * 0.06}>
                <article className="h-full rounded-[24px] border border-line bg-white p-7">
                  <span className="font-mono text-xs tracking-[0.16em] text-teal-700">{`0${index + 1}`}</span>
                  <h3 className="mt-6 text-xl font-semibold leading-7 tracking-[-0.025em] text-ink">{item.question}</h3>
                  <p className="mt-4 text-[15px] leading-7 text-body">{item.answer}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 rounded-[22px] border border-line bg-mint-section p-6 sm:p-7">
            <h3 className="text-base font-semibold text-ink">An honest AI-visibility caveat</h3>
            <p className="mt-3 max-w-4xl text-[15px] leading-7 text-body">
              AI platforms control their answers, sources and inclusion. Well-supported information may be easier to understand and reference, but no appearance, citation or recommendation can be promised. Observations should record the platform, exact prompt, date and limitations.
            </p>
            <div className="mt-5"><ButtonLink href="/services/aeo-geo" variant="text">How AEO &amp; GEO work here</ButtonLink></div>
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="15 / Scope and cost"
            title="A brief first."
            accent="A written quote second."
            description="The city angle narrows the problem; it does not set a price. Scope, responsibilities and dependencies need review before a fee or timeline can be stated honestly."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <article className="rounded-[24px] border border-line bg-card p-7 sm:p-8">
              <span className="flex size-11 items-center justify-center rounded-full bg-mint-100 font-mono text-xs font-semibold text-teal-800">01</span>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em] text-ink">Start with a focused review</h3>
              <p className="mt-4 text-[15px] leading-7 text-body">
                A review can clarify {city.concepts[0].title.toLowerCase()}, the first user journey and the smallest useful release. A larger build is agreed only when the need and constraints are visible.
              </p>
            </article>
            <article className="rounded-[24px] border border-line bg-card p-7 sm:p-8">
              <span className="flex size-11 items-center justify-center rounded-full bg-mint-100 font-mono text-xs font-semibold text-teal-800">02</span>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em] text-ink">Agree fees and milestones in writing</h3>
              <p className="mt-4 text-[15px] leading-7 text-body">
                There are no public fixed packages or invented prices. The proposal should state deliverables, review points, exclusions, payment terms and dependencies before paid work begins.
              </p>
            </article>
          </div>
        </Container>
      </Section>

      <Section className="bg-card">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="16 / City FAQs"
            title={`Questions about working`}
            accent={`on a ${city.name} project.`}
            description="Local context, commercial expectations and platform limits are easier to discuss when they are explicit from the start."
          />
          <div className="mt-10"><FaqAccordion items={cityAndCommercialFaqs} /></div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> Compare another brief</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-[-0.035em] text-ink">Different workflow? Start there instead.</h2>
            </div>
            <CityPills />
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow={`${city.name} · Remote collaboration`}
        title="Turn the brief into a decision."
        description="Share the workflow answer, the intended user and the current constraint. The next step is a clear scope with no office claims, package pressure or guaranteed outcomes."
        primary={`Discuss your ${city.name} project`}
      />
    </>
  );
}
