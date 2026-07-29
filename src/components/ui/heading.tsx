import type { ReactNode, HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: "h1" | "h2" | "h3" | "h4";
  variant?: "display" | "h1" | "h2" | "h3" | "h4";
  children: ReactNode;
};

const variantStyles = {
  display:
    "text-[length:var(--text-display)] leading-[var(--text-display-line-height)] tracking-[var(--text-display-letter-spacing)] font-bold",
  h1: "text-[length:var(--text-h1)] leading-[var(--text-h1-line-height)] tracking-[var(--text-h1-letter-spacing)] font-semibold",
  h2: "text-[length:var(--text-h2)] leading-[var(--text-h2-line-height)] tracking-[var(--text-h2-letter-spacing)] font-semibold",
  h3: "text-[length:var(--text-h3)] leading-[var(--text-h3-line-height)] tracking-[var(--text-h3-letter-spacing)] font-medium",
  h4: "text-[length:var(--text-h4)] leading-[var(--text-h4-line-height)] tracking-[var(--text-h4-letter-spacing)] font-medium",
};

export function Heading({ as: Tag = "h2", variant, className, children, ...props }: HeadingProps) {
  const headingVariant = variant || Tag;

  return (
    <Tag
      className={cn("text-text dark:text-surface", variantStyles[headingVariant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
}
