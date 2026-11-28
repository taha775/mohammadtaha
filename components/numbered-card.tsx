import type { ReactNode } from "react";
import { Icon } from "./ui/icon";

export function NumberedCard({ number, title, children, className = "" }: { number: string; title: string; children: ReactNode; className?: string }) {
  return (
    <article className={`rounded-[22px] border border-line bg-white p-7 ${className}`}>
      <div className="flex items-center gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mint-100 font-mono text-xs font-semibold text-teal-800">{number}</span>
        <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">{title}</h3>
      </div>
      <div className="mt-5 text-[15px] leading-7 text-body">{children}</div>
    </article>
  );
}

export function CheckList({ items, dark = false }: { items: readonly string[]; dark?: boolean }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className={`flex gap-3 text-[15px] leading-7 ${dark ? "text-sage-100" : "text-body"}`}>
          <span className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full ${dark ? "bg-white/10 text-mint-200" : "bg-mint-100 text-teal-800"}`}><Icon name="check" className="size-3" /></span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
