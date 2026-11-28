"use client";

import { usePathname, useRouter } from "next/navigation";
import { useId } from "react";

export type FilterPillOption = {
  value: string;
  label: string;
  count?: number;
};

type FilterPillsBaseProps = {
  options: readonly FilterPillOption[];
  value: string;
  label?: string;
  className?: string;
};

type FilterPillsProps = FilterPillsBaseProps & (
  | { onChange: (value: string) => void; queryParam?: never; basePath?: never }
  | { queryParam: string; onChange?: never; basePath?: string }
);

export function FilterPills({ options, value, onChange, queryParam, basePath, label = "Filter items", className = "" }: FilterPillsProps) {
  const id = useId().replace(/:/g, "");
  const router = useRouter();
  const pathname = usePathname();

  function selectFilter(nextValue: string) {
    if (nextValue === value) return;

    if (onChange) {
      onChange(nextValue);
      return;
    }

    if (!queryParam) return;

    const params = new URLSearchParams(window.location.search);
    if (nextValue === options[0]?.value) {
      params.delete(queryParam);
    } else {
      params.set(queryParam, nextValue);
    }

    const query = params.toString();
    router.push(`${basePath ?? pathname}${query ? `?${query}` : ""}`, { scroll: false });
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`} role="group" aria-labelledby={`${id}-label`}>
      <p id={`${id}-label`} className="sr-only">{label}</p>
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => selectFilter(option.value)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 ${
              isActive
                ? "border-teal-700 bg-teal-700 text-white shadow-[0_10px_24px_-14px_rgba(8,127,108,0.8)]"
                : "border-line bg-white text-teal-800 hover:border-teal-600 hover:bg-mint-50"
            }`}
          >
            <span>{option.label}</span>
            {typeof option.count === "number" && (
              <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] leading-4 ${isActive ? "bg-white/15 text-mint-100" : "bg-mint-100 text-teal-800"}`} aria-hidden="true">
                {option.count}
              </span>
            )}
            <span className="sr-only">{typeof option.count === "number" ? `, ${option.count} ${option.count === 1 ? "item" : "items"}` : ""}</span>
          </button>
        );
      })}
    </div>
  );
}
