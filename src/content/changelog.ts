import type { ChangelogEntry } from "@/types";

export const changelog: ChangelogEntry[] = [
  {
    version: "v4.3",
    date: "2026-10-08",
    summary: "Signature Experience",
    highlights: [
      "Typography grounded in Inter + JetBrains Mono (fixes a font-binding bug that had the site rendering in the system fallback)",
      "Hero rebuilt as an editorial statement — the tagline is now the opening line, beside a quiet system spec",
      "Homepage reordered around the mind: who → how → what-with → proof → context → now",
      "Sections numbered like an index (01–06) to read as one coherent document",
      "Observe → Think → Build threads through the hero, the Work page, and the Digital Wave case study",
      "Removed redundant intro copy, counters, and duplicated current-work highlights",
      "Micro-interactions: nav underline slide, skill-chip hover, indexed section labels",
    ],
  },
  {
    version: "v4.2",
    date: "2026-10-08",
    summary: "Honest Rebuild",
    highlights: [
      "Centralized content system — everything lives in src/content, separated from the UI",
      "Homepage rebuilt from owner-confirmed facts (hero, about, skills, experience, education, values, current work)",
      "Removed the fake dashboard and AI-generated principles",
      "Digital Wave CRM case study grounded in confirmed facts only",
      "Unconfirmed projects, notebook entries, and uses details kept as private drafts",
      "Notebook and Uses routes hidden until content is confirmed",
    ],
  },
  {
    version: "v4.1",
    date: "2026-10-07",
    summary: "Engineering Credibility",
    highlights: [
      "Content audit — removed unverified metrics and claims",
      "AI assistant graceful fallback to offline state",
      "Dashboard derives metrics from portfolio content",
      "Case-study details scoped pending owner review",
    ],
  },
  {
    version: "v4.0",
    date: "2026-07-28",
    summary: "Product Experience & Intelligence",
    highlights: [
      "AI Portfolio Assistant — intelligent chat interface",
      "Command Palette — CMD+K navigation across all content",
      "Developer Mode — hidden technical overlay",
      "Engineering Notebook — technical notes",
      "Open Desk — professional contact page",
      "Now, Uses, Roadmap, Build Log, Changelog pages",
    ],
  },
  {
    version: "v3.0",
    date: "2026-07-20",
    summary: "Engineering Case Studies",
    highlights: [
      "Projects page with 3-tier hierarchy (Flagship, Featured, Archive)",
      "Project profiles with slim, purpose-led summaries",
      "Tag-based filtering with instant transitions",
      "Reading progress and sticky navigation",
    ],
  },
  {
    version: "v2.75",
    date: "2026-07-15",
    summary: "Identity & Signature",
    highlights: [
      "Documentary-style hero with dot-grid visual language",
      "GridReveal signature moment on scroll",
      "Refined typography system and section labels",
      "Tighter, more confident copy across all sections",
    ],
  },
  {
    version: "v2.5",
    date: "2026-07-12",
    summary: "Premium Polish",
    highlights: [
      "Hero positioning and scroll indicator refinement",
      "Dashboard redesign with progress bars and system table",
      "Section dividers and unified spacing",
      "Navbar cleanup and mobile improvements",
    ],
  },
  {
    version: "v2.0",
    date: "2026-07-08",
    summary: "Full Landing Experience",
    highlights: [
      "Hero, Identity, Principles, Current Work, Dashboard sections",
      "Cinematic animations with Framer Motion",
      "Dark mode support",
      "Responsive design across all breakpoints",
    ],
  },
  {
    version: "v1.0",
    date: "2026-07-01",
    summary: "Foundation",
    highlights: [
      "Next.js project scaffold with TypeScript",
      "Design system with semantic color tokens",
      "20 UI components",
      "ESLint, Prettier, Husky configuration",
      "SEO, sitemap, manifest, metadata",
    ],
  },
];
