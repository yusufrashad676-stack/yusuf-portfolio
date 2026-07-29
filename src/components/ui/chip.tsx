import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type ChipProps = {
  active?: boolean;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
};

export function Chip({ active, className, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "text-small inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium",
        "transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
        active
          ? "bg-text text-surface dark:bg-surface dark:text-text"
          : "bg-surface-elevated dark:bg-surface-elevated-dark text-text/60 dark:text-surface/60 hover:text-text dark:hover:text-surface",
        className,
      )}
      role="radio"
      aria-checked={active}
    >
      {children}
    </button>
  );
}
