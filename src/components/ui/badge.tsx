import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import type { BadgeVariant, BadgeSize } from "@/types";

type BadgeProps = {
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
  children: ReactNode;
};

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-surface-elevated dark:bg-surface-elevated-dark text-text dark:text-surface",
  accent: "bg-accent/10 text-accent",
  outline: "border border-border dark:border-border-dark text-text/70 dark:text-surface/70",
  subtle: "bg-text/5 dark:bg-surface/5 text-text/60 dark:text-surface/60",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "h-5 px-1.5 text-caption rounded",
  md: "h-6 px-2 text-small rounded-md",
};

export function Badge({ variant = "default", size = "md", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-medium whitespace-nowrap",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
    >
      {children}
    </span>
  );
}
