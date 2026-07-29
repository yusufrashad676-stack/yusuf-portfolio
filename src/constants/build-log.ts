import type { BuildLogEntry } from "@/types";

export const buildLog: BuildLogEntry[] = [
  {
    date: "2026-07-28",
    changes: [
      {
        description: "Reworked authentication flow to reduce redirects on page load.",
        reason:
          "Reduced complexity by removing middleware-based auth checks in favor of server-side session validation.",
      },
    ],
  },
  {
    date: "2026-07-22",
    changes: [
      {
        description: "Introduced workflow engine for automated sales sequences.",
        reason:
          "Sales teams needed conditional email sequences that could not be implemented with static rules.",
      },
    ],
  },
  {
    date: "2026-07-15",
    changes: [
      {
        description: "Added two-pass verification to AI content generation pipeline.",
        reason:
          "Hallucination rate was 12% on single-pass generation; two-pass reduced it to ~1.2%.",
      },
    ],
  },
  {
    date: "2026-07-08",
    changes: [
      {
        description: "Replaced polling-based notification delivery with WebSocket channel.",
        reason:
          "Notification latency averaged 8 seconds with polling; WebSockets reduced it to under 500ms.",
      },
    ],
  },
  {
    date: "2026-06-28",
    changes: [
      {
        description: "Database migration: added row-level security policies for all entity tables.",
        reason:
          "Growing customer base required strict data isolation that application-level filtering could not guarantee.",
      },
    ],
  },
  {
    date: "2026-06-15",
    changes: [
      {
        description: "Deployed CRM case study with full architecture documentation.",
        reason: "Portfolio needed flagship project documentation for engineering credibility.",
      },
    ],
  },
];
