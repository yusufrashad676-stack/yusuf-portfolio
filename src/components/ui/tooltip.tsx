import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type TooltipProps = {
  content: string;
  children: ReactNode;
  className?: string;
};

export function Tooltip({ content, children, className }: TooltipProps) {
  return (
    <div className={cn("group relative inline-flex", className)}>
      {children}
      <div
        role="tooltip"
        className={cn(
          "absolute bottom-full left-1/2 mb-2 -translate-x-1/2",
          "text-caption rounded-md px-2.5 py-1 whitespace-nowrap",
          "bg-text text-surface dark:bg-surface dark:text-text",
          "opacity-0 group-hover:opacity-100",
          "transition-opacity duration-200",
          "pointer-events-none",
          "z-50",
        )}
      >
        {content}
        <div className="border-t-text dark:border-t-surface absolute top-full left-1/2 -mt-px -translate-x-1/2 border-4 border-transparent" />
      </div>
    </div>
  );
}
