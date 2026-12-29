"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeftIcon } from "@/components/icons/BilitikoIcons";

interface ExpandableSeoContentProps {
  children: ReactNode;
}

/**
 * Minimal client boundary for the "Show more / Show less" toggle on SEO
 * editorial sections, allowing the editorial markup and internal links inside
 * `children` to remain Server Components.
 */
export default function ExpandableSeoContent({
  children,
}: ExpandableSeoContentProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <div className="relative">
        <article
          className={`space-y-5 text-right text-sm lg:text-[15px] leading-8 text-neutral-gray7 transition-all duration-300 ${
            expanded ? "max-h-none" : "max-h-[250px] overflow-hidden"
          }`}
        >
          {children}
        </article>

        {!expanded && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/90 to-transparent" />
        )}
      </div>

      <div className="mt-4 pt-2 flex justify-center sm:justify-start">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-blue hover:text-primary-shade1 transition-colors"
        >
          <span>{expanded ? "بستن متن" : "مشاهده بیشتر"}</span>
          <ChevronLeftIcon
            className={`w-4 h-4 transition-transform duration-200 ${
              expanded ? "rotate-90" : "-rotate-90"
            }`}
          />
        </button>
      </div>
    </>
  );
}
