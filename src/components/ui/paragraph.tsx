import type { ReactNode, HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type ParagraphProps = HTMLAttributes<HTMLParagraphElement> & {
  variant?: "lg" | "default" | "small" | "caption";
  muted?: boolean;
  children: ReactNode;
};

const variantStyles = {
  lg: "text-[length:var(--text-body-lg)] leading-[var(--text-body-lg-line-height)]",
  default: "text-[length:var(--text-body)] leading-[var(--text-body-line-height)]",
  small: "text-[length:var(--text-small)] leading-[var(--text-small-line-height)]",
  caption: "text-[length:var(--text-caption)] leading-[var(--text-caption-line-height)]",
};

export function Paragraph({
  variant = "default",
  muted,
  className,
  children,
  ...props
}: ParagraphProps) {
  return (
    <p
      className={cn(
        variantStyles[variant],
        muted ? "text-text-muted dark:text-surface/50" : "text-text dark:text-surface",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}
