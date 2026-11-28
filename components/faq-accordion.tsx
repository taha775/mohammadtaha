"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";
import { Icon } from "./ui/icon";

export function FaqAccordion({ items, defaultOpen = false }: { items: readonly { question: string; answer: string }[]; defaultOpen?: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen ? 0 : null);
  const id = useId().replace(/:/g, "");
  const reduceMotion = useReducedMotion();

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${id}-button-${index}`;
        const panelId = `${id}-panel-${index}`;
        return (
          <div key={item.question}>
            <h3>
              <button id={buttonId} type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenIndex(isOpen ? null : index)} className="flex w-full items-center justify-between gap-6 py-6 text-left text-base font-semibold leading-7 text-ink transition hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 sm:text-lg">
                <span>{item.question}</span>
                <span className={`flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-teal-700 transition duration-300 ${isOpen ? "rotate-180 bg-mint-100" : "bg-white"}`}><Icon name="chevron" className="size-4" /></span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={panelId} role="region" aria-labelledby={buttonId} initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <p className="max-w-3xl pb-7 pr-10 text-[15px] leading-7 text-body sm:text-base">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
