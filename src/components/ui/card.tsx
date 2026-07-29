import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type CardProps = {
  variant?: "default" | "elevated" | "bordered";
  padding?: "none" | "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
  href?: string;
};

const variantStyles = {
  default: "bg-surface dark:bg-surface-dark",
  elevated:
    "bg-surface dark:bg-surface-dark shadow-xs dark:shadow-none dark:border dark:border-border-dark",
  bordered: "border border-border dark:border-border-dark bg-surface dark:bg-surface-dark",
};

const paddingStyles = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  variant = "default",
  padding = "md",
  className,
  children,
  href,
}: CardProps) {
  const classes = cn(
    "rounded-xl transition-all duration-200",
    variantStyles[variant],
    paddingStyles[padding],
    href && "group dark:hover:border-border/50 cursor-pointer hover:shadow-sm",
    className,
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return <div className={classes}>{children}</div>;
}
