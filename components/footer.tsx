import Link from "next/link";
import { services } from "../content/services";
import { tools } from "../content/tools";
import { emailHref, site, whatsappHref } from "../lib/site";
import { Container } from "./ui/container";
import { Icon } from "./ui/icon";

export function Footer() {
  const email = emailHref();
  const whatsapp = whatsappHref();
  return (
    <footer className="bg-teal-950 text-white">
      <Container>
        <div className="grid gap-12 border-b border-white/15 py-14 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8 lg:py-20">
          <div className="lg:col-span-2">
            <Link href="/" className="font-serif text-3xl italic">Muhammad Taha<span className="text-mint-200">.</span></Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-sage-200">{site.positioning}</p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-mint-100">Pakistan · Remote worldwide</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.17em] text-mint-100">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm text-sage-200">
              {[["/about", "About"], ["/work", "Work"], ["/apps", "Apps"], ["/locations", "Locations"], ["/blog", "Journal"], ["/faqs", "FAQs"]].map(([href, label]) => <li key={href}><Link href={href} className="transition hover:text-white">{label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.17em] text-mint-100">Services</h2>
            <ul className="mt-5 space-y-3 text-sm text-sage-200">
              {services.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`} className="transition hover:text-white">{service.shortTitle}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.17em] text-mint-100">Free tools</h2>
            <ul className="mt-5 space-y-3 text-sm text-sage-200">
              {tools.slice(0, 5).map((tool) => <li key={tool.slug}><Link href={`/tools/${tool.slug}`} className="transition hover:text-white">{tool.shortTitle}</Link></li>)}
              <li><Link href="/tools" className="inline-flex items-center gap-2 font-semibold text-mint-100 hover:text-white">All 10 tools <Icon name="arrow" className="size-3.5" /></Link></li>
            </ul>
          </div>
        </div>
        <div className="grid gap-6 border-b border-white/15 py-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sage-300">Email</p>{email ? <a href={email} className="mt-2 block break-all text-white hover:text-mint-100">{site.email}</a> : <p className="mt-2 text-sage-200">{site.email}</p>}</div>
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sage-300">WhatsApp</p>{whatsapp ? <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-2 block text-white hover:text-mint-100">{site.whatsapp}</a> : <p className="mt-2 text-sage-200">{site.whatsapp}</p>}</div>
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sage-300">GitHub</p><p className="mt-2 text-sage-200">{site.github}</p></div>
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sage-300">LinkedIn</p><p className="mt-2 text-sage-200">{site.linkedin}</p></div>
        </div>
        <div className="flex flex-col gap-5 py-7 text-xs text-sage-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.copyrightYear} Muhammad Taha. Built with clear scope and honest limits.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            {[["/privacy-policy", "Privacy"], ["/terms", "Terms"], ["/disclaimer", "Disclaimer"], ["/cookie-policy", "Cookies"]].map(([href, label]) => <Link key={href} href={href} className="transition hover:text-white">{label}</Link>)}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
