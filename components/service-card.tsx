import Link from "next/link";
import { Icon } from "./ui/icon";

export function ServiceCard({ service, compact = false }: { service: { slug: string; number: string; title: string; shortTitle: string; icon: "phone" | "server" | "sparkles" | "search" | "answer" | "code"; problem: string }; compact?: boolean }) {
  return (
    <Link href={`/services/${service.slug}`} className="service-card group flex h-full min-h-[290px] flex-col rounded-[24px] border border-line bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-teal-700 hover:text-white hover:shadow-[0_24px_55px_-28px_rgba(14,58,55,0.55)] sm:p-8">
      <div className="flex items-start justify-between">
        <span className="flex size-14 items-center justify-center rounded-full bg-mint-100 text-teal-800 transition duration-300 group-hover:bg-white group-hover:text-teal-800"><Icon name={service.icon} className="size-6" /></span>
        <span className="font-mono text-xs tracking-[0.18em] text-teal-700 transition group-hover:text-mint-100">{service.number}</span>
      </div>
      <h3 className="mt-8 text-[1.45rem] font-semibold leading-tight tracking-[-0.025em]">{compact ? service.shortTitle : service.title}</h3>
      <p className="mt-4 text-[15px] leading-7 text-body transition group-hover:text-sage-100">{service.problem}</p>
      <span className="mt-auto flex items-center gap-2 pt-7 text-sm font-semibold text-teal-800 transition group-hover:text-white">Explore service <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
    </Link>
  );
}
