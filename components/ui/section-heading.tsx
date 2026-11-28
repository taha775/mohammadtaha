import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, accent, description, align = "left", className = "" }: {
  eyebrow: string;
  title: string;
  accent: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className="eyebrow text-teal-800"><span className="text-teal-600" aria-hidden="true">✦</span> {eyebrow}</p>
      <h2 className="mt-5 text-balance text-[2.15rem] font-bold leading-[1.08] tracking-[-0.045em] text-ink sm:text-[2.75rem] lg:text-[3rem]">
        {title}<br /><span className="font-serif font-normal italic text-teal-600">{accent}</span>
      </h2>
      {description && <p className="mt-6 max-w-2xl text-[17px] leading-8 text-body sm:text-lg">{description}</p>}
    </div>
  );
}
