import type { Project } from "@/types";

/**
 * UNCONFIRMED PROJECT PROFILES — DRAFTS ONLY.
 *
 * These project profiles existed in the earlier portfolio generation but have
 * NOT been confirmed by the owner. They must never be rendered publicly.
 * Move a profile into `src/content/projects.ts` ONLY after Yusuf confirms it.
 */
export const draftProjects: Project[] = [
  {
    slug: "ai-education-platform",
    name: "AI Education Platform",
    level: 2,
    tags: ["AI", "Frontend", "Full Stack", "Research"],
    summary: "An adaptive learning platform that uses AI to generate personalised course content.",
    status: "UNCONFIRMED — draft, not public",
    links: { caseStudy: "/projects/ai-education-platform" },
  },
  {
    slug: "law-firm-platform",
    name: "Law Firm Platform",
    level: 2,
    tags: ["Full Stack", "Backend", "Business Software", "Automation"],
    summary: "A document and case management platform for a mid-sized law firm.",
    status: "UNCONFIRMED — draft, not public",
    links: { caseStudy: "/projects/law-firm-platform" },
  },
  {
    slug: "aurex-motors",
    name: "Aurex Motors",
    level: 2,
    tags: ["Full Stack", "Backend", "Business Software", "Automation"],
    summary: "A dealership management platform for a multi-location automotive group.",
    status: "UNCONFIRMED — draft, not public",
    links: { caseStudy: "/projects/aurex-motors" },
  },
  {
    slug: "markdown-wiki",
    name: "Markdown Wiki Engine",
    level: 3,
    tags: ["Experiments", "Learning", "Frontend"],
    summary:
      "A lightweight wiki engine that renders markdown files as a navigable documentation site.",
    status: "UNCONFIRMED — draft, not public",
    links: { caseStudy: "/projects/markdown-wiki" },
  },
  {
    slug: "cli-task-runner",
    name: "CLI Task Runner",
    level: 3,
    tags: ["Experiments", "Learning", "Automation", "Backend"],
    summary: "A command-line task runner built in Node.js for automating development workflows.",
    status: "UNCONFIRMED — draft, not public",
    links: { caseStudy: "/projects/cli-task-runner" },
  },
  {
    slug: "event-bus-prototype",
    name: "Event Bus Prototype",
    level: 3,
    tags: ["Experiments", "Backend", "Research"],
    summary:
      "An in-memory event bus prototype exploring pub/sub, retry, and dead-letter queue patterns.",
    status: "UNCONFIRMED — draft, not public",
    links: { caseStudy: "/projects/event-bus-prototype" },
  },
];
