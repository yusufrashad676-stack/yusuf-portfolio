"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";
import { cardStaggerContainer, cardItem } from "@/animations";

const metrics = [
  { label: "Projects Built", value: "7", max: 12 },
  { label: "Production Systems", value: "3", max: 6 },
  { label: "Technologies", value: "12", max: 20 },
  { label: "Years Building", value: "8", max: 12 },
];

const systemIndicators = [
  { label: "Frontend", value: "TypeScript, React, Next.js" },
  { label: "Backend", value: "Python, Go, Node.js" },
  { label: "Infrastructure", value: "AWS, Docker, GitHub Actions" },
  { label: "AI / ML", value: "LLMs, RAG, Vector Search" },
];

export function Dashboard() {
  return (
    <SectionContainer id="dashboard" className="py-20 md:py-28">
      <Reveal>
        <div className="mx-auto max-w-2xl">
          <p className="section-label">Engineering Dashboard</p>
          <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium">
            A snapshot of the work
          </h2>
        </div>
      </Reveal>

      <motion.div
        variants={cardStaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto mt-16 grid max-w-2xl grid-cols-2 gap-5 md:grid-cols-4"
      >
        {metrics.map((metric) => {
          const pct = (parseInt(metric.value) / metric.max) * 100;
          return (
            <motion.div
              key={metric.label}
              variants={cardItem}
              className="border-border/60 bg-surface dark:border-border-dark/60 dark:bg-surface-dark flex flex-col rounded-xl border p-6"
            >
              <span className="text-display text-accent font-mono text-3xl leading-none font-light md:text-4xl">
                {metric.value}
              </span>
              <span className="text-caption text-text-muted dark:text-surface/50 mt-1 font-mono tracking-wider uppercase">
                {metric.label}
              </span>
              <span className="bg-surface-elevated dark:bg-surface-elevated-dark mt-4 h-1 w-full rounded-full">
                <span
                  className="bg-accent/60 block h-1 rounded-full transition-all"
                  style={{ width: `${pct}%` }}
                />
              </span>
            </motion.div>
          );
        })}
      </motion.div>

      <Reveal delay={0.15}>
        <div className="border-border/60 bg-surface dark:border-border-dark/60 dark:bg-surface-dark mx-auto mt-12 max-w-2xl rounded-xl border">
          <div className="border-border/50 dark:border-border-dark/50 border-b px-6 py-3">
            <span className="text-caption text-text-muted dark:text-surface/40 font-mono tracking-wider uppercase">
              System Architecture
            </span>
          </div>
          <div className="divide-border/50 dark:divide-border-dark/50 divide-y">
            {systemIndicators.map((item) => (
              <div key={item.label} className="flex items-center justify-between px-6 py-3">
                <div className="flex items-center gap-3">
                  <span className="bg-accent/70 h-1.5 w-1.5 rounded-full" />
                  <span className="text-small text-text-muted dark:text-surface/50 font-mono">
                    {item.label}
                  </span>
                </div>
                <span className="text-small text-text dark:text-surface">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
