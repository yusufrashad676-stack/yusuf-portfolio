import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type PageContainerProps = {
  className?: string;
  children: ReactNode;
};

export function PageContainer({ className, children }: PageContainerProps) {
  return (
    <main
      className={cn("flex min-h-screen flex-col", "bg-primary dark:bg-primary-dark", className)}
    >
      {children}
    </main>
  );
}
