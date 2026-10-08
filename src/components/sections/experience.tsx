"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";
import { Badge } from "@/components/ui/badge";
import { cardStaggerContainer, cardItem } from "@/animations";
import { person } from "@/content/person";

export function Experience() {
  return (
    <SectionContainer id="experience" className="py-14 md:py-20">
      <Reveal>
        <div className="mx-auto max-w-4xl">
          <p className="section-label" data-index="04">
            Experience
          </p>
          <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium">
            What I have actually done.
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
        {person.experience.map((job) => (
          <motion.div
            key={job.organization}
            variants={cardItem}
            className="border-accent/20 border-l-accent/60 dark:border-border-dark/60 dark:border-l-accent/60 bg-surface dark:bg-surface-dark rounded-r-xl border border-l-2 p-6 md:p-8"
          >
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-h4 text-text dark:text-surface font-medium">{job.role}</h3>
              <span className="text-body text-text-muted dark:text-surface/60">·</span>
              <span className="text-body text-text dark:text-surface">{job.organization}</span>
              <Badge variant="accent" size="sm">
                {job.status}
              </Badge>
            </div>
            <p className="text-body text-text-muted dark:text-surface/60 mt-4 leading-relaxed">
              {job.summary}
            </p>
            <ul className="mt-5 space-y-2.5">
              {job.highlights.map((h) => (
                <li
                  key={h}
                  className="text-body text-text-muted dark:text-surface/60 flex gap-3 leading-relaxed"
                >
                  <span className="bg-accent/70 mt-2 h-1 w-1 shrink-0 rounded-full" />
                  {h}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  );
}
