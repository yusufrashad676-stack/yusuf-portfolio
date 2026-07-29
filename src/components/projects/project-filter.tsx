"use client";

import type { ProjectTag } from "@/types";
import { cn } from "@/utils/cn";

type ProjectFilterProps = {
  tags: ProjectTag[];
  activeTag: ProjectTag | null;
  onSelect: (tag: ProjectTag | null) => void;
};

export function ProjectFilter({ tags, activeTag, onSelect }: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          "text-caption rounded-md px-3 py-1.5 font-mono transition-all duration-200",
          activeTag === null
            ? "bg-text text-surface dark:bg-surface dark:text-text"
            : "bg-surface-elevated text-text-muted dark:bg-surface-elevated-dark dark:text-surface/50 hover:text-text dark:hover:text-surface",
        )}
      >
        All
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onSelect(tag)}
          className={cn(
            "text-caption rounded-md px-3 py-1.5 font-mono transition-all duration-200",
            activeTag === tag
              ? "bg-text text-surface dark:bg-surface dark:text-text"
              : "bg-surface-elevated text-text-muted dark:bg-surface-elevated-dark dark:text-surface/50 hover:text-text dark:hover:text-surface",
          )}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
