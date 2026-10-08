"use client";

import { useCallback } from "react";
import { cn } from "@/utils/cn";

export type CaseStudySection = { id: string; label: string };

type Props = { sections: CaseStudySection[] };

export function StickyNav({ sections }: Props) {
  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  if (sections.length === 0) return null;

  return (
    <nav
      className="hidden lg:sticky lg:top-24 lg:block lg:w-48 lg:shrink-0"
      aria-label="Case study sections"
    >
      <div className="border-border/50 dark:border-border-dark/50 flex flex-col gap-1 border-l pl-4">
        <span className="text-caption text-text-muted dark:text-surface/50 mb-2 font-mono tracking-wider uppercase">
          On this page
        </span>
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollTo(section.id)}
            className={cn(
              "text-small text-text-muted dark:text-surface/50 text-left transition-all duration-200",
              "hover:text-text dark:hover:text-surface hover:translate-x-1",
            )}
          >
            {section.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
