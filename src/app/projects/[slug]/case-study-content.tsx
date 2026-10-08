"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import type { Project } from "@/types";
import { SectionContainer } from "@/components/ui/section-container";
import { Badge } from "@/components/ui/badge";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { ReadingProgress } from "@/components/projects/reading-progress";
import { StickyNav } from "@/components/projects/sticky-nav";

type Props = { project: Project };

function sectionIdList(project: Project) {
  const entries: { id: string; label: string }[] = [];
  const add = (id: string, label: string, has: boolean) => {
    if (has) entries.push({ id, label });
  };
  add("summary", "Summary", !!project.executiveSummary?.length);
  add("problem", "Problem", !!project.problem?.length);
  add("technology", "Technology", !!project.tech?.length);
  add("features", "Features", !!project.features?.length);
  add("research", "Research", !!project.research?.length);
  add("decisions", "Decisions", !!project.engineeringDecisions?.length);
  add("architecture", "Architecture", !!project.architecture?.length);
  add("timeline", "Timeline", !!project.timeline?.length);
  add("challenges", "Challenges", !!project.challenges?.length);
  add("results", "Results", !!project.results?.length);
  add("hindsight", "Hindsight", !!project.hindsight?.length);
  add("lessons", "Lessons", !!project.lessons?.length);
  add("constraints", "Constraints", !!project.constraints);
  add("failures", "What Did Not Work", !!project.failureAnalysis?.length);
  add("design", "Design Decisions", !!project.designDecisions?.length);
  add("evolution", "Evolution", !!project.evolution?.length);
  return entries;
}

export function CaseStudyContent({ project }: Props) {
  const sections = sectionIdList(project);
  const hasDetailedContent = sections.length > 0;

  const meta: { label: string; value: string }[] = [];
  if (project.year) meta.push({ label: "year", value: project.year });
  if (project.readingTime) meta.push({ label: "read", value: project.readingTime });
  if (project.role) meta.push({ label: "role", value: project.role });

  return (
    <>
      <ReadingProgress />
      <SectionContainer className="pt-20 pb-8 md:pt-24 md:pb-12">
        <div className="mx-auto flex max-w-6xl items-start gap-12">
          <div className="min-w-0 flex-1">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href="/projects"
                className="text-small text-text-muted dark:text-surface/50 hover:text-text dark:hover:text-surface mb-8 inline-flex items-center gap-2 font-mono transition-colors"
              >
                <ArrowLeft className="h-3 w-3" />
                Back to Work
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="section-label">{project.name}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Badge variant="accent" size="sm">
                  L{project.level}
                </Badge>
                {meta.map((m, i) => (
                  <span key={m.label} className="flex items-center gap-3">
                    {i > 0 && <span className="text-text-muted dark:text-surface/50">·</span>}
                    <span className="text-caption text-text-muted dark:text-surface/50 font-mono">
                      {m.value}
                    </span>
                  </span>
                ))}
              </div>

              <h1 className="text-h1 text-text dark:text-surface mt-6 leading-[var(--text-h1-line-height)] font-medium tracking-[var(--text-h1-letter-spacing)]">
                {project.name}
              </h1>

              <p className="text-body-lg text-text-muted dark:text-surface/60 mt-6 max-w-2xl leading-relaxed">
                {project.summary}
              </p>
            </motion.div>
          </div>
        </div>
      </SectionContainer>

      <div className="mx-auto flex max-w-6xl gap-12 px-6 md:px-8 lg:px-12">
        <StickyNav sections={sections} />
        <div className="min-w-0 flex-1 pb-16 md:pb-32">
          <div className="mx-auto max-w-2xl">
            {!hasDetailedContent && (
              <section className="border-border/60 dark:border-border-dark/60 bg-surface/50 dark:bg-surface-dark/50 rounded-xl border p-6">
                <div className="flex items-start gap-3">
                  <FileText className="text-accent mt-1 h-4 w-4 shrink-0" />
                  <div>
                    <h2 className="text-h4 text-text dark:text-surface font-medium">
                      Case study details pending
                    </h2>
                    <p className="text-body text-text-muted dark:text-surface/60 mt-2 leading-relaxed">
                      The verified engineering details for this project are being finalised and will
                      be published here once confirmed. If you have a question about this project,
                      email me directly.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {project.executiveSummary && project.executiveSummary.length > 0 && (
              <section id="summary" className="scroll-mt-24">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  Executive Summary
                </h2>
                <div className="text-body-lg text-text-muted dark:text-surface/60 mt-6 space-y-4 leading-relaxed">
                  {project.executiveSummary.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            )}

            {project.problem && project.problem.length > 0 && (
              <section id="problem" className="mt-10 scroll-mt-24 md:mt-16">
                <p className="text-caption text-accent mb-3 font-mono tracking-[0.2em] uppercase">
                  Observe
                </p>
                <h2 className="text-h2 text-text dark:text-surface leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  The Problem
                </h2>
                <div className="text-body-lg text-text-muted dark:text-surface/60 mt-6 space-y-4 leading-relaxed">
                  {project.problem.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            )}

            {project.tech && project.tech.length > 0 && (
              <section id="technology" className="mt-10 scroll-mt-24 md:mt-16">
                <p className="text-caption text-accent mb-3 font-mono tracking-[0.2em] uppercase">
                  Build
                </p>
                <h2 className="text-h2 text-text dark:text-surface leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  Technology
                </h2>
                <div className="border-border/60 dark:border-border-dark/60 bg-surface dark:bg-surface-dark mt-6 rounded-xl border p-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-caption text-text-muted dark:text-surface/60 bg-border/50 dark:bg-border-dark/50 rounded-md px-2.5 py-1 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {project.features && project.features.length > 0 && (
              <section id="features" className="mt-10 scroll-mt-24 md:mt-16">
                <p className="text-caption text-accent mb-3 font-mono tracking-[0.2em] uppercase">
                  Think
                </p>
                <h2 className="text-h2 text-text dark:text-surface leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  What It Covers
                </h2>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-body text-text-muted dark:text-surface/60 flex items-start gap-3 leading-relaxed"
                    >
                      <span className="bg-accent/70 mt-2 h-1 w-1 shrink-0 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.research && project.research.length > 0 && (
              <section id="research" className="mt-10 scroll-mt-24 md:mt-16">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  Research
                </h2>
                <div className="text-body-lg text-text-muted dark:text-surface/60 mt-6 space-y-4 leading-relaxed">
                  {project.research.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            )}

            {project.engineeringDecisions && project.engineeringDecisions.length > 0 && (
              <section id="decisions" className="mt-10 scroll-mt-24 md:mt-16">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  Engineering Decisions
                </h2>
                <div className="mt-6 space-y-6">
                  {project.engineeringDecisions.map((d, i) => (
                    <div
                      key={i}
                      className="border-border/60 dark:border-border-dark/60 bg-surface dark:bg-surface-dark rounded-xl border p-6"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-caption text-accent mt-0.5 shrink-0 font-mono">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="text-h4 text-text dark:text-surface font-medium">
                            {d.decision}
                          </h3>
                          <p className="text-body text-text-muted dark:text-surface/60 mt-2 leading-relaxed">
                            {d.rationale}
                          </p>
                          {d.alternatives && d.alternatives.length > 0 && (
                            <div className="mt-3 flex items-center gap-2">
                              <span className="text-caption text-text-muted dark:text-surface/50 font-mono tracking-wider uppercase">
                                Alternatives considered:
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {d.alternatives.map((alt) => (
                                  <span
                                    key={alt}
                                    className="text-caption text-text-muted dark:text-surface/50 bg-border/50 dark:bg-border-dark/50 rounded-md px-2 py-0.5 font-mono"
                                  >
                                    {alt}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {project.architecture && project.architecture.length > 0 && (
              <section id="architecture" className="mt-10 scroll-mt-24 md:mt-16">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  Architecture
                </h2>
                <div className="mt-6">
                  <ArchitectureDiagram layers={project.architecture} />
                </div>
              </section>
            )}

            {project.timeline && project.timeline.length > 0 && (
              <section id="timeline" className="mt-10 scroll-mt-24 md:mt-16">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  Development Timeline
                </h2>
                <div className="mt-6 space-y-6">
                  {project.timeline.map((t, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <span className="bg-accent/70 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" />
                        {i < project.timeline!.length - 1 && (
                          <span className="bg-border dark:bg-border-dark mt-1.5 h-full w-px" />
                        )}
                      </div>
                      <div className="pb-6">
                        <div className="flex items-center gap-3">
                          <span className="text-small text-accent font-mono">{t.date}</span>
                          <span className="text-text text-small dark:text-surface font-medium">
                            {t.milestone}
                          </span>
                        </div>
                        <p className="text-body text-text-muted dark:text-surface/60 mt-1 leading-relaxed">
                          {t.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {project.challenges && project.challenges.length > 0 && (
              <section id="challenges" className="mt-10 scroll-mt-24 md:mt-16">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  Challenges
                </h2>
                <div className="mt-6 space-y-6">
                  {project.challenges.map((c, i) => (
                    <div
                      key={i}
                      className="border-l-accent/50 border-border/60 dark:border-border-dark/60 bg-surface/50 dark:bg-surface-dark/50 rounded-r-xl border border-l-2 p-6"
                    >
                      <h3 className="text-h4 text-text dark:text-surface font-medium">{c.title}</h3>
                      <p className="text-body text-text-muted dark:text-surface/60 mt-3 leading-relaxed">
                        {c.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {project.results && project.results.length > 0 && (
              <section id="results" className="mt-10 scroll-mt-24 md:mt-16">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  Results
                </h2>
                <div className="text-body-lg text-text-muted dark:text-surface/60 mt-6 space-y-3 leading-relaxed">
                  {project.results.map((r, i) => (
                    <p key={i}>{r}</p>
                  ))}
                </div>
              </section>
            )}

            {project.hindsight && project.hindsight.length > 0 && (
              <section id="hindsight" className="mt-10 scroll-mt-24 md:mt-16">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  What I Would Build Differently Today
                </h2>
                <div className="text-body-lg text-text-muted dark:text-surface/60 mt-6 space-y-4 leading-relaxed">
                  {project.hindsight.map((h, i) => (
                    <p key={i}>{h}</p>
                  ))}
                </div>
              </section>
            )}

            {project.lessons && project.lessons.length > 0 && (
              <section id="lessons" className="mt-10 scroll-mt-24 md:mt-16">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  Lessons Learned
                </h2>
                <div className="mt-6 space-y-4">
                  {project.lessons.map((l, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="text-caption text-accent mt-0.5 font-mono">→</span>
                      <p className="text-body text-text-muted dark:text-surface/60 leading-relaxed">
                        {l}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {project.constraints && (
              <section id="constraints" className="mt-10 scroll-mt-24 md:mt-16">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  Constraints
                </h2>
                <div className="mt-6 space-y-5">
                  {project.constraints.timeline && (
                    <div className="flex gap-3">
                      <span className="text-caption text-accent mt-0.5 shrink-0 font-mono">
                        Timeline
                      </span>
                      <p className="text-body text-text-muted dark:text-surface/60 leading-relaxed">
                        {project.constraints.timeline}
                      </p>
                    </div>
                  )}
                  {project.constraints.teamSize && (
                    <div className="flex gap-3">
                      <span className="text-caption text-accent mt-0.5 shrink-0 font-mono">
                        Team
                      </span>
                      <p className="text-body text-text-muted dark:text-surface/60 leading-relaxed">
                        {project.constraints.teamSize}
                      </p>
                    </div>
                  )}
                  {project.constraints.technicalLimitations && (
                    <div>
                      <span className="text-caption text-accent font-mono">
                        Technical Limitations
                      </span>
                      <ul className="mt-2 space-y-2">
                        {project.constraints.technicalLimitations.map((l, i) => (
                          <li
                            key={i}
                            className="text-body text-text-muted dark:text-surface/60 flex gap-3 leading-relaxed"
                          >
                            <span className="text-accent/70 mt-2 h-1 w-1 shrink-0 rounded-full bg-current" />
                            {l}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {project.constraints.businessLimitations && (
                    <div>
                      <span className="text-caption text-accent font-mono">
                        Business Constraints
                      </span>
                      <ul className="mt-2 space-y-2">
                        {project.constraints.businessLimitations.map((l, i) => (
                          <li
                            key={i}
                            className="text-body text-text-muted dark:text-surface/60 flex gap-3 leading-relaxed"
                          >
                            <span className="text-accent/70 mt-2 h-1 w-1 shrink-0 rounded-full bg-current" />
                            {l}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {project.constraints.changingRequirements && (
                    <div>
                      <span className="text-caption text-accent font-mono">
                        Changing Requirements
                      </span>
                      <ul className="mt-2 space-y-2">
                        {project.constraints.changingRequirements.map((l, i) => (
                          <li
                            key={i}
                            className="text-body text-text-muted dark:text-surface/60 flex gap-3 leading-relaxed"
                          >
                            <span className="text-accent/70 mt-2 h-1 w-1 shrink-0 rounded-full bg-current" />
                            {l}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {project.constraints.unknowns && (
                    <div>
                      <span className="text-caption text-accent font-mono">Unknowns at Start</span>
                      <ul className="mt-2 space-y-2">
                        {project.constraints.unknowns.map((l, i) => (
                          <li
                            key={i}
                            className="text-body text-text-muted dark:text-surface/60 flex gap-3 leading-relaxed"
                          >
                            <span className="text-accent/70 mt-2 h-1 w-1 shrink-0 rounded-full bg-current" />
                            {l}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            )}

            {project.failureAnalysis && project.failureAnalysis.length > 0 && (
              <section id="failures" className="mt-10 scroll-mt-24 md:mt-16">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  What Did Not Work
                </h2>
                <div className="mt-6 space-y-6">
                  {project.failureAnalysis.map((f, i) => (
                    <div
                      key={i}
                      className="border-border/60 dark:border-border-dark/60 bg-surface/50 dark:bg-surface-dark/50 rounded-r-xl border border-l-2 border-l-red-500/40 p-6"
                    >
                      <h3 className="text-h4 text-text dark:text-surface font-medium">{f.title}</h3>
                      <p className="text-body text-text-muted dark:text-surface/60 mt-3 leading-relaxed">
                        {f.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {project.designDecisions && project.designDecisions.length > 0 && (
              <section id="design" className="mt-10 scroll-mt-24 md:mt-16">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  Design Decisions
                </h2>
                <div className="mt-6 space-y-6">
                  {project.designDecisions.map((d, i) => (
                    <div
                      key={i}
                      className="border-border/60 dark:border-border-dark/60 bg-surface dark:bg-surface-dark rounded-xl border p-6"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-caption text-accent mt-0.5 shrink-0 font-mono">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-caption text-text-muted dark:text-surface/50 font-mono tracking-wider uppercase">
                              {d.area}
                            </span>
                          </div>
                          <h3 className="text-h4 text-text dark:text-surface mt-1 font-medium">
                            {d.decision}
                          </h3>
                          <p className="text-body text-text-muted dark:text-surface/60 mt-2 leading-relaxed">
                            {d.rationale}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {project.evolution && project.evolution.length > 0 && (
              <section id="evolution" className="mt-10 scroll-mt-24 md:mt-16">
                <h2 className="text-h2 text-text dark:text-surface mt-6 leading-[var(--text-h2-line-height)] font-medium tracking-[var(--text-h2-letter-spacing)]">
                  Architecture Evolution
                </h2>
                <div className="mt-6 space-y-6">
                  {project.evolution.map((e, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <span className="bg-accent/70 mt-1.5 h-2 w-2 shrink-0 rounded-full" />
                        {i < (project.evolution?.length ?? 0) - 1 && (
                          <span className="bg-border dark:bg-border-dark mt-1.5 h-full w-px" />
                        )}
                      </div>
                      <div className="pb-6">
                        <div className="flex items-center gap-3">
                          <span className="text-small text-accent font-mono">{e.version}</span>
                          <span className="text-text text-small dark:text-surface font-medium">
                            {e.description}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {e.architecture.map((item) => (
                            <span
                              key={item}
                              className="text-caption text-text-muted dark:text-surface/50 bg-border/50 dark:bg-border-dark/50 rounded-md px-2 py-0.5 font-mono"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <div className="border-border/50 dark:border-border-dark/50 mt-16 flex items-center justify-between border-t pt-8">
              <Link
                href="/projects"
                className="text-small text-text-muted dark:text-surface/50 hover:text-text dark:hover:text-surface inline-flex items-center gap-2 font-mono transition-colors"
              >
                ← Back to Work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
