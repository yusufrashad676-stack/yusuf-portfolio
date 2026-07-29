"use client";

import { cn } from "@/utils/cn";

type ScrollProgressProps = {
  className?: string;
  progress: number;
};

export function ScrollProgress({ progress, className }: ScrollProgressProps) {
  return (
    <div
      className={cn("fixed top-0 right-0 left-0 z-50 h-px", "bg-transparent", className)}
      aria-hidden="true"
    >
      <div className="bg-accent h-full transition-none" style={{ width: `${progress * 100}%` }} />
    </div>
  );
}
