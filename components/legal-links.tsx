import Link from "next/link";

export function LegalLinks({ current }: { current: string }) {
  const links = [
    ["/privacy-policy", "Privacy Policy"],
    ["/cookie-policy", "Cookie Policy"],
    ["/terms", "Terms of Use"],
    ["/disclaimer", "Disclaimer"],
  ];
  return (
    <nav aria-label="Legal pages" className="mt-10 border-t border-line pt-8">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-body">Related policies</p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
        {links.map(([href, label]) => <Link key={href} href={href} aria-current={current === href ? "page" : undefined} className={`font-semibold ${current === href ? "text-ink" : "text-teal-700 hover:text-teal-900"}`}>{label}</Link>)}
      </div>
    </nav>
  );
}
