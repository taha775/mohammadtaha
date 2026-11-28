import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="dark-grid flex min-h-[80vh] items-center py-32 text-white">
      <Container className="text-center">
        <p className="eyebrow justify-center text-mint-200"><span aria-hidden="true">✦</span> 404 / Page not found</p>
        <h1 className="mx-auto mt-6 max-w-3xl text-balance text-5xl font-bold leading-[1.04] tracking-[-0.05em] sm:text-7xl">This route has no<br /><span className="font-serif font-normal italic text-mint-200">build yet.</span></h1>
        <p className="mx-auto mt-6 max-w-xl text-[16px] leading-8 text-sage-200">The page may have moved, or the project details have not been published. No case study is invented to fill a missing URL.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3"><ButtonLink href="/">Return home</ButtonLink><ButtonLink href="/contact" variant="outline">Ask a question</ButtonLink></div>
      </Container>
    </section>
  );
}
