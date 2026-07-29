"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/section-container";
import { uses } from "@/constants/uses";

export default function UsesPage() {
  const sections = [
    { key: "hardware", label: "Hardware" },
    { key: "software", label: "Software" },
    { key: "editor", label: "Editor" },
    { key: "workflow", label: "Workflow" },
    { key: "ai", label: "AI Tools" },
  ] as const;

  return (
    <SectionContainer className="pt-24 pb-24 md:pt-28 md:pb-32">
      <div className="mx-auto max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-label"
        >
          Uses
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-h1 text-text dark:text-surface mt-6 leading-[var(--text-h1-line-height)] font-medium tracking-[var(--text-h1-letter-spacing)]"
        >
          Tools I use
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-body-lg text-text-muted dark:text-surface/60 mt-4 leading-relaxed"
        >
          Hardware, software, and tools I rely on for engineering work.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 space-y-10"
        >
          {sections.map(({ key, label }) => (
            <section key={key}>
              <h2 className="text-h3 text-text dark:text-surface font-medium">{label}</h2>
              <div className="mt-4 space-y-3">
                {uses[key].items.map((item) => (
                  <div
                    key={item.name}
                    className="border-border/60 dark:border-border-dark/60 flex items-start justify-between gap-4 rounded-lg border p-4"
                  >
                    <span className="text-body text-text dark:text-surface font-medium">
                      {item.name}
                    </span>
                    <span className="text-small text-text-muted dark:text-surface/50 shrink-0 text-right">
                      {item.detail}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </motion.div>
      </div>
    </SectionContainer>
  );
}
