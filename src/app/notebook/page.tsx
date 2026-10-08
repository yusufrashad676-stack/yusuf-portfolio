"use client";

import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { SectionContainer } from "@/components/ui/section-container";
import { notebookEntries } from "@/content/notebook";

export default function NotebookPage() {
  if (notebookEntries.length === 0) {
    notFound();
  }

  return (
    <>
      <SectionContainer className="pt-16 pb-6 md:pt-24 md:pb-10">
        <div className="mx-auto max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="section-label"
          >
            Notebook
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-h1 text-text dark:text-surface mt-6 leading-[var(--text-h1-line-height)] font-medium tracking-[var(--text-h1-letter-spacing)]"
          >
            Engineering thoughts
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-body-lg text-text-muted dark:text-surface/60 mt-4 leading-relaxed"
          >
            Notes on architecture decisions, lessons learned, and how I think about building
            software.
          </motion.p>
        </div>
      </SectionContainer>

      <SectionContainer className="pb-16 md:pb-24">
        <div className="mx-auto flex max-w-2xl flex-col gap-8">
          {notebookEntries.map((entry, i) => (
            <motion.div
              key={entry.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={`/notebook/${entry.slug}`}
                className="border-border/60 hover:border-accent/30 dark:border-border-dark/60 bg-surface dark:bg-surface-dark group block rounded-xl border p-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <div className="flex items-center gap-3">
                  <span className="text-caption text-text-muted dark:text-surface/50 font-mono">
                    {entry.date}
                  </span>
                  <span className="text-text-muted dark:text-surface/50">·</span>
                  <span className="text-caption text-text-muted dark:text-surface/50 font-mono">
                    {entry.readingTime}
                  </span>
                </div>
                <h2 className="text-h3 text-text dark:text-surface mt-3 leading-[var(--text-h3-line-height)] font-medium tracking-[var(--text-h3-letter-spacing)]">
                  {entry.title}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-caption text-text-muted dark:text-surface/50 bg-border/50 dark:bg-border-dark/50 rounded-md px-2 py-0.5 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-body text-text-muted dark:text-surface/60 mt-3 leading-relaxed">
                  {(entry.content[0] ?? "").length > 200
                    ? (entry.content[0] ?? "").slice(
                        0,
                        (entry.content[0] ?? "").lastIndexOf(" ", 200),
                      ) + "…"
                    : (entry.content[0] ?? "")}
                </p>
                <span className="text-small text-accent mt-4 inline-block font-mono transition-transform duration-300 group-hover:translate-x-1">
                  Read note →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </SectionContainer>
    </>
  );
}
