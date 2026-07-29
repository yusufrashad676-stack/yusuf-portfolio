import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type SectionContainerProps = {
  id?: string;
  className?: string;
  children: ReactNode;
  fullBleed?: boolean;
};

export function SectionContainer({ id, className, children, fullBleed }: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn("relative w-full", !fullBleed && "px-6 md:px-8 lg:px-12", className)}
    >
      <div className={cn("mx-auto w-full", !fullBleed && "max-w-6xl")}>{children}</div>
    </section>
  );
}
