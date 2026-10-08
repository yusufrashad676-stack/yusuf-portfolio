import type { BuildLogEntry } from "@/types";

export const buildLog: BuildLogEntry[] = [
  {
    date: "2026-10-08",
    changes: [
      {
        description: "Replaced Geist with the intended Inter + JetBrains Mono pairing.",
        reason:
          "The CSS tokens referenced --font-inter and --font-jetbrains-mono, but the layout loaded Geist under different variable names — so the whole site fell back to the system font. Restoring the intended pairing is what makes the type system actually render as designed.",
      },
      {
        description: "Rebuilt the hero as a left-aligned editorial statement.",
        reason:
          "The tagline — 'I understand the problem first, then build the right system.' — is now the opening line, supported by a compact mono spec and a single primary CTA. It communicates who Yusuf is and how he thinks within the first moments.",
      },
      {
        description: "Reordered the homepage around how the mind works.",
        reason:
          "Sections now flow who → how → what-with → proof → context → now, and each carries an index number (01–06) so the page reads as one coherent document.",
      },
      {
        description: "Threaded Observe → Think → Build through the portfolio.",
        reason:
          "The hero carries the method as a quiet signature, the Work page explains it, and the Digital Wave case study maps it onto The Problem, What It Covers, and Technology — without inventing any facts.",
      },
      {
        description: "Trimmed redundancy across sections.",
        reason:
          "Removed the skills counter, the skills/values intro paragraphs, the education meta-note, and the duplicated current-work highlights list. Fewer elements, each more intentional.",
      },
    ],
  },
  {
    date: "2026-10-08",
    changes: [
      {
        description: "Rebuilt the portfolio around a centralized content system.",
        reason:
          "All personal and project content now lives in src/content, typed and separated from the UI. Public pages show only owner-confirmed facts; unconfirmed material is stored as private drafts.",
      },
      {
        description: "Reworked the homepage and case-study content.",
        reason:
          "Removed the fake dashboard, replaced AI-generated principles with owner-confirmed values, and grounded the hero, about, skills, experience, education, and current-work sections in confirmed facts.",
      },
    ],
  },
  {
    date: "2026-10-07",
    changes: [
      {
        description: "Ran a credibility cleanup across all portfolio content.",
        reason:
          "Removed claims and metrics that were not supported by verified experience, keeping only what the owner can stand behind.",
      },
    ],
  },
  {
    date: "2026-10-02",
    changes: [
      {
        description: "Added a graceful fallback to the AI portfolio assistant.",
        reason:
          "Assistant now degrades to an offline state with an email contact on failure instead of surfacing errors.",
      },
    ],
  },
  {
    date: "2026-09-01",
    changes: [
      {
        description: "Introduced the grid-reveal transition and dot-grid design tokens.",
        reason:
          "Added the signature visual layer that separates the hero from the content sections.",
      },
    ],
  },
  {
    date: "2026-08-01",
    changes: [
      {
        description: "Deployed the initial landing page.",
        reason: "Established the base for the engineering portfolio.",
      },
    ],
  },
  {
    date: "2026-07-01",
    changes: [
      {
        description: "Scaffolded portfolio v1.0 — design system, motion library, component set.",
        reason: "Built the foundation for the landing experience and future case studies.",
      },
    ],
  },
];
