"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/section-container";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilter } from "@/components/projects/project-filter";
import { projects, allTags, projectLevelLabels } from "@/content/projects";
import type { ProjectTag } from "@/types";

export default function ProjectsPage() {
  const [activeTag, setActiveTag] = useState<ProjectTag | null>(null);

  const filtered = useMemo(() => {
    if (!activeTag) return projects;
    return projects.filter((p): p is (typeof projects)[number] => p.tags.includes(activeTag));
  }, [activeTag]);

  const levels = useMemo(() => {
    const grouped: Record<number, typeof projects> = { 1: [], 2: [], 3: [] };
    for (const p of filtered) {
      const list = grouped[p.level];
      if (list) list.push(p);
    }
    return grouped;
  }, [filtered]);

  return (
    <>
      <SectionContainer className="pt-16 pb-6 md:pt-24 md:pb-10">
        <div className="mx-auto max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="section-label"
          >
            Work
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-h1 text-text dark:text-surface mt-6 leading-[var(--text-h1-line-height)] font-medium tracking-[var(--text-h1-letter-spacing)]"
          >
            Case studies
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-body-lg text-text-muted dark:text-surface/60 mt-4 leading-relaxed"
          >
            Each case study follows how I actually work: observe the problem, think about the right
            system, then build it. Digital Wave CRM is the current flagship; more are published as
            their details are confirmed.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10"
        >
          <ProjectFilter tags={allTags} activeTag={activeTag} onSelect={setActiveTag} />
        </motion.div>
      </SectionContainer>

      <SectionContainer className="pb-16 md:pb-24">
        <div className="mx-auto flex max-w-2xl flex-col gap-16">
          {([1, 2, 3] as const).map((level) => {
            const levelProjects = levels[level]!;
            if (levelProjects.length === 0) return null;
            return (
              <div key={level}>
                <div className="mb-6 flex items-center gap-3">
                  <span className="text-caption bg-accent/10 text-accent rounded-md px-2 py-0.5 font-mono">
                    L{level}
                  </span>
                  <span className="text-caption text-text-muted dark:text-surface/50 font-mono tracking-wider uppercase">
                    {projectLevelLabels[level]}
                  </span>
                  <span className="bg-border dark:bg-border-dark h-px flex-1" />
                </div>
                <div className="flex flex-col gap-5">
                  {levelProjects.map((project, i) => (
                    <ProjectCard key={project.slug} project={project} index={i} />
                  ))}
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <p className="text-body text-text-muted dark:text-surface/60 text-center">
              No projects match the selected filter.
            </p>
          )}
        </div>
      </SectionContainer>
    </>
  );
}
