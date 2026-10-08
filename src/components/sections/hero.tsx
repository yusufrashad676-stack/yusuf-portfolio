"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { heroContainer, heroItem, heroItemFast, heroCta } from "@/animations";
import { EMAIL } from "@/content/site";
import { person } from "@/content/person";
import { cn } from "@/utils/cn";

export function Hero() {
  const spec: { label: string; value: string }[] = [
    {
      label: "education",
      value: `${person.education.program.replace(" (BSc)", "")} — ${person.education.institution} · expected ${person.education.expectedGraduation}`,
    },
    {
      label: "building",
      value: `${person.currentWork.organization} CRM — ${person.currentWork.role.toLowerCase()}, building with Khaled`,
    },
  ];

  return (
    <section className="bg-dot dark:bg-dot-dark relative flex min-h-svh items-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="from-accent/[0.03] dark:from-accent/[0.05] pointer-events-none absolute inset-0 bg-gradient-to-b via-transparent to-transparent"
      />

      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-16 md:px-8 lg:px-12"
      >
        <div className="max-w-3xl">
          <motion.p
            variants={heroItem}
            className="text-caption text-accent font-mono tracking-[0.2em] uppercase"
          >
            {person.name} — {person.professionalTitle} · {person.location}
          </motion.p>

          <motion.h1
            variants={heroItem}
            className="text-hero text-text dark:text-surface mt-6 leading-[var(--text-hero-line-height)] font-light tracking-[var(--text-hero-letter-spacing)]"
          >
            {person.tagline}
          </motion.h1>

          <motion.p
            variants={heroItemFast}
            className="text-body-lg text-text-muted dark:text-surface/60 mt-8 max-w-xl leading-relaxed"
          >
            {person.positioning}
          </motion.p>

          <motion.dl
            variants={heroItem}
            className="text-caption text-text-muted dark:text-surface/50 mt-10 grid gap-x-8 gap-y-2 font-mono sm:grid-cols-[auto_1fr] sm:gap-y-1.5"
          >
            {spec.map((row) => (
              <div key={row.label} className="col-span-2 flex gap-4 sm:col-span-1 sm:contents">
                <dt className="text-accent shrink-0 tracking-wider">{row.label}</dt>
                <dd className="leading-relaxed">{row.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          variants={heroCta}
          className="mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-center"
        >
          <Link
            href="/projects"
            className={cn(
              "group text-body inline-flex h-11 items-center gap-2 rounded-lg px-6 font-medium",
              "bg-text text-surface dark:bg-surface dark:text-text",
              "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
              "hover:bg-accent hover:text-text dark:hover:bg-accent dark:hover:text-text",
            )}
          >
            View My Work
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent("Let's work together")}`}
            className="text-small text-text-muted hover:text-accent dark:text-surface/50 dark:hover:text-accent font-mono tracking-wider transition-colors duration-300"
          >
            {EMAIL}
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-10 mx-auto hidden max-w-6xl px-6 md:block md:px-8 lg:px-12"
      >
        <span className="text-caption text-accent/70 font-mono tracking-[0.2em]">
          observe → think → build
        </span>
      </motion.div>
    </section>
  );
}
