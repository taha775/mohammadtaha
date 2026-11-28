import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { CheckList, NumberedCard } from "@/components/numbered-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container, Section } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getService, services, type Service } from "@/content/services";
import { createMetadata, faqSchema, serviceSchema } from "@/lib/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

const connectedSlugsByService: Record<string, readonly string[]> = {
  "app-development": ["backend-apis", "ai-apps", "web-development"],
  "backend-apis": ["app-development", "ai-apps", "web-development"],
  "ai-apps": ["app-development", "backend-apis", "aeo-geo"],
  "local-seo": ["web-development", "aeo-geo"],
  "aeo-geo": ["web-development", "local-seo"],
  "web-development": ["app-development", "aeo-geo", "local-seo"],
};

function metaDescription(description: string) {
  if (description.length <= 155) return description;

  const shortened = description.slice(0, 154);
  const lastSpace = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, lastSpace > 0 ? lastSpace : 154).trimEnd()}…`;
}

function connectedServices(service: Service) {
  const slugs = connectedSlugsByService[service.slug] ?? [];
  return services.filter((candidate) => slugs.includes(candidate.slug));
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  return createMetadata({
    title: `${service.shortTitle} Services`,
    description: metaDescription(service.description),
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const relatedServices = connectedServices(service);
  const finalDeliverable = service.deliverables[service.deliverables.length - 1];

  return (
    <>
      <JsonLd data={serviceSchema(service.title, service.description, path)} />
      <JsonLd data={faqSchema(service.faqs)} />

      <PageHero
        eyebrow={`${service.number} / ${service.shortTitle}`}
        title={service.title}
        accent="Built for real use."
        description={service.description}
      >
        <ButtonLink href="/contact">Discuss this service</ButtonLink>
        <ButtonLink href="#included" variant="outline">See what is included</ButtonLink>
      </PageHero>

      <Section>
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <SectionHeading
              eyebrow="Problem framing"
              title="Name the problem"
              accent="before the fix."
              description="A useful scope begins with the situation as it is now. The work should respond to that problem, with assumptions and missing evidence made visible."
            />
            <figure className="rounded-[26px] border border-line bg-mint-section p-7 sm:p-9">
              <p className="eyebrow text-teal-800">The current problem</p>
              <blockquote className="mt-6">
                <p className="text-balance font-serif text-[2rem] italic leading-[1.2] text-teal-950 sm:text-[2.5rem]">
                  {service.problem}
                </p>
              </blockquote>
              <figcaption className="mt-7 border-t border-teal-800/15 pt-6 text-sm leading-7 text-body">
                This is the starting point for review, not a diagnosis based on assumptions.
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section id="included" className="scroll-mt-28 bg-card">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <SectionHeading
              eyebrow="Included areas"
              title="What this service"
              accent="can include."
              description="The exact mix follows the agreed problem. These six areas define the conversation; the written scope decides which ones belong in the work."
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[24px] border border-line bg-white p-7">
                <h3 className="sr-only">Included areas one to three</h3>
                <CheckList items={service.includes.slice(0, 3)} />
              </div>
              <div className="rounded-[24px] border border-line bg-white p-7">
                <h3 className="sr-only">Included areas four to six</h3>
                <CheckList items={service.includes.slice(3, 6)} />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Scope and context"
            title="Connected work"
            accent="needs context."
            description="The first output, opening review and final handover should tell one story. Related services join only when their responsibilities and dependencies are clear."
          />

          <div className="dark-grid mt-12 grid gap-10 rounded-[28px] p-7 text-white sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-12">
            <div>
              <p className="eyebrow text-mint-200">Scope context</p>
              <h3 className="mt-5 text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl">
                Keep the work connected from agreement to handover.
              </h3>
              <p className="mt-5 max-w-md text-[15px] leading-8 text-sage-200">
                A clear record of the starting output, first review and final handover makes dependencies easier to discuss and changes easier to trace.
              </p>
            </div>
            <dl className="divide-y divide-white/15 border-y border-white/15">
              <div className="grid gap-2 py-5 sm:grid-cols-[0.75fr_1.25fr] sm:gap-6">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-sage-300">Starting output</dt>
                <dd className="text-sm leading-7 text-sage-100">{service.deliverables[0]}</dd>
              </div>
              <div className="grid gap-2 py-5 sm:grid-cols-[0.75fr_1.25fr] sm:gap-6">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-sage-300">Opening review</dt>
                <dd className="text-sm leading-7 text-sage-100">{service.process[0].title}</dd>
              </div>
              <div className="grid gap-2 py-5 sm:grid-cols-[0.75fr_1.25fr] sm:gap-6">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-sage-300">Final handover</dt>
                <dd className="text-sm leading-7 text-sage-100">{finalDeliverable}</dd>
              </div>
            </dl>
          </div>

          {service.slug === "local-seo" && (
            <aside className="mt-8 rounded-[24px] border border-line bg-mint-section p-7 sm:p-9" aria-labelledby="local-search-workstreams">
              <h3 id="local-search-workstreams" className="text-xl font-semibold tracking-[-0.025em] text-ink">
                Profile and citation workstreams
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-body">
                These sit inside the Local SEO scope rather than on separate service routes:
              </p>
              <div className="mt-6">
                <CheckList items={service.includes.slice(2, 4)} />
              </div>
            </aside>
          )}

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((relatedService, index) => (
              <Reveal key={relatedService.slug} delay={index * 0.06}>
                <article className="h-full rounded-[22px] border border-line bg-white p-7">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-teal-700">{relatedService.number}</span>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.025em] text-ink">
                    <Link
                      href={`/services/${relatedService.slug}`}
                      className="underline-offset-4 transition hover:text-teal-700 hover:underline"
                    >
                      {relatedService.shortTitle}
                    </Link>
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-body">{relatedService.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-mint-section">
        <Container>
          <SectionHeading
            eyebrow="Three-step process"
            title="A process you"
            accent="can follow."
            description="Each step has a purpose and a review point. The scope records what was agreed, what changed and what still needs a decision."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {service.process.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <NumberedCard number={`0${index + 1}`} title={step.title} className="h-full border-white/80">
                  {step.description}
                </NumberedCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <SectionHeading
              eyebrow="Deliverables"
              title="Useful outputs"
              accent="with their limits."
              description="Handover should leave a maintainable record of the work, not just a final file. Any measurement or observation needs its source and context attached."
            />
            <div className="dark-grid rounded-[26px] p-7 text-white sm:p-9">
              <p className="eyebrow text-mint-200">Expected handover</p>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">What the work should leave behind.</h3>
              <div className="mt-7">
                <CheckList items={service.deliverables} dark />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-card">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Service FAQs"
            title="Questions worth asking"
            accent="before we start."
            description="Clear limits are part of a useful service. These answers explain the choices and responsibilities that should be settled in the scope."
          />
          <div className="mt-10">
            <FaqAccordion items={service.faqs} defaultOpen />
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow={`${service.shortTitle} enquiry`}
        title="Discuss the actual problem."
        description="Share the current situation, intended user and constraints. The next step is a review and written scope, not a pre-built package."
        primary={`Discuss ${service.shortTitle}`}
      />
    </>
  );
}
