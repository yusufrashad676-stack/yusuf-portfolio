"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { ChevronDown } from "lucide-react";

type AccordionContextValue = {
  openItems: Set<string>;
  toggle: (id: string) => void;
};

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordion() {
  const ctx = useContext(AccordionContext);
  if (!ctx) throw new Error("Accordion components must be used within <Accordion>");
  return ctx;
}

type AccordionProps = {
  multiple?: boolean;
  className?: string;
  children: ReactNode;
};

function Accordion({ multiple = false, className, children }: AccordionProps) {
  const [openItems, setOpenItems] = useState(new Set<string>());

  const toggle = (id: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!multiple) next.clear();
        next.add(id);
      }
      return next;
    });
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <div className={cn("flex flex-col", className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

type AccordionItemProps = {
  className?: string;
  children: ReactNode;
};

function AccordionItem({ className, children }: AccordionItemProps) {
  return (
    <div className={cn("border-border dark:border-border-dark border-b", className)}>
      {children}
    </div>
  );
}

type AccordionTriggerProps = {
  id: string;
  className?: string;
  children: ReactNode;
};

function AccordionTrigger({ id, className, children }: AccordionTriggerProps) {
  const { openItems, toggle } = useAccordion();
  const isOpen = openItems.has(id);

  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-expanded={isOpen}
      className={cn(
        "flex w-full items-center justify-between py-4 text-left",
        "text-body text-text dark:text-surface font-medium",
        "transition-colors duration-200",
        "hover:text-accent",
        className,
      )}
    >
      {children}
      <ChevronDown
        className={cn(
          "text-text-muted dark:text-surface/50 h-4 w-4 transition-transform duration-200",
          isOpen && "rotate-180",
        )}
      />
    </button>
  );
}

type AccordionContentProps = {
  id: string;
  className?: string;
  children: ReactNode;
};

function AccordionContent({ id, className, children }: AccordionContentProps) {
  const { openItems } = useAccordion();

  if (!openItems.has(id)) return null;

  return (
    <div className={cn("text-body text-text-muted dark:text-surface/60 pb-4", className)}>
      {children}
    </div>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
