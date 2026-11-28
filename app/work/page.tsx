import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { FilterPills, type FilterPillOption } from "@/components/filter-pills";
import { NumberedCard } from "@/components/numbered-card";
import { ProjectPlaceholder } from "@/components/placeholder-art";
import { ButtonLink } from "@/components/ui/button-link";
import { Container, Section } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ownedWebsites, projects, type Project } from "@/content/projects";
import { createMetadata, faqSchema } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Work & Project Evidence",
  description: "Explore Muhammad Taha's app, AI, web and SEO work, with clear roles, sources, measurement periods and limitations.",
  path: "/work",
});

const categories = ["All", "Apps", "AI", "Web", "SEO"] as const;
type ProjectFilter = (typeof categories)[number];

const evidenceChecks = [
  {
    title: "Publisher & role",
    description: "Name who published or commissioned the work and state Taha's exact contribution. Owning a website, building a feature and running a campaign are different roles.",
  },
  {
    title: "Metric & period",
    description: "Define what was measured, the unit and the start and end dates. A single total without a period cannot show when or why it changed.",
  },
  {
    title: "Baseline & source",
    description: "Show the starting point or comparison and identify the source, such as an analytics export, search console or store record. Explain what that source cannot isolate.",
  },
  {
    title: "Preview vs analytics",
    description: "A screenshot can show the delivered interface. It cannot prove downloads, enquiries, rankings or revenue. Keep visual previews separate from measured outcomes.",
  },
] as const;

const workFaqs = [
  {
    question: "Why is the project library empty?",
    answer: "No projects have yet been supplied with the title, role, reported period, source and evidence needed for publication. The empty state is intentional; sample projects and invented numbers are not used.",
  },
  {
    question: "What will a published case study include?",
    answer: "A project snapshot, the reported outcome, Taha's role, the measurement period and source, the main workstreams, and the limits of the evidence. Confidential details can be omitted with approval.",
  },
  {
    question: "Are the three named websites verified case studies?",
    answer: "No. They are the three domains supplied in the project brief. Their detailed role and results are still to be supplied, so the links are presented separately from the approved project library.",
  },
  {
    question: "Can a screenshot prove a result?",
    answer: "No. A screenshot can demonstrate a visible feature or design. Claims about traffic, searches, downloads or conversions need a defined metric, period, baseline and appropriate analytics source.",
  },
  {
    question: "Can I discuss a project that is not published here?",
    answer: "Yes. Share a public link if one exists, the problem, your intended users and what you need help with. Do not send passwords, private customer lists or confidential analytics in the first enquiry.",
  },
] as const;

function isProjectFilter(value: string | string[] | undefined): value is ProjectFilter {
  const candidate = Array.isArray(value) ? value[0] : value;
  return typeof candidate === "string" && categories.some((c) => c === candidate);
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="h-full overflow-hidden rounded-[24px] border border-line bg-white">
      <Link href={`/work/${project.slug}`} className="block p-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600">
        <ProjectPlaceholder label={`${project.title} screenshot`} />
      </Link>
      <div className="px-6 pb-7 pt-4 sm:px-7">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-700">{project.category} · {project.reportedPeriod}</p>
        <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink">
          <Link href={`/work/${project.slug}`} className="transition hover:text-teal-700">{project.title}</Link>
        </h3>
        <p className="mt-4 text-[15px] leading-7 text-body">{project.summary}</p>
        <dl className="mt-6 space-y-4 border-t border-line pt-5 text-sm">
          <div><dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-body">Role</dt><dd className="mt-1 leading-6 text-ink">{project.role}</dd></div>
          <div><dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-body">Reported outcome</dt><dd className="mt-1 leading-6 text-ink">{project.outcome}</dd></div>
          <div><dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-body">Source</dt><dd className="mt-1 break-words leading-6 text-ink">{project.source}</dd></div>
        </dl>
        <ButtonLink href={`/work/${project.slug}`} variant="text" className="mt-6">Read the case study</ButtonLink>
      </div>
    </article>
  );
}

type WorkPageProps = { searchParams: Promise<{ category?: string | string[] }> };

async function WorkContent({ searchParams }: WorkPageProps) {
  const { category } = await searchParams;
  const activeFilter = isProjectFilter(category) ? category : "All";
  const visibleProjects = activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter);
  const filterOptions: readonly FilterPillOption[] = categories.map((item) => ({
    value: item,
    label: item,
    count: item === "All" ? projects.length : projects.filter((p) => p.category === item).length,
  }));

  return (
    <Section id="project-library">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Project library" title="Approved projects." accent="Nothing fabricated." description="Filter by discipline when approved projects are added. The current count reflects the supplied project data, not an estimate." />
          <p className="max-w-xs rounded-2xl border border-line bg-card px-5 py-4 text-sm leading-6 text-body"><strong className="font-semibold text-ink">{projects.length} approved {projects.length === 1 ? "project" : "projects"}</strong><br />Awaiting complete project evidence.</p>
        </div>

        <div className="mt-10 border-y border-line py-6">
          <FilterPills options={filterOptions} value={activeFilter} queryParam="category" basePath="/work" label="Filter approved projects by category" />
        </div>
        <p className="mt-5 text-sm text-body" role="status" aria-live="polite" aria-atomic="true">
          Showing {visibleProjects.length} {activeFilter === "All" ? "approved" : activeFilter.toLowerCase()} {visibleProjects.length === 1 ? "project" : "projects"}.
        </p>

        {visibleProjects.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {visibleProjects.map((project, index) => (
              <Reveal key={project.slug} delay={(index % 2) * 0.06}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-8 grid items-center gap-9 rounded-[28px] border border-dashed border-teal-700/30 bg-mint-50 p-6 sm:p-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <ProjectPlaceholder label="approved featured project screenshot" />
            <div>
              <p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> Honest empty state</p>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-3xl">No approved {activeFilter === "All" ? "projects" : `${activeFilter.toLowerCase()} projects`} to show yet.</h3>
              <p className="mt-5 text-[15px] leading-7 text-body">This space stays empty until a real project has a clear title, role, reported period, source and outcome. No sample client, mock metric or invented screenshot will stand in for that evidence.</p>
              <p className="mt-5 rounded-2xl border border-line bg-white p-4 font-mono text-xs leading-6 text-teal-800">[FILL IN — approved project, role, period, source and outcome]</p>
              <ButtonLink href="/contact" variant="text" className="mt-6">Ask about relevant experience</ButtonLink>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}

export default function WorkPage(props: WorkPageProps) {
  return (
    <>
      <JsonLd data={faqSchema(workFaqs)} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Work & Project Evidence",
        description: "Approved project case studies with roles, reported periods, sources and limitations.",
        url: absoluteUrl("/work"),
        about: { "@id": absoluteUrl("/about#person") },
      }} />

      <PageHero
        eyebrow="Work"
        title="Real work."
        accent="Evidence attached."
        description="A project library for apps, AI, web and SEO work. Each published case study should explain what changed, who did the work, when it was measured and what the evidence cannot prove."
        aside={
          <div className="rounded-[24px] border border-white/15 bg-white/5 p-6 backdrop-blur-sm sm:p-7">
            <p className="eyebrow text-mint-200"><span aria-hidden="true">✦</span> Publication standard</p>
            <p className="mt-5 font-serif text-3xl italic leading-tight text-mint-100">Context before claims.</p>
            <p className="mt-4 text-sm leading-7 text-sage-200">Only approved, attributable projects belong in this library. Unknown figures stay marked as [FILL IN].</p>
          </div>
        }
      >
        <ButtonLink href="/contact">Discuss your project</ButtonLink>
        <ButtonLink href="/apps" variant="outline">View the app showcase</ButtonLink>
      </PageHero>

      <Suspense fallback={<div className="py-20 text-center text-sm text-body">Loading projects…</div>}>
        <WorkContent {...props} />
      </Suspense>

      <Section className="bg-mint-section">
        <Container>
          <SectionHeading eyebrow="Evidence checks" title="What makes a claim" accent="worth publishing?" description="These four checks keep delivery evidence separate from marketing. A case study can be useful without pretending that one change caused every later result." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {evidenceChecks.map((check, index) => (
              <Reveal key={check.title} delay={index * 0.05}>
                <NumberedCard number={`0${index + 1}`} title={check.title} className="h-full border-white/80">{check.description}</NumberedCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading eyebrow="Websites named in the project brief" title="Three supplied domains." accent="Shown with a caveat." description="These links come from the project brief. They are not presented as verified case studies, and no ownership, role, traffic or business result is inferred from a live URL." />
          <div className="mt-11 grid gap-5 lg:grid-cols-3">
            {ownedWebsites.map((website, index) => (
              <Reveal key={website.url} delay={index * 0.06}>
                <article className="flex h-full flex-col rounded-[24px] border border-line bg-card p-7">
                  <span className="font-mono text-xs text-teal-700">0{index + 1}</span>
                  <h3 className="mt-6 break-words text-xl font-semibold tracking-[-0.025em] text-ink">
                    <a href={website.url} target="_blank" rel="noopener noreferrer" className="transition hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600">
                      {website.name}<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </h3>
                  <p className="mt-4 text-[15px] leading-7 text-body">{website.note}</p>
                  <p className="mt-6 border-t border-line pt-5 text-xs leading-6 text-body">Caveat: detailed role, measurement period, source and results are still required before this can become a case study.</p>
                  <a href={website.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center gap-2 pt-6 text-sm font-semibold text-teal-700 transition hover:text-teal-900">
                    Visit website <span aria-hidden="true">↗</span><span className="sr-only">— {website.name}, opens in a new tab</span>
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-card pt-0">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="FAQs" title="Useful answers" accent="before the claims." description="How this library handles missing evidence, screenshots and unpublished work." />
          <div className="mt-10"><FaqAccordion items={workFaqs} /></div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Discuss the work"
        title="Have a project with a real story?"
        description="Share the problem, your role in the project and any evidence you can legitimately use. The first step is a clear scope, not a made-up success number."
        primary="Start a conversation"
      />
    </>
  );
}
