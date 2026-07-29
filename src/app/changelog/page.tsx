"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/section-container";
import { changelog } from "@/constants/changelog";

export default function ChangelogPage() {
  return (
    <SectionContainer className="pt-24 pb-24 md:pt-28 md:pb-32">
      <div className="mx-auto max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-label"
        >
          Changelog
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-h1 text-text dark:text-surface mt-6 leading-[var(--text-h1-line-height)] font-medium tracking-[var(--text-h1-letter-spacing)]"
        >
          Release notes
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-body-lg text-text-muted dark:text-surface/60 mt-4 leading-relaxed"
        >
          This portfolio is treated like software. Every release is a milestone.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 space-y-10"
        >
          {changelog.map((entry) => (
            <div key={entry.version}>
              <div className="flex items-center gap-3">
                <span className="text-small text-accent font-mono">{entry.version}</span>
                <span className="text-caption text-text-muted dark:text-surface/40 font-mono">
                  {entry.date}
                </span>
              </div>
              <p className="text-body text-text dark:text-surface mt-2 font-medium">
                {entry.summary}
              </p>
              <ul className="mt-3 space-y-1.5">
                {entry.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="text-body text-text-muted dark:text-surface/60 flex gap-3 leading-relaxed"
                  >
                    <span className="text-accent mt-1.5 h-1 w-1 shrink-0 rounded-full bg-current" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>
    </SectionContainer>
  );
}
