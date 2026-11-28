import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "light" | "outline" | "text";
  className?: string;
  external?: boolean;
  arrow?: boolean;
};

const variants = {
  primary: "gradient-cta text-[#062f2b]",
  light: "bg-white text-teal-950 hover:bg-mint-100",
  outline: "border border-white/25 text-white hover:border-white/60 hover:bg-white/10",
  text: "rounded-none px-0 py-1 text-teal-700 hover:text-teal-900",
};

export function ButtonLink({ href, children, variant = "primary", className = "", external = false, arrow = true }: ButtonLinkProps) {
  const classes = `group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-[15px] font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 ${variants[variant]} ${arrow && variant !== "text" ? "pr-3" : ""} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${variant === "primary" ? "bg-white text-teal-950" : variant === "text" ? "bg-mint-100 text-teal-950" : "bg-white/15 text-current"}`}>
          <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      )}
    </>
  );

  if (external || !href.startsWith("/")) {
    return <a href={href} className={classes} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{content}</a>;
  }
  return <Link href={href} className={classes}>{content}</Link>;
}
