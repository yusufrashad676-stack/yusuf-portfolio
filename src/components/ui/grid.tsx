import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type GridProps = {
  cols?: 1 | 2 | 3 | 4;
  gap?: 4 | 6 | 8;
  className?: string;
  children: ReactNode;
};

const colStyles = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

const gapStyles = {
  4: "gap-4",
  6: "gap-6",
  8: "gap-8",
};

export function Grid({ cols = 3, gap = 6, className, children }: GridProps) {
  return <div className={cn("grid", colStyles[cols], gapStyles[gap], className)}>{children}</div>;
}
