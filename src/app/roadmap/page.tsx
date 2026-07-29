"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/section-container";
import { roadmap } from "@/constants/roadmap";
import { cn } from "@/utils/cn";

const statusConfig = {
  completed: { label: "Done", className: "bg-accent/70" },
  "in-progress": { label: "Building", className: "bg-accent animate-pulse" },
  planned: { label: "Planned", className: "bg-border dark:bg-border-dark" },
} as const;

export default function RoadmapPage() {
  return (
    <SectionContainer className="pt-24 pb-24 md:pt-28 md:pb-32">
      <div className="mx-auto max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-label"
        >
          Roadmap
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-h1 text-text dark:text-surface mt-6 leading-[var(--text-h1-line-height)] font-medium tracking-[var(--text-h1-letter-spacing)]"
        >
          What is coming next
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-body-lg text-text-muted dark:text-surface/60 mt-4 leading-relaxed"
        >
          A transparent view of what I am building, what is planned, and what has shipped.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 space-y-4"
        >
          {roadmap.map((item) => {
            const config = statusConfig[item.status];
            return (
              <div
                key={item.title}
                className="border-border/60 dark:border-border-dark/60 flex items-start gap-4 rounded-xl border p-5"
              >
                <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", config.className)} />
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-h4 text-text dark:text-surface font-medium">
                      {item.title}
                    </h3>
                    <span
                      className={cn(
                        "text-caption rounded-md px-2 py-0.5 font-mono",
                        item.status === "completed"
                          ? "bg-accent/10 text-accent"
                          : item.status === "in-progress"
                            ? "bg-accent/10 text-accent"
                            : "bg-surface-elevated text-text-muted dark:bg-surface-elevated-dark dark:text-surface/50",
                      )}
                    >
                      {config.label}
                    </span>
                  </div>
                  <p className="text-body text-text-muted dark:text-surface/60 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </SectionContainer>
  );
}
