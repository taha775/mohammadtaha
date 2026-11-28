import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { ButtonLink } from "@/components/ui/button-link";
import { Container, Section } from "@/components/ui/container";
import { Icon, type IconName } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { tools } from "@/content/tools";
import { createMetadata, faqSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Free Developer & Local SEO Tools",
  description: "Ten free browser-only tools for app ideas, JSON, app-store keywords, schema, Google profiles, UTM links and image metadata.",
  path: "/tools",
});

const toolIcons: Record<string, IconName> = {
  "Developer tools": "code",
  "Structured information": "answer",
  "Google Business Profile": "map",
  "Image privacy": "image",
};

const toolFaqs = [
  { question: "Do I need an account, API key or subscription?", answer: "No. Every tool runs in the browser without sign-up, a paid API or a tool backend." },
  { question: "Are my inputs or images uploaded?", answer: "No. Tool logic and image processing happen in your browser. Opening an external destination or choosing the map preview contacts that third party." },
  { question: "Will using a tool improve my rankings?", answer: "No tool can guarantee rankings, reviews, AI recommendations or rich results. Outputs still need verification and a real business context." },
  { question: "Can I use the tools for a Pakistani business?", answer: "Yes. The schema generator uses PK as its country code, and the Google tools work from official links or IDs you supply." },
  { question: "What should I check before publishing an output?", answer: "Verify the source information, test the generated link or code, protect private data and use an independent checker where the output affects a live website or sensitive image." },
] as const;

export default function ToolsPage() {
  const categories = [...new Set(tools.map((tool) => tool.category))];
  return (
    <>
      <PageHero eyebrow="Free tools" title="Small tools." accent="Useful work." description="Ten practical tools for developers and businesses. No sign-up, no paid API and no automatic upload — the work happens in your browser.">
        <ButtonLink href="#developer-tools">Browse developer tools</ButtonLink>
        <ButtonLink href="/contact" variant="outline">Ask for help</ButtonLink>
      </PageHero>
      <div className="border-b border-line bg-mint-section"><Container className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between"><p className="flex items-center gap-3 text-sm font-semibold text-teal-900"><span className="flex size-9 items-center justify-center rounded-full bg-white text-teal-700"><Icon name="shield" className="size-4" /></span>Free · No sign-up · Processed locally</p><p className="text-xs leading-6 text-body">No account. No API key. Original image files are preserved.</p></Container></div>

      <Section className="bg-white">
        <Container>
          <SectionHeading eyebrow="Tool library" title="Pick the task." accent="Skip the detour." description="Each tool has one job, a short explanation of its limits and a verification checklist before you use the result." />
          <div className="mt-14 space-y-14">
            {categories.map((category, categoryIndex) => (
              <div key={category} id={categoryIndex === 0 ? "developer-tools" : undefined} className="scroll-mt-8">
                <div className="flex items-center gap-4"><span className="flex size-11 items-center justify-center rounded-full bg-mint-100 text-teal-700"><Icon name={toolIcons[category]} className="size-5" /></span><h2 className="text-xl font-semibold tracking-[-0.025em] text-ink">{category}</h2><span className="h-px flex-1 bg-line" /></div>
                <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {tools.filter((tool) => tool.category === category).map((tool, index) => <Reveal key={tool.slug} delay={index * 0.05}><Link href={`/tools/${tool.slug}`} className="group flex h-full flex-col rounded-[24px] border border-line bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-teal-600 hover:bg-mint-50"><div className="flex items-center justify-between"><span className="font-mono text-xs text-teal-700">{String(tools.indexOf(tool) + 1).padStart(2, "0")}</span><Icon name="arrow" className="size-5 text-teal-700 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div><h3 className="mt-7 text-xl font-semibold leading-tight tracking-[-0.025em] text-ink">{tool.title}</h3><p className="mt-4 text-sm leading-7 text-body">{tool.description}</p><span className="mt-auto pt-7 text-sm font-semibold text-teal-700">Open free tool</span></Link></Reveal>)}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-mint-section"><Container><div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20"><SectionHeading eyebrow="Shared promise" title="Local by default." accent="Verify by habit." description="These tools do not replace platform documentation, an independent metadata inspector, market research or professional review. They make a specific next step easier." /><div className="grid gap-4 sm:grid-cols-2">{["No sign-up or paid API", "No tool input uploads", "Original files stay unchanged", "Limits shown beside every result"].map((item, index) => <div key={item} className="rounded-[20px] border border-white bg-white/70 p-6"><span className="font-mono text-xs text-teal-700">0{index + 1}</span><p className="mt-4 font-semibold text-ink">{item}</p></div>)}</div></div></Container></Section>

      <Section className="bg-white"><Container className="max-w-4xl"><SectionHeading eyebrow="Tool FAQs" title="Before you" accent="press generate." /><div className="mt-10"><FaqAccordion items={toolFaqs} /></div></Container></Section>
      <JsonLd data={faqSchema(toolFaqs)} />
      <CtaBand title="Need help applying what you found?" description="A tool result is only one input. Share the actual product or business problem and the decision you need to make." primary="Discuss your project" />
    </>
  );
}
