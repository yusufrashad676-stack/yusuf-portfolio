"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Project } from "@/types";
import { cn } from "@/utils/cn";
import { Badge } from "@/components/ui/badge";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={project.links.caseStudy}
        className={cn(
          "group relative flex flex-col rounded-xl border p-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:p-8",
          "bg-surface dark:bg-surface-dark",
          project.level === 1
            ? "border-accent/30 hover:border-accent/60 md:p-10"
            : "border-border/60 hover:border-accent/30 dark:border-border-dark/60",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <p className="section-label">{project.name}</p>
              <Badge variant="accent" size="sm">
                L{project.level}
              </Badge>
            </div>

            <p
              className={cn(
                "text-text-muted dark:text-surface/60 mt-3 leading-relaxed",
                project.level === 1 ? "text-body-lg" : "text-body",
              )}
            >
              {project.summary}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-caption text-text-muted dark:text-surface/50 bg-border/50 dark:bg-border-dark/50 rounded-md px-2 py-0.5 font-mono"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="border-border/50 dark:border-border-dark/50 mt-5 flex items-center justify-between border-t pt-4">
          <div className="flex items-center gap-3">
            {project.year && (
              <span className="text-caption text-text-muted dark:text-surface/50 font-mono">
                {project.year}
              </span>
            )}
            {project.year && project.readingTime && (
              <span className="text-text-muted dark:text-surface/50">·</span>
            )}
            {project.readingTime && (
              <span className="text-caption text-text-muted dark:text-surface/50 font-mono">
                {project.readingTime}
              </span>
            )}
          </div>
          <span className="text-small text-accent font-mono transition-all duration-300 group-hover:translate-x-1">
            Read case study →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
