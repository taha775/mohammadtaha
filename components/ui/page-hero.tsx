import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "./container";
import { ButtonLink } from "./button-link";

export function PageHero({ eyebrow, title, accent, description, children, aside }: {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="dark-grid relative overflow-hidden bg-teal-950 pb-20 pt-32 text-white sm:pb-24 sm:pt-40 lg:pb-28">
      <div className="pointer-events-none absolute -left-24 top-10 size-80 rounded-full bg-teal-600/15 blur-3xl" />
      <Container className="relative">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs font-semibold uppercase tracking-[0.16em] text-sage-300">
          <Link href="/" className="transition hover:text-white">Home</Link>
          <span className="mx-3 text-white/30" aria-hidden="true">/</span>
          <span className="text-white/80">{eyebrow}</span>
        </nav>
        <div className={`grid items-center gap-12 ${aside ? "lg:grid-cols-[1.15fr_0.85fr]" : ""}`}>
          <div>
            <p className="eyebrow text-mint-200"><span aria-hidden="true">✦</span> {eyebrow}</p>
            <h1 className="mt-6 max-w-4xl text-balance text-[2.65rem] font-bold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:text-[4.2rem]">
              {title}<br /><span className="font-serif font-normal italic text-mint-200">{accent}</span>
            </h1>
            <p className="mt-7 max-w-2xl text-[17px] leading-8 text-sage-200 sm:text-lg">{description}</p>
            {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside && <div className="lg:pl-6">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}

export function PageIntro({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <PageHero eyebrow={eyebrow} title={title} accent="" description={description}>
      {children}
    </PageHero>
  );
}

export function InlineContactLink() {
  return <ButtonLink href="/contact" variant="outline">Discuss your project</ButtonLink>;
}
