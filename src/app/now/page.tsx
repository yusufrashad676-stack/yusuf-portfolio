"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/section-container";
import { now } from "@/constants/now";

export default function NowPage() {
  return (
    <SectionContainer className="pt-24 pb-24 md:pt-28 md:pb-32">
      <div className="mx-auto max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-label"
        >
          Now
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-h1 text-text dark:text-surface mt-6 leading-[var(--text-h1-line-height)] font-medium tracking-[var(--text-h1-letter-spacing)]"
        >
          Current focus
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-body-lg text-text-muted dark:text-surface/60 mt-4 leading-relaxed"
        >
          What I am focused on right now.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 space-y-10"
        >
          <section>
            <h2 className="text-h3 text-text dark:text-surface font-medium">Focus</h2>
            <p className="text-body-lg text-text-muted dark:text-surface/60 mt-3 leading-relaxed">
              {now.focus}
            </p>
          </section>

          {now.research.length > 0 && (
            <section>
              <h2 className="text-h3 text-text dark:text-surface font-medium">Research</h2>
              <ul className="text-body-lg text-text-muted dark:text-surface/60 mt-3 space-y-2 leading-relaxed">
                {now.research.map((r, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-accent mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                    {r}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {now.learning.length > 0 && (
            <section>
              <h2 className="text-h3 text-text dark:text-surface font-medium">Learning</h2>
              <ul className="text-body-lg text-text-muted dark:text-surface/60 mt-3 space-y-2 leading-relaxed">
                {now.learning.map((l, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-accent mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                    {l}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {now.reading.length > 0 && (
            <section>
              <h2 className="text-h3 text-text dark:text-surface font-medium">Reading</h2>
              <ul className="text-body-lg text-text-muted dark:text-surface/60 mt-3 space-y-2 leading-relaxed">
                {now.reading.map((b, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-accent mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                    {b}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {now.experiments.length > 0 && (
            <section>
              <h2 className="text-h3 text-text dark:text-surface font-medium">Experiments</h2>
              <ul className="text-body-lg text-text-muted dark:text-surface/60 mt-3 space-y-2 leading-relaxed">
                {now.experiments.map((e, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-accent mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                    {e}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </motion.div>
      </div>
    </SectionContainer>
  );
}
