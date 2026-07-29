"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/section-container";
import { EMAIL } from "@/constants";
import { cn } from "@/utils/cn";

const openings = [
  {
    title: "Senior Engineering Roles",
    description: "Staff+ positions where I can lead architecture and mentor engineers.",
  },
  {
    title: "Product Engineering",
    description: "Building systems that users depend on — from design through deployment.",
  },
  {
    title: "AI Systems",
    description: "Production AI applications, LLM pipelines, and intelligent automation.",
  },
  {
    title: "Technical Consulting",
    description: "Architecture reviews, technical strategy, and implementation planning.",
  },
  {
    title: "Architecture Reviews",
    description: "System design evaluation, performance analysis, and risk assessment.",
  },
  {
    title: "Remote Collaboration",
    description: "Distributed teams, async communication, and remote engineering culture.",
  },
];

export default function DeskPage() {
  return (
    <SectionContainer className="pt-24 pb-24 md:pt-28 md:pb-32">
      <div className="mx-auto max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-label"
        >
          Open Desk
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-h1 text-text dark:text-surface mt-6 leading-[var(--text-h1-line-height)] font-medium tracking-[var(--text-h1-letter-spacing)]"
        >
          Let&apos;s work together
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-body-lg text-text-muted dark:text-surface/60 mt-4 leading-relaxed"
        >
          I am open to engineering roles, consulting engagements, and architecture collaborations.
          If the work is meaningful and the team is exceptional, I am interested.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 space-y-3"
        >
          {openings.map((item) => (
            <div
              key={item.title}
              className="border-border/60 hover:border-accent/30 dark:border-border-dark/60 flex items-start justify-between gap-4 rounded-xl border p-5 transition-colors duration-300"
            >
              <div>
                <h2 className="text-h4 text-text dark:text-surface font-medium">{item.title}</h2>
                <p className="text-body text-text-muted dark:text-surface/60 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="bg-accent/10 mt-1 h-2 w-2 shrink-0 rounded-full" />
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="border-border/60 dark:border-border-dark/60 mt-12 rounded-xl border p-6 text-center"
        >
          <p className="text-body text-text-muted dark:text-surface/60 leading-relaxed">
            If any of these match what you are looking for, send me an email.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className={cn(
              "mt-4 inline-flex h-11 items-center gap-2 rounded-lg px-6 text-sm font-medium",
              "bg-text text-surface dark:bg-surface dark:text-text",
              "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
              "hover:bg-accent hover:text-text dark:hover:bg-accent dark:hover:text-text",
            )}
          >
            Send an email
          </a>
          <p className="text-caption text-text-muted dark:text-surface/40 mt-3 font-mono">
            {EMAIL}
          </p>
        </motion.div>
      </div>
    </SectionContainer>
  );
}
