## Objective

- FINISH AND LAUNCH a world-class engineering portfolio (owner directive, 2026-10-08).
- Everything published must be honest: every public claim traces to `docs/OWNER-TRUTH.md`
  (OWNER-CONFIRMED or REPOSITORY-VERIFIABLE). Unconfirmed material lives only in drafts.
- Premium design (Concept C — Intelligent Systems) must not be degraded by honesty work.

## Important Details

- Source of truth: `docs/OWNER-TRUTH.md` (Section A complete; B.1–B.11 confirmed; B.12–B.13
  UNCONFIRMED; B.14+ never answered — owner stopped the interview and ordered "finish and launch").
- All content is centralized in `src/content/` (typed). Unconfirmed drafts in
  `src/content/**/drafts.ts` are never rendered or linked.
- Hidden-by-design routes: `/notebook`, `/uses` (404 when public arrays empty), unknown
  `/projects|x`/`notebook/[slug]` slugs. Nav, sitemap, and the command palette derive from
  `src/content/site.ts` (`navItems`, `publicPages`), so hidden routes auto-vanish.
- Deployed at **https://yusuf-portfolio-one.vercel.app**. No deploy/commit until owner says go.
- `CV.path` null → CV CTA hidden. Set in `src/content/site.ts` when the PDF exists.
- AI assistant answers only confirmed facts (`systemPrompt` in `src/app/api/chat/route.ts`).
- Email: `hello@yusuf.dev`. Owner profile: Software Engineer, Egypt, remote worldwide (also
  on-site/hybrid where relocation possible), ISE student at Helwan National University (expect. Graduate 2030).
- QA gotchas: workdir contains `:` → `npm`/`npx` broken; use `node_modules/.bin/...` directly.
  Next 16 + root `loading.tsx` = known bug: streamed responses keep HTTP 200 after `notFound()`
  (fixed by deleting `src/app/loading.tsx`; keep it deleted) + `dynamicParams = false` on slug pages.
  React escapes `&`/inserts `<!-- -->` — assert loosed patterns in smoke tests.
- Design system: semantic tokens + `bg-dot`/`bg-dot-dark` + `.section-label` in
  `src/app/globals.css`. All sections `"use client"` (Framer Motion); pages otherwise static.

## Work State

### Completed

- **Signature experience (Phase 7, 2026-10-08, v4.3)**: fixed the font-binding bug (layout loaded
  Geist but CSS tokens pointed at Inter vars — whole site rendered in the system fallback); now
  Inter + JetBrains Mono render as designed. Hero rebuilt as a left-aligned editorial statement
  (tagline = opening line; quiet spec sheet; single primary CTA + mono email; `observe → think →
build` signature). Homepage reordered who → how → what-with → proof → context → now, sections
  numbered 01–06 (`data-index` on `.section-label`). Case study + Work page thread Observe → Think →
  Build (kickers only; no invented facts). Removed noise: skills counter, skills/values intro
  duplication, education meta-note, current-work highlight duplicates. Micro-interactions: nav
  underline slide, skill-chip hover. Added `--text-hero` token + `scroll-padding-top`. QA green;
  committed as v4.3, not deployed.
- **Truth & content system (2026-10-08)**: `docs/OWNER-TRUTH.md` status updated; ADDME removed;
  `src/content/` built — `site.ts`, `person.ts`, `skills.ts`, `projects.ts` (+`drafts.ts`),
  `notebook.ts` (+`drafts.ts`), `now.ts`, `uses.ts` (+`drafts.ts`), `roadmap.ts`, `build-log.ts`,
  `changelog.ts`; new types (`SkillTier`, `EducationItem`, `ExperienceItem`, `Person`,
  `Project.features`); `src/constants/` deleted.
- **Homepage rebuilt**: hero (confirmed eyebrow/tagline/positioning/education line), identity,
  skills (3 tiers), experience, education, values, current work. Fake dashboard + AI-designed
  principles deleted. `grid-reveal.tsx` retained as signature moment.
- **Pages**: `/now`, `/desk` (CV-conditional), `/projects` + case study (DWC only; Technology +
  Features sections; architecture omitted until B.12/B.13 confirmed), `/notebook`, `/uses`.
- **AI assistant + chat**: systemPrompt rewritten from confirmed facts; graceful degradation
  without `OPENAI_API_KEY`.
- **SEO**: sitemap/manifest/metadata updated to public routes; `og.png` regenerated via
  `scripts/gen-og.swift` (OCR-verified).
- **404 fix**: root `src/app/loading.tsx` removed + `dynamicParams = false` on `/projects/[slug]`
  and `/notebook/[slug]` → `/notebook`, `/uses`, and unknown slugs return real HTTP 404.
- **Docs**: `docs/CONTENT-COMPLETION-GUIDE.md`, `public/cv/README.md`, `scripts/gen-og.swift`.
- **QA passed**: eslint, `tsc --noEmit`, prettier --check, `next build` (17 routes OK), prod
  `next start` status-code sweep, no-fake-content grep (public code clean; only drafts match).

### Active

- _(none)_

### Blocked

- B.12 (database), B.13 (integrations), B.14–B.34 — not in scope until owner resumes interviews.
- No commit / no deploy without the owner's explicit go-ahead.

## Next Move

- (none — awaiting owner: deploy v4.3 and/or resume content interviews for B.12+, CV, projects)

## Relevant Files

- `docs/OWNER-TRUTH.md` — classification source of truth
- `docslookup CONTENT-COMPLETION-GUIDE.md` — how to publish drafts, set CV, regenerate og
- `src/content/*` (+ `**/drafts.ts`) — all site content; edit here, not in components
- `src/app/page.tsx`, `src/components/sections/` — homepage composition
- `src/app/projects/[slug]/page.tsx` + `case-study-content.tsx` — DWC case study
- `src/app/api/chat/route.ts` — AI assistant system prompt
- `src/components/dev-mode.tsx` — shows version/hash/routes/content source on dev builds
- `scripts/gen-og.swift` — OG image generator (macOS, CoreGraphics)
