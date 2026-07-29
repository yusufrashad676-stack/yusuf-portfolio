"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionContainer } from "@/components/ui/section-container";
import { ReadingProgress } from "@/components/projects/reading-progress";
import type { NotebookEntry } from "@/types";

type Props = { entry: NotebookEntry };

export function NotebookContent({ entry }: Props) {
  return (
    <>
      <ReadingProgress />
      <SectionContainer className="pt-20 pb-24 md:pt-24 md:pb-32">
        <div className="mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              href="/notebook"
              className="text-small text-text-muted dark:text-surface/50 hover:text-text dark:hover:text-surface mb-8 inline-flex items-center gap-2 font-mono transition-colors"
            >
              <ArrowLeft className="h-3 w-3" />
              Back to Notebook
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3">
              <span className="text-caption text-text-muted dark:text-surface/40 font-mono">
                {entry.date}
              </span>
              <span className="text-text-muted dark:text-surface/30">·</span>
              <span className="text-caption text-text-muted dark:text-surface/40 font-mono">
                {entry.readingTime}
              </span>
            </div>

            <h1 className="text-h1 text-text dark:text-surface mt-4 leading-[var(--text-h1-line-height)] font-medium tracking-[var(--text-h1-letter-spacing)]">
              {entry.title}
            </h1>

            <div className="mt-4 flex flex-wrap gap-2">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-caption text-text-muted dark:text-surface/50 bg-border/50 dark:bg-border-dark/50 rounded-md px-2 py-0.5 font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="text-body-lg text-text-muted dark:text-surface/60 mt-8 space-y-5 leading-relaxed">
              {entry.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </SectionContainer>
    </>
  );
}
