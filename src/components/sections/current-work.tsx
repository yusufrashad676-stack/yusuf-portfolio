"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";
import { Badge } from "@/components/ui/badge";
import { cardStaggerContainer, cardItem } from "@/animations";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { person } from "@/content/person";

export function CurrentWork() {
  const work = person.currentWork;
  return (
    <SectionContainer id="work" className="py-14 md:py-20">
      <Reveal>
        <div className="mx-auto max-w-2xl">
          <p className="section-label" data-index="06">
            Currently Building
          </p>
          <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium">
            What I am building now.
          </h2>
        </div>
      </Reveal>

      <motion.div
        variants={cardStaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto mt-10 max-w-4xl md:mt-14"
      >
        <motion.div
          variants={cardItem}
          className="group border-border/60 hover:border-accent/30 dark:border-border-dark/60 bg-surface dark:bg-surface-dark rounded-xl border p-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:p-8"
        >
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-h4 text-text dark:text-surface font-medium">{work.organization}</h3>
            <Badge variant="accent" size="sm">
              {work.status}
            </Badge>
          </div>
          <p className="text-body text-text-muted dark:text-surface/60 mt-3 max-w-2xl leading-relaxed">
            {work.summary}
          </p>
          <div className="border-border/50 dark:border-border-dark/50 mt-6 flex flex-wrap gap-3 border-t pt-6">
            <Link
              href="/projects/digital-wave-crm"
              className="text-small text-accent inline-flex items-center gap-1.5 font-mono transition-transform duration-300 group-hover:translate-x-1 hover:translate-x-1"
            >
              Read the case study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>
      </motion.div>

      <Reveal delay={0.3}>
        <div className="mt-10 text-center md:mt-14">
          <Link
            href="/now"
            className={cn(
              "group text-body inline-flex h-11 items-center gap-2 rounded-lg px-6 font-medium",
              "border-border dark:border-border-dark border",
              "text-text/70 dark:text-surface/70",
              "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
              "hover:border-accent/50 hover:text-accent",
            )}
          >
            See what I&apos;m focused on right now
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
