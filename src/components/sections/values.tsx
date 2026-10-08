"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";
import { cardStaggerContainer, cardItem } from "@/animations";
import { person } from "@/content/person";
import { cn } from "@/utils/cn";

const valueSummaries: Record<string, string> = {
  Simplicity: "Keep systems as simple as they can be and still solve the problem.",
  Honesty: "Be honest about what I know, what I don't, and what I can promise.",
  Reliability: "Software should do what it was built to do — and keep doing it.",
  Craftsmanship: "Care about the details: clear code, considered design, well-built products.",
  Growth: "Learn by building, experimenting, and turning ideas into working products.",
  Collaboration: "Build with others — good products are a team effort.",
};

const groups = [
  { title: "How I think as an engineer", items: person.howHeThinks },
  { title: "What motivates me", items: person.motivates },
  { title: "Problems I enjoy solving", items: person.enjoys },
  { title: "Working style", items: person.workingStyle },
];

export function Values() {
  return (
    <SectionContainer id="values" className="py-14 md:py-20">
      <Reveal>
        <div className="mx-auto max-w-2xl">
          <p className="section-label" data-index="02">
            How I Work
          </p>
          <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium">
            How I approach the work.
          </h2>
          <p className="text-body-lg text-text-muted dark:text-surface/60 mt-4 leading-relaxed">
            The values that guide my engineering, and how I think, learn, and collaborate.
          </p>
        </div>
      </Reveal>

      <motion.div
        variants={cardStaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto mt-10 grid max-w-4xl gap-4 md:mt-14 md:grid-cols-2 md:gap-5"
      >
        {person.values.map((value, index) => (
          <motion.div
            key={value}
            variants={cardItem}
            className={cn(
              "group relative rounded-xl border p-6 md:p-8",
              "bg-surface dark:bg-surface-dark",
              "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              "border-border/60 hover:border-accent/30 dark:border-border-dark/60",
              index === 0 ? "border-accent/20" : "",
            )}
          >
            <span className="text-caption text-accent font-mono tracking-wider">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-h4 text-text dark:text-surface mt-3 font-medium">{value}</h3>
            <p className="text-body text-text-muted dark:text-surface/60 mt-3 leading-relaxed">
              {valueSummaries[value]}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        variants={cardStaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto mt-6 grid max-w-4xl gap-4 md:grid-cols-2 md:gap-5"
      >
        {groups.map((group) => (
          <motion.div
            key={group.title}
            variants={cardItem}
            className="border-border/60 dark:border-border-dark/60 bg-surface dark:bg-surface-dark rounded-xl border p-6 md:p-8"
          >
            <h3 className="text-caption text-text-muted dark:text-surface/50 font-medium tracking-wider uppercase">
              {group.title}
            </h3>
            <ul className="mt-4 space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="text-body text-text dark:text-surface/80 flex items-center gap-3"
                >
                  <span className="bg-accent/60 h-1 w-1 shrink-0 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>

      <Reveal delay={0.2}>
        <div className="mx-auto mt-6 max-w-4xl">
          <p className="text-small text-text-muted dark:text-surface/50 leading-relaxed">
            Beyond code I care about: {person.outsideCode}
          </p>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
