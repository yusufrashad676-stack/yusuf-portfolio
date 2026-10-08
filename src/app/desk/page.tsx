"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/section-container";
import { EMAIL, CV } from "@/content/site";
import { person } from "@/content/person";
import { Download, Send } from "lucide-react";
import { cn } from "@/utils/cn";

const opportunities = [
  "Full-time engineering roles",
  "Internships and junior / early-career opportunities",
  "Remote, hybrid, or on-site work",
  "Startup environments",
  "Selected freelance projects",
];

export default function DeskPage() {
  return (
    <SectionContainer className="pt-16 pb-20 md:pt-24 md:pb-24">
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
          {person.availability}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 space-y-3"
        >
          {person.targetRoles.map((role) => (
            <div
              key={role}
              className="border-border/60 hover:border-accent/30 dark:border-border-dark/60 flex items-start justify-between gap-4 rounded-xl border p-5 transition-colors duration-300"
            >
              <p className="text-body text-text dark:text-surface leading-relaxed">{role}</p>
              <span className="bg-accent/10 mt-1 h-2 w-2 shrink-0 rounded-full" />
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="border-border/60 dark:border-border-dark/60 mt-12 rounded-xl border p-6"
        >
          <h2 className="text-h4 text-text dark:text-surface font-medium">Ways to work</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {opportunities.map((o) => (
              <li
                key={o}
                className="text-body text-text-muted dark:text-surface/60 flex items-start gap-3 leading-relaxed"
              >
                <span className="bg-accent/70 mt-2 h-1 w-1 shrink-0 rounded-full" />
                {o}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="border-border/60 dark:border-border-dark/60 mt-12 rounded-xl border p-6 text-center"
        >
          <p className="text-body text-text-muted dark:text-surface/60 leading-relaxed">
            If any of this matches what you are looking for, send me an email.
          </p>
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent("Let's work together")}`}
            className={cn(
              "mt-4 inline-flex h-11 items-center gap-2 rounded-lg px-6 text-sm font-medium",
              "bg-text text-surface dark:bg-surface dark:text-text",
              "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
              "hover:bg-accent hover:text-text dark:hover:bg-accent dark:hover:text-text",
            )}
          >
            <Send className="h-4 w-4" />
            Send an email
          </a>
          <p className="text-caption text-text-muted dark:text-surface/50 mt-3 font-mono">
            {EMAIL}
          </p>

          {CV.path && (
            <a
              href={CV.path}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "border-border mt-4 inline-flex h-11 items-center gap-2 rounded-lg border px-6 text-sm font-medium",
                "text-text/70 dark:text-surface/70",
                "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                "hover:border-accent/50 hover:text-accent",
              )}
            >
              <Download className="h-4 w-4" />
              Download my CV
            </a>
          )}
        </motion.div>
      </div>
    </SectionContainer>
  );
}
