import type { Metadata } from "next";
import Link from "next/link";
import { CityPills } from "@/components/city-pills";
import { FaqAccordion } from "@/components/faq-accordion";
import { NumberedCard } from "@/components/numbered-card";
import { MapPlaceholder, PortraitPlaceholder, ProjectPlaceholder } from "@/components/placeholder-art";
import { ServiceCard } from "@/components/service-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container, Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { journalDrafts } from "@/content/projects";
import { services } from "@/content/services";
import { connectedBuild, deliveryProcess, homeCapabilities, homeFaqs, homeProblems, measurementCards, principles, scopeOptions } from "@/content/home";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "React Native & AI Developer in Pakistan",
  description: "Muhammad Taha builds React Native apps, dependable backends, AI-powered products and Next.js websites. Remote collaboration from Pakistan.",
  path: "/",
});

function CapabilityVisual({ type }: { type: "app" | "backend" | "ai" }) {
  if (type === "app") {
    return (
      <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-[26px] bg-teal-950 p-7 text-white sm:min-h-[420px]">
        <div className="absolute inset-0 opacity-30 dark-grid" />
        <div className="relative flex items-end justify-center gap-4">
          <div className="w-[132px] translate-y-8 rotate-[-7deg] rounded-[24px] border border-white/20 bg-white p-2 text-ink shadow-2xl sm:w-[150px]"><div className="h-[245px] rounded-[18px] bg-mint-section p-4"><div className="mx-auto mb-5 h-1.5 w-10 rounded-full bg-teal-800/20" /><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-teal-700">Core flow</p><div className="mt-3 h-16 rounded-xl bg-white" /><div className="mt-3 h-8 rounded-lg bg-white/70" /><div className="mt-3 h-8 rounded-lg bg-white/70" /><div className="mt-5 h-8 rounded-full bg-teal-700" /></div></div>
          <div className="w-[140px] rotate-[5deg] rounded-[24px] border border-white/20 bg-white p-2 text-ink shadow-2xl sm:w-[160px]"><div className="h-[270px] rounded-[18px] bg-white p-4"><div className="mx-auto mb-5 h-1.5 w-10 rounded-full bg-line" /><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-teal-700">First release</p><div className="mt-4 flex items-center gap-3"><span className="size-9 rounded-full bg-mint-100" /><div className="h-2 w-16 rounded-full bg-line" /></div><div className="mt-4 h-24 rounded-xl bg-card" /><div className="mt-3 h-8 rounded-lg bg-mint-section" /><div className="mt-3 h-8 rounded-full bg-teal-700" /></div></div>
        </div>
        <p className="absolute bottom-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-sage-300">Illustrative screen structure · not a client app</p>
      </div>
    );
  }

  if (type === "backend") {
    return (
      <div className="relative flex min-h-[360px] flex-col justify-center overflow-hidden rounded-[26px] bg-teal-950 p-6 text-white sm:min-h-[420px] sm:p-9">
        <div className="absolute inset-0 opacity-25 dark-grid" />
        <div className="relative rounded-[20px] border border-white/15 bg-teal-900/90 p-5 shadow-2xl sm:p-7">
          <div className="mb-6 flex items-center justify-between"><span className="font-mono text-xs text-mint-200">api / v1</span><span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-sage-300"><span className="size-2 rounded-full bg-[#34D399]" />Illustrative shape</span></div>
          <div className="space-y-3 font-mono text-xs leading-6 text-sage-100 sm:text-sm">
            <p><span className="text-mint-200">POST</span> /auth/session</p>
            <p><span className="text-mint-200">GET</span>&nbsp; /projects/:id</p>
            <p><span className="text-mint-200">POST</span> /uploads</p>
            <div className="my-5 h-px bg-white/15" />
            <p className="text-sage-300">validate → authorise → persist</p>
            <p className="text-sage-300">respond → log → monitor</p>
          </div>
        </div>
        <p className="relative mt-5 text-xs leading-6 text-sage-300">The real API contract follows the product, access rules and acceptance checks.</p>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[360px] flex-col justify-center overflow-hidden rounded-[26px] bg-teal-950 p-6 text-white sm:min-h-[420px] sm:p-9">
      <div className="absolute inset-0 opacity-25 dark-grid" />
      <div className="relative space-y-3">
        {["User task", "Model + provider", "Validate output", "Fallback + review"].map((label, index) => (
          <div key={label} className="flex items-center gap-4"><span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 font-mono text-[10px] text-mint-200">0{index + 1}</span><div className="flex-1 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-sm font-semibold">{label}</div>{index < 3 && <span className="absolute ml-[52px] mt-[58px] h-3 w-px bg-mint-200/50" />}</div>
        ))}
      </div>
      <p className="relative mt-6 text-xs leading-6 text-sage-300">A model decision should explain the source, trade-offs, cost controls and failure path.</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="dark-grid relative overflow-hidden pb-24 pt-32 text-white sm:pb-28 sm:pt-40">
        <div className="pointer-events-none absolute -left-24 top-10 size-80 rounded-full bg-teal-600/15 blur-3xl" />
        <Container className="relative">
          <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div>
              <p className="eyebrow text-mint-200"><span aria-hidden="true">✦</span> App development · Backend · AI apps · SEO</p>
              <h1 className="mt-6 max-w-4xl text-balance text-[2.8rem] font-bold leading-[1.01] tracking-[-0.055em] sm:text-[3.8rem] lg:text-[4.25rem]">Software Engineer &amp;<br /><span className="font-serif font-normal italic text-mint-200">App Developer</span> in Pakistan</h1>
              <p className="mt-7 max-w-2xl text-[17px] leading-8 text-sage-200 sm:text-lg">{site.positioning}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/contact">Book a consultation</ButtonLink>
                <ButtonLink href="/work" variant="outline">Explore the work</ButtonLink>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-sage-300"><span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-[#34D399]" />Remote worldwide</span><span>4 years building apps, backends and AI features</span></div>
            </div>
            <div className="relative mx-auto w-full max-w-[480px] lg:mx-0">
              <PortraitPlaceholder />
              <div className="glass-card absolute -bottom-8 -left-3 max-w-[270px] rounded-[22px] border border-white/25 bg-teal-950/85 p-5 text-white shadow-2xl backdrop-blur-xl sm:-left-8 sm:p-6">
                <div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-full bg-mint-100 text-teal-900"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></svg></span><p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-mint-100">Product direction</p></div>
                <p className="mt-4 font-serif text-[1.7rem] italic leading-tight">Your idea.<br />A clearer product direction.</p>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-sage-300">Strategy · Build · Launch</p>
              </div>
              <p className="absolute -right-2 top-10 hidden rotate-90 font-serif text-2xl italic text-mint-200 sm:block">Muhammad Taha</p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="Experience and project placeholders" className="border-b border-line bg-white py-10 sm:py-12">
        <Container>
          <div className="grid gap-8 md:grid-cols-[1.1fr_2fr] md:items-center">
            <div><p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> Work you can look into</p><p className="mt-3 text-sm leading-6 text-body">Known facts are shown. Unconfirmed figures stay visible as placeholders.</p></div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {[{ value: "4 years", label: "Hands-on experience" }, { value: "[FILL IN]", label: "Approved projects" }, { value: "[FILL IN]", label: "Published app releases" }].map((stat) => <div key={stat.label} className="border-l-2 border-mint-200 pl-5"><p className="text-2xl font-bold tracking-[-0.04em] text-teal-800 sm:text-3xl">{stat.value}</p><p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-body">{stat.label}</p></div>)}
            </div>
          </div>
        </Container>
      </section>

      <Section className="bg-mint-section">
        <Container>
          <SectionHeading eyebrow="The problem" title="Where good product ideas" accent="get stuck." description="Most projects do not need more features first. They need a clearer user, a dependable system and an honest way to tell whether the work helped." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {homeProblems.map((problem, index) => <Reveal key={problem.title} delay={index * 0.06}><NumberedCard number={`0${index + 1}`} title={problem.title} className="h-full border-white/80">{problem.description}</NumberedCard></Reveal>)}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Services" title="Choose the work" accent="by the problem." description="A focused service can be enough. Scope follows the issue, the evidence and the responsibilities you can support — not a pre-built package." />
            <ButtonLink href="/services" variant="text">Compare all services</ButtonLink>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => <Reveal key={service.slug} delay={(index % 3) * 0.06}><ServiceCard service={service} compact /></Reveal>)}
          </div>
        </Container>
      </Section>

      <Section className="bg-card">
        <Container>
          <SectionHeading eyebrow="Connected build" title="One product." accent="One connected build." description="The screen, backend, AI behaviour and store listing are different parts of the same customer experience. They should be planned together." align="center" />
          <div className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-10 hidden h-px bg-teal-700/20 lg:block" />
            {connectedBuild.map((step, index) => <Reveal key={step.number} delay={index * 0.07} className="relative"><article className="h-full rounded-[22px] border border-line bg-white p-7"><span className="relative z-10 flex size-12 items-center justify-center rounded-full bg-mint-100 font-mono text-xs font-semibold text-teal-800 ring-8 ring-card">{step.number}</span><h3 className="mt-7 text-xl font-semibold tracking-[-0.025em] text-ink">{step.title}</h3><p className="mt-3 text-sm leading-7 text-body">{step.description}</p></article></Reveal>)}
          </div>
        </Container>
      </Section>

      {homeCapabilities.map((capability, index) => (
        <Section key={capability.number} className={index % 2 ? "bg-mint-section" : "bg-white"}>
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <Reveal className={index % 2 ? "lg:order-2" : ""}><CapabilityVisual type={capability.visual} /></Reveal>
              <Reveal className={index % 2 ? "lg:order-1" : ""}>
                <p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> {capability.number} / {capability.eyebrow}</p>
                <h2 className="mt-5 text-balance text-[2.15rem] font-bold leading-[1.1] tracking-[-0.045em] text-ink sm:text-[2.75rem]">{capability.title}</h2>
                <p className="mt-6 text-[16px] leading-8 text-body">{capability.description}</p>
                <ul className="mt-7 space-y-3">{capability.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-7 text-body"><span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-teal-700 shadow-sm"><Icon name="check" className="size-3" /></span>{point}</li>)}</ul>
                <div className="mt-8"><ButtonLink href={capability.href} variant="text">Explore {capability.eyebrow.toLowerCase()}</ButtonLink></div>
              </Reveal>
            </div>
          </Container>
        </Section>
      ))}

      <Section className="bg-white">
        <Container>
          <SectionHeading eyebrow="Working principles" title="How the work should" accent="feel." description="Clear communication, explicit ownership and evidence with context are part of the deliverable — not extras added at the end." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle, index) => <Reveal key={principle.title} delay={index * 0.05}><article className="h-full rounded-[22px] bg-card p-7"><span className="flex size-11 items-center justify-center rounded-full bg-mint-100 text-teal-700"><Icon name="check" className="size-5" /></span><h3 className="mt-7 text-lg font-semibold text-ink">{principle.title}</h3><p className="mt-3 text-sm leading-7 text-body">{principle.description}</p></article></Reveal>)}
          </div>
        </Container>
      </Section>

      <Section className="bg-mint-section">
        <Container>
          <SectionHeading eyebrow="Scope" title="Start with the size" accent="that fits." description="A small review or one core workflow can be the right first step. A larger release should follow a defined need, not a bundled promise." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {scopeOptions.map((option, index) => <Reveal key={option.number} delay={index * 0.05}><NumberedCard number={option.number} title={option.title} className="h-full border-white/80">{option.description}</NumberedCard></Reveal>)}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="overflow-hidden rounded-[30px] bg-teal-950 px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-16">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div><p className="eyebrow text-mint-200"><span aria-hidden="true">✦</span> Delivery process</p><h2 className="mt-5 text-[2.2rem] font-bold leading-[1.08] tracking-[-0.045em] sm:text-5xl">A process you can<br /><span className="font-serif font-normal italic text-mint-200">follow.</span></h2><p className="mt-6 max-w-md text-[15px] leading-8 text-sage-200">Every stage should leave a clearer record: what was reviewed, what was agreed, what changed and what to do next.</p></div>
              <div className="grid gap-4 sm:grid-cols-2">
                {deliveryProcess.map((step) => <div key={step.number} className="rounded-[20px] border border-white/15 bg-white/5 p-6"><span className="font-mono text-xs text-mint-200">{step.number}</span><h3 className="mt-4 text-lg font-semibold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-sage-200">{step.description}</p></div>)}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-card">
        <Container>
          <SectionHeading eyebrow="Measurement" title="Know what changed." accent="And what did not." description="Delivery, exposure, user actions and business outcomes are different measures. They should not be collapsed into one impressive-looking number." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {measurementCards.map((card, index) => <Reveal key={card.title} delay={index * 0.05}><article className="h-full rounded-[22px] border border-line bg-white p-7"><span className="font-mono text-xs text-teal-700">0{index + 1}</span><h3 className="mt-6 text-xl font-semibold tracking-[-0.025em] text-ink">{card.title}</h3><p className="mt-3 text-sm leading-7 text-body">{card.description}</p></article></Reveal>)}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <Reveal><ProjectPlaceholder label="approved featured project screenshot" /></Reveal>
            <Reveal>
              <p className="eyebrow text-teal-700"><span aria-hidden="true">✦</span> Featured project</p>
              <h2 className="mt-5 text-balance text-[2.15rem] font-bold leading-[1.1] tracking-[-0.045em] text-ink sm:text-[2.75rem]">Real work.<br /><span className="font-serif font-normal italic text-teal-600">With the context attached.</span></h2>
              <p className="mt-6 text-[16px] leading-8 text-body">This space is reserved for an approved project. Before publishing, it needs a real name, Taha&apos;s exact role, a reported period, a source and a clear statement of what the evidence cannot prove.</p>
              <dl className="mt-8 grid gap-5 border-y border-line py-6 sm:grid-cols-2"><div><dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-body">Work</dt><dd className="mt-2 text-sm font-semibold text-ink">[FILL IN — project and role]</dd></div><div><dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-body">Reported period</dt><dd className="mt-2 text-sm font-semibold text-ink">[FILL IN]</dd></div><div><dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-body">Source</dt><dd className="mt-2 text-sm font-semibold text-ink">[FILL IN]</dd></div><div><dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-body">Outcome</dt><dd className="mt-2 text-sm font-semibold text-ink">[FILL IN — measured, not estimated]</dd></div></dl>
              <div className="mt-7"><ButtonLink href="/work" variant="text">See the project library</ButtonLink></div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-mint-section">
        <Container>
          <SectionHeading eyebrow="Locations" title="Based in Pakistan." accent="Working without borders." description="City pages explain different customer journeys and product needs. They do not claim local offices or guaranteed local rankings." />
          <div className="mt-10"><CityPills /></div>
          <p className="mt-7 text-sm leading-7 text-body">Remote collaboration · No walk-in office in any listed city · <Link href="/locations" className="font-semibold text-teal-700 hover:text-teal-900">View all location briefs ↗</Link></p>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><SectionHeading eyebrow="Journal" title="Notes from" accent="the build." description="Two article drafts are reserved. They will be published only after the text, examples and sources are complete." /><ButtonLink href="/blog" variant="text">Visit the journal</ButtonLink></div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {journalDrafts.map((post, index) => <Reveal key={post.slug} delay={index * 0.08}><Link href="/blog" className="group flex h-full flex-col rounded-[24px] border border-line bg-card p-7 transition hover:border-teal-600 hover:bg-mint-50 sm:p-9"><div className="flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-700">{post.category}</span><span className="rounded-full border border-line bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-body">Draft</span></div><h3 className="mt-8 text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink">{post.title}</h3><p className="mt-4 text-sm leading-7 text-body">{post.excerpt}</p><span className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-teal-700">View draft status <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span></Link></Reveal>)}
          </div>
        </Container>
      </Section>

      <Section className="bg-white pt-0">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="FAQs" title="A few useful answers" accent="before we start." description="Clear expectations make for better projects. These are the questions worth resolving before the first call." />
          <div className="mt-10"><FaqAccordion items={homeFaqs} /></div>
        </Container>
      </Section>

      <section className="dark-grid relative overflow-hidden py-20 text-white sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div><p className="eyebrow text-mint-200"><span aria-hidden="true">✦</span> Your next step</p><h2 className="mt-5 text-balance text-[2.4rem] font-bold leading-[1.07] tracking-[-0.045em] sm:text-5xl">Bring the idea.<br /><span className="font-serif font-normal italic text-mint-200">Leave with a clearer brief.</span></h2><p className="mt-6 max-w-xl text-[16px] leading-8 text-sage-200">Share the problem, intended user and current constraints. A first message is not a booking or paid commitment; scope and fees are agreed in writing.</p><div className="mt-9 flex flex-wrap gap-3"><ButtonLink href="/contact">Discuss your project</ButtonLink><ButtonLink href="/tools" variant="outline">Try a free tool</ButtonLink></div></div>
            <MapPlaceholder />
          </div>
        </Container>
      </section>
    </>
  );
}
