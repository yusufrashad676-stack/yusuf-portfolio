# Content Provenance Audit

**Date:** 2026-10-07
**Scope:** Every claim on the portfolio surfaces of this repository.
**Method:** Claims were traced to one of four classifications. Where git history provides no owner-authored source material (repository contains only a Create-Next-App scaffold commit and one "Portfolio v1.0" commit with all content generated in a single commit), claims were treated as unverified and removed unless repo-mechanically verifiable.

## Classification Rules

| Class                           | Definition                                                              | Disposition         |
| ------------------------------- | ----------------------------------------------------------------------- | ------------------- |
| **OWNER-CONFIRMED**             | Stated or corroborated by the owner in session                          | Kept                |
| **REPOSITORY-VERIFIABLE**       | Provable from code/config in this repo                                  | Kept                |
| **UNVERIFIED — REMOVED**        | No source in repo or owner; quantitative/factual                        | Removed now         |
| **OWNER CONFIRMATION REQUIRED** | Plausible identity/positioning but no source; kept pending owner review | Kept, flagged below |

## 1. Claims Removed (UNVERIFIED — REMOVED)

### Scale & usage metrics

- Digital Wave CRM: "12,000+ users", "**2M+ contacts**", "**850 concurrent users**", "sub-200ms API", "built from scratch over 14 months", "role-based access control / real-time collaboration / AI-assisted pipeline" feature history
- AI Education Platform: "200+ beta users", "**85% retention improvement**", "n=142", "50+ requests/min", RAG pipeline / IRT / SSE implementation claims
- Law Firm Platform: "50+ attorneys", "**1,200+ documents/month**", "85% adoption rate", "template-based document generation + voice-to-text"
- Aurex Motors: "**15K+ service appointments/month**", "2,000+ vehicles", "multi-location (5) operations"
- Dashboard: "**Years Building: 8**", "Technologies: 12", "Production Systems: 3" (no defensible source)
- Assistant prompt: full fabricated infrastructure/build-history narrative (AWS ECS/RDS/S3/CloudFront, SAML/SSO/RBAC history, Redis, pgvector usage, "12% → 1.2% hallucination" etc.)

### Seniority

- "Staff Engineer", "Staff+", "Staff-level", "Senior Engineering Roles — Staff+ positions where I can lead architecture and mentor engineers", "The Staff Engineer's Path" positioning, OG image footer "Staff engineer · production systems", metadata title "Yusuf — Staff Engineer", OG alt "Yusuf — Staff Engineer"
- Neutralized to: **"Software Engineer"** (owner-sanctioned neutral title) or **"Full-Stack Engineer"** where used as skill descriptor

### Invented current-work projects

- "Developer Experience Platform" (internal platform — no source)
- "Real-time Analytics Pipeline" (Kafka/ClickHouse/Rust, sub-100ms — no source)

### Fabricated timeline / performance / failure history (Notebook, Build Log)

- "shipped over 50 production releases in the past 18 months across three platforms"
- "I have seen teams adopt Kafka… / microservices before monolith" (personal-history framing)
- "Architecture mistakes I made building Digital Wave CRM" + sendgrid/10-15s documents/named-customer anecdotes
- Build Log: auth rework, workflow engine, two-pass AI verification with 12%→1.2% numbers, WebSocket latency 8s→500ms, RLS migration, "Deployed CRM case study"

### Replacement specificity

Per owner directive, removed numbers were **not** replaced with vague approximations (no "thousands", no "large-scale"). Sections were shortened instead. Exception flagged below: "Teams sometimes adopt Kafka" retained as generic, attributed advice.

## 2. Claims Rewritten

| Surface                       | Before                                                                                                             | After                                                                                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/constants/projects.ts`   | ~800 lines: narrative architecture, decisions, timelines, challenges, results                                      | ~50 lines: 7 slim profiles — `slug/name/level/tags/summary/links.caseStudy` only                                                                   |
| `case-study-content.tsx`      | Rendered every narrative section unconditionally                                                                   | All sections conditional on data presence; "Case study details pending" notice for projects without detail content; StickyNav adapts to `sections` |
| `dev-mode.tsx` Version / Font | "v1.0" / "Inter + JetBrains Mono"                                                                                  | "v4.1" / "Geist + Geist Mono" (matches `layout.tsx` fonts)                                                                                         |
| `uses.ts` workflow/AI         | "GitHub Actions lint/test/build/deploy", "Terraform for AWS", "Datadog + Sentry", "GPT-4 — Production AI features" | Repo-verifiable only: "Vercel hosting", "ESLint/Prettier/Husky", "npm", "LLM APIs — experimenting with AI features"                                |
| `now.ts` focus/research       | "real-time sales metrics with custom report builder", "large-scale document embeddings"                            | "sales metrics and reporting", "document embeddings"                                                                                               |
| `roadmap.ts`                  | Two planned invented products                                                                                      | Removed; only completed portfolio features + DWC analytics dashboard (in-progress)                                                                 |
| `changelog.ts` v3.0           | "7 detailed case studies with full engineering documentation"                                                      | "7 project profiles with slim, purpose-led summaries"; added v4.1 "Engineering Credibility" entry                                                  |
| `build-log.ts`                | Fabricated DWC/AI-edu entries                                                                                      | Honest portfolio build history; recent entries dated to actual work date (2026-10-02/07)                                                           |
| `dashboard.tsx`               | 4 fixed metrics + progress bars + "Years 8"                                                                        | 2 metrics derived from content: `projects.length` (7), `notebookEntries.length` (6)                                                                |
| `current-work.tsx`            | 3 cards with tech/scale claims                                                                                     | 1 card: DWC analytics dashboard (owner-aligned), no metrics                                                                                        |

## 3. Owner-Confirmed Claims (KEPT)

- Identity title: **Software Engineer** (authorized as the neutral replacement)
- Employment/career status: currently working on the Digital Wave CRM analytics dashboard ("In Development")
- Contact: `hello@yusuf.dev` (and used as assistant-fallback mailto CTA)
- Site URL: `https://yusuf-portfolio-one.vercel.app`

## 4. Repository-Verifiable Claims (KEPT)

- Framework/stack: Next.js, React, TypeScript, Tailwind CSS v4, Framer Motion, Geist/Geist Mono (`package.json`, `layout.tsx`)
- Metrics: 7 projects, 6 notebook entries (derived from `projects.ts`, `notebook.ts`)
- Assistant behavior: graceful offline fallback (route returns `status: "unavailable"` when no model key present)
- Git: commit `ca29206`, branch `main`; manifest/sitemap/robots presence

## 5. Owner Confirmation Required (KEPT BUT FLAGGED)

These remain live on the site and have **no repo source** — review and either confirm or instruct removal:

1. **Project identities & purposes** ("Digital Wave CRM — sales teams", "AI Education Platform", "Law Firm Platform", "Aurex Motors", "Markdown Wiki", "CLI Task Runner", "Event Bus") — the DWC analytics dashboard is independently attested, but the other six are single-line summaries
2. **Project levels/tags** (Flagship/Featured/Archive, tech tag names)
3. **Engineering philosophy**: 5 "Principles" positions presented as the owner's beliefs
4. **Notebook content**: 6 essays (two heavily rewritten as generic advice; four retained with personal-practice/opinion framing, e.g. "I do not give precise estimates")
5. **Now / Uses / Desk pages**: personal preferences (hardware, editor, reading list, open-to-work copy)
6. **Build Log / Changelog dates**: project-internal product history with approximate dates — not presented as client-facing chronology
7. **Identity/"Who I Am" copy**: "I work across frontend architecture, backend services, AI integration, and developer tooling" — a skill-placement claim (partially repo-verifiable via this site's stack; confirm breadth with owner)

## 6. Digital Wave CRM — Before / After

**Before:** "A CRM serving 12,000+ users with role-based access control, real-time collaboration, and AI-assisted pipeline management. Used daily by a growing sales organization. Built from scratch over 14 months." + thousands of words of invented architecture/timeline/lessons.

**After:** "A customer relationship management platform for sales teams." + Project type `flagship`. Case study page renders the slim profile with a "case study details pending" notice. Current work section references the analytics dashboard for this CRM.

## 7. Homepage / Dashboard Positioning

- **Homepage:** Hero aggregates "7 projects, 6 notebook entries" — counts rendered from content, not hardcoded.
- **Current Work:** single card, no metrics, no tech list.
- **Dashboard:** two numbers (Projects 7, Notebook Entries 6), both derived at build time from the content arrays; progress bars (which implied arbitrary targets) removed.

## 8. AI Assistant Prompt Changes

- Old prompt asserted production infrastructure, scale, tech-stack preferences, and documented internal history — all removed.
- New prompt contains only: identity ("software engineer"), the verified project name+purpose summaries, the 5 philosophy principles, current work, and the stack of the site itself.
- Added explicit instruction: "If information is not present in the verified portfolio content, say that the portfolio does not provide that information rather than inferring or inventing an answer."

## 9. Summary

- **Removed:** ~40 unverifiable quantitative/factual claims (see Category-B checklist for the enumerated list).
- **Rewritten:** 9 surfaces (list above).
- **Neutralized:** all seniority references to "Software Engineer".
- **Still needs owner sign-off:** the flagged items in §5, plus confirming the preserved project names/purposes.
