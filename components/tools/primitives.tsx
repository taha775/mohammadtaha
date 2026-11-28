"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";

export function Field({ label, hint, children, className = "" }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return <label className={`block ${className}`}><span className="field-label">{label}</span>{children}{hint && <span className="mt-2 block text-xs leading-5 text-body">{hint}</span>}</label>;
}

export function CopyButton({ text, label = "Copy", disabled = false, className = "" }: { text: string; label?: string; disabled?: boolean; className?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  async function copy() {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
      else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        textarea.remove();
        if (!copied) throw new Error("Copy failed");
      }
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 1800);
    } catch {
      setStatus("error");
    }
  }
  return <button type="button" onClick={copy} disabled={disabled || !text} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-teal-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40 ${className}`}><Icon name={status === "copied" ? "check" : "copy"} className="size-4" />{status === "copied" ? "Copied" : status === "error" ? "Select and copy" : label}</button>;
}

export function ResultPanel({ title, children, actions }: { title: string; children: ReactNode; actions?: ReactNode }) {
  return <div className="mt-8 rounded-[22px] border border-line bg-card p-5 sm:p-7"><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><h3 className="text-lg font-semibold text-ink">{title}</h3>{actions}</div><div className="mt-5">{children}</div></div>;
}

export function StatusMessage({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "success" | "error" }) {
  const tones = { neutral: "border-line bg-card text-body", success: "border-teal-600/30 bg-mint-50 text-teal-900", error: "border-red-300 bg-red-50 text-red-900" };
  return <p role={tone === "error" ? "alert" : "status"} className={`mt-5 rounded-xl border px-4 py-3 text-sm leading-6 ${tones[tone]}`}>{children}</p>;
}
