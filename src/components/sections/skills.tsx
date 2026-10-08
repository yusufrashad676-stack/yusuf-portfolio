"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";
import { cardStaggerContainer, cardItem } from "@/animations";
import { skillTierOrder, skillTierLabels, skillsByTier } from "@/content/skills";
import type { SkillTier } from "@/types";

const tierNotes: Record<SkillTier, string> = {
  professional: "Tools I reach for in professional work.",
  projects: "Technologies used in projects, alongside the stack above.",
  learning: "Areas I am actively experimenting with and learning.",
};

export function Skills() {
  return (
    <SectionContainer id="skills" className="py-14 md:py-20">
      <Reveal>
        <div className="mx-auto max-w-2xl">
          <p className="section-label" data-index="03">
            Skills & Technology
          </p>
          <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium">
            What I build with.
          </h2>
        </div>
      </Reveal>

      <motion.div
        variants={cardStaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto mt-10 max-w-4xl space-y-5 md:mt-14 md:space-y-6"
      >
        {skillTierOrder.map((tier) => (
          <motion.div
            key={tier}
            variants={cardItem}
            className="border-border/60 dark:border-border-dark/60 bg-surface dark:bg-surface-dark rounded-xl border p-6 md:p-8"
          >
            <h3 className="text-h4 text-text dark:text-surface font-medium">
              {skillTierLabels[tier]}
            </h3>
            <p className="text-caption text-text-muted dark:text-surface/50 mt-1 font-mono">
              {tierNotes[tier]}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {skillsByTier[tier].map((skill) => (
                <span
                  key={skill}
                  className="text-caption text-text-muted hover:text-accent hover:border-accent/30 dark:text-surface/60 dark:hover:text-surface bg-border/50 dark:bg-border-dark/50 rounded-md border border-transparent px-2.5 py-1 font-mono transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  );
}
