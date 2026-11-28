import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { NumberedCard } from "@/components/numbered-card";
import { Container, Section } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { journalDrafts } from "@/content/projects";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Journal — Drafts and Publishing Criteria",
  description: "Read the honest status of two incomplete journal drafts about React Native releases and AI model selection, plus the evidence and review required before publication.",
  path: "/blog",
});

const publishingCriteria = [
  {
    number: "01",
    title: "Complete, useful text",
    description: "The article must answer a real question in full. Placeholder excerpts, unfinished sections and invented examples are not published.",
  },
  {
    number: "02",
    title: "Evidence and sources",
    description: "Technical claims need appropriate sources. Project examples require permission, an accurate role, a period and a clear statement of limitations.",
  },
  {
    number: "03",
    title: "Tested guidance",
    description: "Commands, workflows and recommendations should be checked in the conditions described. AI and platform behaviour must not be presented as guaranteed.",
  },
  {
    number: "04",
    title: "Editorial and accessibility review",
    description: "The final draft needs a clear heading structure, readable language, useful image alt text and a review for unsupported claims or sensitive data.",
  },
] as const;

export default function BlogPage() {
  const journalSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Muhammad Taha — Journal",
    description: metadata.description,
    url: absoluteUrl("/blog"),
    inLanguage: "en",
    about: ["React Native", "AI app development", "Software engineering"],
  };

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes from the build."
        accent="Published only when ready."
        description="This journal currently contains working drafts, not finished articles. Their placeholders stay visible so an incomplete idea is never mistaken for tested guidance."
      />

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Current status"
            title="Drafts in progress."
            accent="Nothing hidden."
            description={`${journalDrafts.length} article drafts are reserved below. No article body or individual article route is published yet.`}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {journalDrafts.map((draft) => (
              <article key={draft.slug} className="flex h-full flex-col rounded-[24px] border border-line bg-card p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-700">{draft.category}</p>
                  <p className="rounded-full border border-teal-700/30 bg-mint-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-teal-900">Incomplete draft — not published</p>
                </div>
                <h3 className="mt-8 text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink">{draft.title}</h3>
                <p className="mt-4 text-sm leading-7 text-body">{draft.excerpt}</p>
                <div className="mt-auto border-t border-line pt-6">
                  <p className="text-sm font-semibold text-teal-800">No article page or body is available.</p>
                  <p className="mt-2 text-xs leading-6 text-body">This card is a status note, not a link to a finished post.</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-mint-section">
        <Container>
          <SectionHeading
            eyebrow="Publishing criteria"
            title="A draft becomes an article"
            accent="after it earns trust."
            description="A title alone is not a publication. Each post needs complete writing, verifiable support, tested examples and an editorial check before it can be presented as guidance."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {publishingCriteria.map((criterion) => <NumberedCard key={criterion.number} number={criterion.number} title={criterion.title} className="h-full border-white/80">{criterion.description}</NumberedCard>)}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-7 text-body">Drafts will remain visibly incomplete until these checks are finished. There is no invented publication date, article summary, case-study result or reading time.</p>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Journal questions"
        title="A question worth answering?"
        description="If a topic is relevant to your product, describe the decision you are trying to make. An enquiry is not a request for guaranteed advice or a published answer."
        primary="Ask about a topic"
      />

      <JsonLd data={journalSchema} />
    </>
  );
}
