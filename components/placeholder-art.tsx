import Image from "next/image";
import portrait from "../public/images/portrait.png";

export function PortraitPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div className={`portrait-placeholder relative isolate overflow-hidden rounded-[28px] border border-white/15 bg-teal-800 ${className}`}>
      <Image
        src={portrait}
        alt="Muhammad Yousuf (Muhammad Taha) — React Native & AI App Developer, Hyderabad, Pakistan"
        className="object-cover object-top"
        priority
        sizes="(max-width: 768px) 100vw, 480px"
        style={{ width: "100%", minHeight: "430px", height: "auto" }}
      />
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-teal-950/70 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-mint-100 backdrop-blur-sm">
        <span>Muhammad Taha</span>
        <span>PK · Remote</span>
      </div>
    </div>
  );
}

export function ProjectPlaceholder({ label = "Project screenshot" }: { label?: string }) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-line bg-white p-3 shadow-[0_28px_70px_-40px_rgba(14,58,55,0.35)]" role="img" aria-label={`${label} placeholder`}>
      <div className="flex items-center gap-1.5 px-2 pb-3 pt-1"><span className="size-2 rounded-full bg-line" /><span className="size-2 rounded-full bg-line" /><span className="size-2 rounded-full bg-line" /><span className="ml-4 h-4 flex-1 rounded-full bg-card" /></div>
      <div className="project-placeholder relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[16px] p-8 text-center">
        <div><p className="font-serif text-4xl italic text-teal-800 sm:text-5xl">Work, with context.</p><p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">[FILL IN — {label.toLowerCase()}]</p><p className="mx-auto mt-3 max-w-xs text-xs leading-5 text-body">No mock metrics or invented client evidence will be shown here.</p></div>
      </div>
    </div>
  );
}

export function MapPlaceholder() {
  return (
    <div className="flex min-h-[250px] flex-col items-center justify-center rounded-[24px] border border-white/15 bg-white/5 p-8 text-center" role="img" aria-label="Map placeholder; remote collaboration across Pakistan">
      <span className="flex size-14 items-center justify-center rounded-full bg-white/10 text-mint-200"><svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6ZM9 3v15M15 6v15" /></svg></span>
      <p className="mt-5 font-serif text-2xl italic text-white">Based in Pakistan. Working remotely.</p>
      <p className="mt-3 max-w-sm text-sm leading-6 text-sage-200">[FILL IN — public map location only, if appropriate]</p>
    </div>
  );
}
