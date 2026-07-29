"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/section-container";
import { buildLog } from "@/constants/build-log";

export default function BuildLogPage() {
  return (
    <SectionContainer className="pt-24 pb-24 md:pt-28 md:pb-32">
      <div className="mx-auto max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-label"
        >
          Build Log
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-h1 text-text dark:text-surface mt-6 leading-[var(--text-h1-line-height)] font-medium tracking-[var(--text-h1-letter-spacing)]"
        >
          What I shipped, and why
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-body-lg text-text-muted dark:text-surface/60 mt-4 leading-relaxed"
        >
          Every entry explains the reasoning behind the change — not just what happened, but why.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 space-y-10"
        >
          {buildLog.map((entry) => (
            <div key={entry.date}>
              <span className="text-small text-accent font-mono">{entry.date}</span>
              <div className="mt-3 space-y-4">
                {entry.changes.map((change, i) => (
                  <div
                    key={i}
                    className="border-border/60 dark:border-border-dark/60 rounded-xl border p-5"
                  >
                    <p className="text-body text-text dark:text-surface leading-relaxed font-medium">
                      {change.description}
                    </p>
                    <div className="mt-2 flex items-start gap-2">
                      <span className="text-caption text-accent mt-0.5 shrink-0 font-mono">
                        Reason:
                      </span>
                      <p className="text-body text-text-muted dark:text-surface/60 leading-relaxed">
                        {change.reason}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </SectionContainer>
  );
}
