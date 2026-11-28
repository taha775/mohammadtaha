"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { services } from "../content/services";
import { tools } from "../content/tools";
import { site } from "../lib/site";
import { Icon } from "./ui/icon";

const mainLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "tools" | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenMenu(null);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  function dropdown(name: "services" | "tools", items: readonly { slug: string; shortTitle: string }[]) {
    const active = isActive(`/${name}`);
    const open = openMenu === name;
    return (
      <div className="relative" onMouseEnter={() => setOpenMenu(name)} onMouseLeave={() => setOpenMenu(null)}>
        <Link href={`/${name}`} aria-expanded={open} aria-haspopup="true" onClick={() => setOpenMenu(open ? null : name)} onFocus={() => setOpenMenu(name)} className={`nav-link ${active ? "is-active" : ""}`}>
          {name === "services" ? "Services" : "Tools"}<Icon name="chevron" className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
        </Link>
        {open && (
          <div className="nav-dropdown absolute left-1/2 top-[calc(100%+18px)] w-[330px] -translate-x-1/2 rounded-[22px] border border-line bg-white p-3 text-ink shadow-[0_24px_70px_-25px_rgba(14,58,55,0.35)]">
            <p className="px-4 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-body">{name === "services" ? "Choose by need" : "Free · browser-only"}</p>
            {items.map((item) => (
              <Link key={item.slug} href={`/${name}/${item.slug}`} className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-body transition hover:bg-mint-50 hover:text-teal-900">
                {item.shortTitle}<Icon name="arrow" className="size-3.5" />
              </Link>
            ))}
            <Link href={`/${name}`} className="mt-2 flex items-center justify-between rounded-xl bg-teal-950 px-4 py-3 text-sm font-semibold text-white">View all {name}<Icon name="arrow" className="size-3.5 text-mint-200" /></Link>
          </div>
        )}
      </div>
    );
  }

  return (
    <header ref={navRef} className="absolute inset-x-0 top-0 z-50 pt-4 sm:pt-5">
      <div className="mx-auto w-[calc(100%-2rem)] max-w-[1200px] sm:w-[calc(100%-4rem)]">
        <nav aria-label="Main navigation" onClick={(event) => { if ((event.target as Element).closest("a")) { setMobileOpen(false); setOpenMenu(null); } }} className="relative flex min-h-[66px] items-center justify-between rounded-full border border-white/20 bg-teal-950/85 px-4 py-3 text-white shadow-[0_12px_40px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <Image
              src="/images/portrait.png"
              alt="Muhammad Taha"
              width={36}
              height={36}
              className="rounded-full object-cover object-top ring-2 ring-mint-200/60"
              priority
            />
            <span className="font-serif text-[1.65rem] italic leading-none tracking-[-0.02em] text-white">Muhammad Taha<span className="text-mint-200">.</span></span>
          </Link>
          <div className="hidden items-center gap-1 lg:flex">
            {mainLinks.slice(0, 2).map((link) => <Link key={link.href} href={link.href} className={`nav-link ${isActive(link.href) ? "is-active" : ""}`}>{link.label}</Link>)}
            {dropdown("services", services)}
            {mainLinks.slice(2, 4).map((link) => <Link key={link.href} href={link.href} className={`nav-link ${isActive(link.href) ? "is-active" : ""}`}>{link.label}</Link>)}
            {dropdown("tools", tools)}
            {mainLinks.slice(4).map((link) => <Link key={link.href} href={link.href} className={`nav-link ${isActive(link.href) ? "is-active" : ""}`}>{link.label}</Link>)}
          </div>
          <Link href="/contact" className="hidden items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-teal-950 transition hover:bg-mint-100 lg:inline-flex">Let&apos;s talk <Icon name="arrow" className="size-3.5" /></Link>
          <button type="button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => { setMobileOpen(!mobileOpen); setOpenMenu(null); }} className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10 lg:hidden">
            <Icon name={mobileOpen ? "close" : "menu"} className="size-5" />
          </button>
        </nav>
        {mobileOpen && (
          <div id="mobile-navigation" onClick={(event) => { if ((event.target as Element).closest("a")) setMobileOpen(false); }} className="mt-3 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-[24px] border border-line bg-white p-4 text-ink shadow-2xl lg:hidden">
            <div className="grid gap-1">
              {mainLinks.map((link) => <Link key={link.href} href={link.href} className={`rounded-xl px-4 py-3 text-sm font-semibold ${isActive(link.href) ? "bg-mint-50 text-teal-900" : "text-body"}`}>{link.label}</Link>)}
            </div>
            <div className="my-4 h-px bg-line" />
            <p className="px-4 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-body">Services</p>
            <div className="grid gap-1">{services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} className="rounded-xl px-4 py-2.5 text-sm text-body">{service.shortTitle}</Link>)}</div>
            <p className="mt-4 px-4 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-body">Free tools</p>
            <div className="grid gap-1">{tools.map((tool) => <Link key={tool.slug} href={`/tools/${tool.slug}`} className="rounded-xl px-4 py-2.5 text-sm text-body">{tool.shortTitle}</Link>)}</div>
            <Link href="/contact" className="mt-4 flex items-center justify-between rounded-full bg-teal-950 px-5 py-3.5 text-sm font-semibold text-white">Discuss your project<Icon name="arrow" className="size-4 text-mint-200" /></Link>
            <p className="px-4 pb-2 pt-4 text-center text-xs text-body">{site.workingModel}</p>
          </div>
        )}
      </div>
    </header>
  );
}
