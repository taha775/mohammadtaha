import Link from "next/link";
import { Icon } from "./ui/icon";

export function FloatingContact() {
  return (
    <Link href="/contact" aria-label="Contact Muhammad Taha" className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-teal-950 py-2 pl-4 pr-2 text-sm font-semibold text-white shadow-[0_12px_35px_-10px_rgba(11,46,44,0.55)] transition hover:-translate-y-1 sm:bottom-7 sm:right-7">
      <span className="hidden sm:inline">Let&apos;s talk</span>
      <span className="relative flex size-11 items-center justify-center rounded-full bg-white text-teal-950"><Icon name="chat" className="size-5" /><span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-teal-950 bg-[#EF4444]" /></span>
    </Link>
  );
}
