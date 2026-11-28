import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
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
import { projects, type Project } from "@/content/projects";
import { getService, type Service } from "@/content/services";
import { createMetadata, faqSchema } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

const relatedServiceSlugs: Record<Project["category"], readonly string[]> = {
  Apps: ["app-development", "backend-apis"],
  AI: ["ai-apps", "backend-apis"],
  Web: ["web-development", "aeo-geo"],
  SEO: ["local-seo", "aeo-geo", "web-development"],
};

function caseStudyFaqs(project: Project) {
  return [
    {
      question: "What was Muhammad Taha's role?",
      answer: project.role,
    },
    {
      question: "What outcome is reported?",
      answer: `${project.outcome} The reported measurement period is ${project.reportedPeriod}. This is a project-specific statement, not a promise of the same result elsewhere.`,
    },
    {
      question: "Where does the evidence come from?",
      answer: `${project.source} Read the source alongside the stated limitations; a source can support an observation without proving that one change caused it.`,
    },
    {
      question: "Does this case study guarantee similar results?",
      answer: "No. Product context, audience, implementation and measurement conditions differ. The workstreams and limitations explain what can reasonably be learned from this example.",
    },
  ] as const;
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return createMetadata({
    title: `${project.title} — Case Study`,
    description: project.summary,
    path: `/work/${project.slug}`,
    type: "article",
  });
}

async function CaseStudyContent({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const faqs = caseStudyFaqs(project);
  const relatedServices = relatedServiceSlugs[project.category]
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service): service is Service => service !== undefined);
  const snapshot = [
    { label: "Discipline", value: project.category },
    { label: "Role", value: project.role },
    { label: "Reported period", value: project.reportedPeriod },
    { label: "Evidence source", value: project.source },
  ] as const;

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        description: project.summary,
        url: absoluteUrl(`/work/${project.slug}`),
        about: project.category,
        creditText: project.role,
        temporalCoverage: project.reportedPeriod,
        creator: { "@id": absoluteUrl("/about#person") },
      }} />

      <PageHero
        eyebrow={`${project.category} / Case study`}
        title={project.title}
        accent="The work, in context."
        description={project.summary}
        aside={<ProjectPlaceholder label={`${project.title} project screenshot`} />}
      >
        <ButtonLink href="/work" variant="outline">All work</ButtonLink>
        <ButtonLink href="/contact">Discuss a similar project</ButtonLink>
      </PageHero>

      <Section id="snapshot">
        <Container>
          <SectionHeading eyebrow="01 / Snapshot" title="What the project" accent="actually covered." description="The snapshot identifies the work and the evidence attached to it. Fields remain explicit so a visual preview is never mistaken for an analytics record." />
          <dl className="mt-11 grid overflow-hidden rounded-[24px] border border-line bg-white sm:grid-cols-2">
            {snapshot.map((item, index) => (
              <div key={item.label} className={`p-6 sm:p-8 ${index < 2 ? "border-b border-line" : ""} ${index % 2 === 0 ? "sm:border-r sm:border-line" : ""}`}>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-700">{item.label}</dt>
                <dd className="mt-3 break-words text-[15px] leading-7 text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section className="bg-white pt-0">
        <Container>
          <div className="dark-grid relative overflow-hidden rounded-[28px] px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-14">
            <div className="relative grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <p className="eyebrow text-mint-200"><span aria-hidden="true">✦</span> 02 / Outcome</p>
                <h2 className="mt-5 text-balance text-[2.15rem] font-bold leading-[1.08] tracking-[-0.045em] sm:text-[2.75rem]">The reported result.<br /><span className="font-serif font-normal italic text-mint-200">With its period.</span></h2>
              </div>
              <div className="lg:pt-2">
                <p className="text-lg leading-8 text-sage-100 sm:text-xl">{project.outcome}</p>
                <p className="mt-6 border-t border-white/15 pt-5 text-xs leading-6 text-sage-300">Reported period: {project.reportedPeriod}<br />Source: {project.source}</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-mint-section">
        <Container>
          <SectionHeading eyebrow="03 / Workstreams" title="How the work" accent="was approached." description="Workstreams describe the areas contributed to the project. They are not a list of guarantees or an attribution model for every observed change." />
          {project.workstreams.length > 0 ? (
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {project.workstreams.map((workstream, index) => (
                <Reveal key={workstream} delay={(index % 2) * 0.06}>
                  <NumberedCard number={`0${index + 1}`} title={workstream} className="h-full border-white/80">
                    Part of the agreed project scope. The exact responsibilities and acceptance checks should be confirmed in the written scope.
                  </NumberedCard>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-10 rounded-2xl border border-dashed border-teal-700/30 bg-white p-6 font-mono text-sm leading-7 text-teal-800">[FILL IN — real project workstreams]</p>
          )}
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionHeading eyebrow="04 / Limits" title="What the evidence" accent="cannot prove." description="A useful case study states its boundaries. Other changes, seasonality, platform decisions and incomplete data can all affect an observed result." />
            <div className="rounded-[24px] border border-line bg-card p-6 sm:p-8">
              {project.limits.length > 0 ? (
                <CheckList items={project.limits} />
              ) : (
                <p className="font-mono text-sm leading-7 text-teal-800">[FILL IN — evidence limitations and measurement caveats]</p>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-card pt-0">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="05 / FAQ" title="Questions this case" accent="should answer." description="The role, reported outcome and evidence source are repeated here in a form readers can scan before deciding to enquire." />
          <div className="mt-10"><FaqAccordion items={faqs} /></div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading eyebrow="06 / Related services" title="Need similar work?" accent="Start with the problem." description="These services are relevant to the project discipline. They are a route to discuss scope, not a claim that every service was included in this case study." />
          <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 0.05}>
                <ServiceCard service={service} compact />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Discuss your project"
        title="Bring the problem, not a promise."
        description="Share the intended user, the current system and the result you need to understand. Scope, responsibilities and evidence can then be agreed in writing."
        primary="Talk through the scope"
      />
    </>
  );
}

export default function CaseStudyPage(props: CaseStudyPageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <CaseStudyContent {...props} />
    </Suspense>
  );
}
