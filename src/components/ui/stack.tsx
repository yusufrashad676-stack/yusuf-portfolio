import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type StackProps = {
  direction?: "row" | "col";
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between" | "around";
  gap?: 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12;
  wrap?: boolean;
  className?: string;
  children: ReactNode;
};

const alignStyles = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
};

const justifyStyles = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
};

export function Stack({
  direction = "col",
  align = "stretch",
  justify = "start",
  gap = 4,
  wrap,
  className,
  children,
}: StackProps) {
  return (
    <div
      className={cn(
        "flex",
        direction === "row" ? "flex-row" : "flex-col",
        alignStyles[align],
        justifyStyles[justify],
        `gap-${gap}`,
        wrap && "flex-wrap",
        className,
      )}
    >
      {children}
    </div>
  );
}
