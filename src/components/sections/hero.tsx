"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import Link from "next/link";
import { heroContainer, heroItem, heroItemFast, heroCta } from "@/animations";
import { siteConfig } from "@/constants";
import { cn } from "@/utils/cn";

export function Hero() {
  return (
    <section className="bg-dot dark:bg-dot-dark relative flex min-h-screen items-center justify-center overflow-hidden">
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
        className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 text-center md:px-8 lg:px-12"
      >
        <motion.h1
          variants={heroItem}
          className="text-display text-text dark:text-surface leading-[var(--text-display-line-height)] font-light tracking-[var(--text-display-letter-spacing)]"
        >
          {siteConfig.name}
        </motion.h1>

        <motion.span variants={heroItemFast} className="bg-accent/60 mt-8 block h-px w-24" />

        <motion.p
          variants={heroItemFast}
          className="text-body-lg text-text-muted dark:text-surface/60 mt-8 max-w-lg leading-relaxed"
        >
          Engineering systems that people depend on.
        </motion.p>

        <motion.div
          variants={heroCta}
          className="mt-14 flex flex-col items-center gap-4 sm:flex-row"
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
            View Selected Work
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <a
            href="mailto:hello@yusuf.dev?subject=Let's%20work%20together"
            className={cn(
              "group text-body inline-flex h-11 items-center gap-2 rounded-lg px-6 font-medium",
              "border-border dark:border-border-dark border",
              "text-text/70 dark:text-surface/70",
              "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
              "hover:border-accent/50 hover:text-accent",
            )}
          >
            <FileDown className="h-4 w-4" />
            Get in Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
