"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";
import { cardStaggerContainer, cardItem } from "@/animations";
import { cn } from "@/utils/cn";

const principles = [
  {
    number: "01",
    title: "Build systems, not pages.",
    description:
      "Every feature is part of a larger architecture. I design for composability, resilience, and evolution — ensuring each component earns its place in the system.",
  },
  {
    number: "02",
    title: "Automate before it hurts.",
    description:
      "Repetition is a signal. I invest in tooling, pipelines, and automation early — so the team focuses on problems that require human judgment, not mechanical effort.",
  },
  {
    number: "03",
    title: "Measure before you decide.",
    description:
      "Opinions are cheap. Data reveals truth. I build observability into everything I ship, so decisions are grounded in evidence of what actually happens.",
  },
  {
    number: "04",
    title: "Clarity over cleverness.",
    description:
      "Code that is easy to read and change outlasts code that is impressive but opaque. I optimise for the next engineer who touches this system.",
  },
  {
    number: "05",
    title: "Software serves outcomes.",
    description:
      "Technology is a means, not an end. Every decision is measured against the business outcome it enables. Elegant code solving the wrong problem is still the wrong solution.",
  },
];

export function Principles() {
  return (
    <SectionContainer id="principles" className="py-20 md:py-28">
      <Reveal>
        <div className="mx-auto max-w-2xl">
          <p className="section-label">Engineering Principles</p>
          <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium">
            How I approach the work.
          </h2>
        </div>
      </Reveal>

      <motion.div
        variants={cardStaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto mt-16 grid max-w-4xl gap-5 md:grid-cols-2"
      >
        {principles.map((principle, index) => (
          <motion.div
            key={principle.number}
            variants={cardItem}
            className={cn(
              "group relative rounded-xl border p-6 md:p-8",
              "bg-surface dark:bg-surface-dark",
              "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              principle.number === "05"
                ? "border-l-accent/50 border-accent/20 md:col-span-2"
                : "border-border/60 hover:border-accent/30 dark:border-border-dark/60",
              index === 0 ? "border-accent/20" : "",
            )}
          >
            <span className="text-caption text-accent font-mono tracking-wider">
              {principle.number}
            </span>
            <h3 className="text-h4 text-text dark:text-surface mt-3 font-medium">
              {principle.title}
            </h3>
            <p className="text-body text-text-muted dark:text-surface/60 mt-3 leading-relaxed">
              {principle.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  );
}
