import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { NumberedCard } from "@/components/numbered-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container, Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { toolChecklist, type ToolDefinition } from "@/content/tools";
import { createMetadata, faqSchema, toolSchema } from "@/lib/seo";

export function createToolMetadata(tool: ToolDefinition): Metadata {
  return createMetadata({ title: tool.title, description: tool.metaDescription, path: `/tools/${tool.slug}` });
}

export function ToolLayout({ tool, children }: { tool: ToolDefinition; children: ReactNode }) {
  const path = `/tools/${tool.slug}`;
  return (
    <>
      <PageHero eyebrow={`Free tool / ${tool.category}`} title={tool.title} accent="No sign-up. No upload." description={tool.description}>
        <ButtonLink href="#tool">Open the tool</ButtonLink>
        <ButtonLink href="/tools" variant="outline">All free tools</ButtonLink>
      </PageHero>
      <div className="border-b border-line bg-mint-section">
        <Container className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3 text-sm font-semibold text-teal-900"><span className="flex size-9 items-center justify-center rounded-full bg-white text-teal-700"><Icon name="shield" className="size-4" /></span>Free · No sign-up · Processed in your browser</p>
          <p className="text-xs leading-6 text-body">No paid API. No automatic upload. No account required.</p>
        </Container>
      </div>

      <Section id="tool" className="scroll-mt-6 bg-white">
        <Container>
          <div className="mx-auto max-w-4xl">
            <p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> Use the tool</p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-ink">Start with accurate inputs.</h2>
            <div className="mt-9">{children}</div>
          </div>
        </Container>
      </Section>

      <Section className="bg-mint-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionHeading eyebrow="What it does" title="A practical result." accent="With clear limits." description={tool.description} />
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["01", "Enter", "Add only the public or project information the tool asks for."],
                ["02", "Generate", "The logic runs locally in this browser tab."],
                ["03", "Verify", "Check the output before copying, downloading or publishing it."],
              ].map(([number, title, description]) => <NumberedCard key={number} number={number} title={title} className="h-full border-white/80">{description}</NumberedCard>)}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div><p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> Limits &amp; context</p><h2 className="mt-5 text-3xl font-bold tracking-[-0.04em] text-ink">What this tool does not prove.</h2><ul className="mt-7 space-y-4">{tool.limits.map((limit) => <li key={limit} className="flex gap-3 text-[15px] leading-7 text-body"><span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-card font-mono text-[10px] text-teal-700">!</span>{limit}</li>)}</ul></div>
            <div className="rounded-[26px] border border-line bg-card p-7 sm:p-9"><p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> Before you publish</p><h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-ink">Four checks worth making.</h2><ul className="mt-7 space-y-4">{toolChecklist.map((item) => <li key={item} className="flex gap-3 text-sm leading-7 text-body"><span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-teal-700"><Icon name="check" className="size-3.5" /></span>{item}</li>)}</ul></div>
          </div>
        </Container>
      </Section>

      <Section className="bg-white pt-0">
        <Container className="max-w-4xl"><SectionHeading eyebrow="Tool FAQs" title="Questions before" accent="you use the result." /><div className="mt-10"><FaqAccordion items={tool.faqs} /></div></Container>
      </Section>

      <JsonLd data={toolSchema(tool.title, tool.description, path)} />
      <JsonLd data={faqSchema(tool.faqs)} />
      <CtaBand title="Need help applying the result?" description="Share the context and the decision you are trying to make. A useful next step starts with the real problem, not the tool output alone." primary="Discuss your project" />
    </>
  );
}
