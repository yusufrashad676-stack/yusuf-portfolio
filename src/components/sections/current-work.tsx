"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";
import { Badge } from "@/components/ui/badge";
import { cardStaggerContainer, cardItem } from "@/animations";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/utils/cn";

const projects = [
  {
    name: "Digital Wave CRM",
    status: "Active Development",
    progress: "Phase 3 of 4",
    milestone: "Multi-tenant RBAC",
    description:
      "A CRM serving 12,000+ users with role-based access control, real-time collaboration, and AI-assisted pipeline management. Used daily by a growing sales organization.",
    tech: ["React", "Node.js", "PostgreSQL", "WebSocket"],
  },
  {
    name: "Developer Experience Platform",
    status: "Beta Testing",
    progress: "User Acceptance",
    milestone: "Onboarding flow completion",
    description:
      "Internal platform unifying deployment, monitoring, and collaboration tooling across engineering teams — reducing context switching and deployment friction.",
    tech: ["Next.js", "Go", "Docker", "GitHub Actions"],
  },
  {
    name: "Real-time Analytics Pipeline",
    status: "Design Phase",
    progress: "Architecture Review",
    milestone: "Data model finalization",
    description:
      "Event processing system designed for sub-100ms query latency across streaming event data. Built for internal product analytics use cases.",
    tech: ["TypeScript", "Kafka", "ClickHouse", "Rust"],
  },
];

export function CurrentWork() {
  return (
    <SectionContainer id="work" className="py-20 md:py-28">
      <Reveal>
        <div className="mx-auto max-w-2xl">
          <p className="section-label">Currently Building</p>
          <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium">
            What I am building now.
          </h2>
          <p className="text-body-lg text-text-muted dark:text-surface/60 mt-4 leading-relaxed">
            Projects in various stages — from design through production.
          </p>
        </div>
      </Reveal>

      <motion.div
        variants={cardStaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto mt-16 grid max-w-4xl gap-6"
      >
        {projects.map((project) => (
          <motion.div
            key={project.name}
            variants={cardItem}
            className="group border-border/60 bg-surface hover:border-accent/30 dark:border-border-dark/60 dark:bg-surface-dark rounded-xl border p-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-sm"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-h4 text-text dark:text-surface font-medium">
                    {project.name}
                  </h3>
                  <Badge variant="accent" size="sm">
                    {project.status}
                  </Badge>
                </div>
                <p className="text-body text-text-muted dark:text-surface/60 mt-3 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-2 text-right">
                <div>
                  <span className="text-caption text-text-muted dark:text-surface/40 font-mono tracking-wider uppercase">
                    Progress
                  </span>
                  <p className="text-small text-text dark:text-surface font-mono">
                    {project.progress}
                  </p>
                </div>
                <div>
                  <span className="text-caption text-text-muted dark:text-surface/40 font-mono tracking-wider uppercase">
                    Current
                  </span>
                  <p className="text-small text-text dark:text-surface font-mono">
                    {project.milestone}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-border/50 dark:border-border-dark/50 mt-4 flex flex-wrap gap-2 border-t pt-4">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="bg-surface-elevated text-caption text-text-muted dark:bg-surface-elevated-dark dark:text-surface/50 rounded-md px-2 py-0.5 font-mono"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <Reveal delay={0.3}>
        <div className="mt-16 text-center">
          <Link
            href="/projects"
            className={cn(
              "group text-body inline-flex h-11 items-center gap-2 rounded-lg px-6 font-medium",
              "border-border dark:border-border-dark border",
              "text-text/70 dark:text-surface/70",
              "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
              "hover:border-accent/50 hover:text-accent",
            )}
          >
            View all case studies
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
