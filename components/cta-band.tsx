import { ButtonLink } from "./ui/button-link";

export function CtaBand({ eyebrow = "Start a conversation", title = "Have a product in mind?", description = "Share the problem, the intended user and what you have tried so far. The next step is a clear scope, not a sales pitch.", primary = "Discuss your project" }: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primary?: string;
}) {
  return (
    <section className="bg-white pb-20 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="dark-grid relative overflow-hidden rounded-[28px] bg-teal-950 px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-teal-500/20 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <p className="eyebrow justify-center text-mint-200"><span aria-hidden="true">✦</span> {eyebrow}</p>
            <h2 className="mt-5 text-balance text-[2.2rem] font-bold leading-[1.08] tracking-[-0.045em] sm:text-5xl">{title}</h2>
            <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-8 text-sage-200">{description}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/contact">{primary}</ButtonLink>
              <ButtonLink href="/faqs" variant="outline">Read the FAQs</ButtonLink>
            </div>
            <p className="mt-6 text-xs leading-6 text-sage-300">Remote collaboration · No public packages · Written scope before paid work</p>
          </div>
        </div>
      </div>
    </section>
  );
}
