"use client";

import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/section-container";
import { uses } from "@/content/uses";

export default function UsesPage() {
  if (uses.length === 0) {
    notFound();
  }

  return (
    <SectionContainer className="pt-16 pb-20 md:pt-24 md:pb-24">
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
          {uses.map(({ key, label, items }) => (
            <section key={key}>
              <h2 className="text-h3 text-text dark:text-surface font-medium">{label}</h2>
              <div className="mt-4 space-y-3">
                {items.map((item) => (
                  <div
                    key={item.name}
                    className="border-border/60 dark:border-border-dark/60 flex flex-col items-start justify-between gap-1 rounded-xl border p-6 md:flex-row md:items-center md:gap-4"
                  >
                    <span className="text-body text-text dark:text-surface font-medium">
                      {item.name}
                    </span>
                    <span className="text-small text-text-muted dark:text-surface/50 md:text-right">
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
