"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQ } from "@/lib/types";

interface RouteFaqAccordionProps {
  items: FAQ[];
}

export default function RouteFaqAccordion({ items }: RouteFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="bg-white border border-neutral-gray2 rounded-xl shadow-[0_1px_4px_rgba(15,23,42,0.04)] overflow-hidden transition-colors hover:border-neutral-gray3"
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-4 lg:px-5 py-4 text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue/40"
            >
              <span className="flex items-center gap-3 min-w-0">
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center text-sm font-bold shrink-0"
                >
                  ؟
                </span>
                <span className="text-sm lg:text-[15px] font-bold text-neutral-gray9 leading-snug">
                  {item.question}
                </span>
              </span>

              <ChevronDown
                className={`w-4 h-4 text-neutral-gray5 shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-primary-blue" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-200 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-4 pt-0 pr-[60px] text-sm leading-7 text-neutral-gray7">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
