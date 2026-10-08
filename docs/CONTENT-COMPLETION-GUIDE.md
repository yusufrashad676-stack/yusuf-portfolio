# Content Completion Guide

This portfolio is content-driven. All personal and project information lives in
`src/content/` as strongly typed TypeScript modules, completely separated from the UI.
**Nothing on the public site is hardcoded** — it all reads from these files.

To change what the site says about Yusuf, edit these files. To change how it looks, edit
components. If a fact is not confirmed, keep it out of `src/content/` (the public site) and
leave it in the matching `drafts` file.

> Source of truth: `docs/OWNER-TRUTH.md`. Every published claim must trace to an
> OWNER-CONFIRMED or REPOSITORY-VERIFIABLE classification there.

---

## 1. Content file map

| File                                                     | Holds                                                                                                                                                                                                 | Used by                                                                           |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `src/content/site.ts`                                    | Site name, tagline in metadata, email (`EMAIL`), CV path, nav items                                                                                                                                   | Layout, navbar, footer, hero                                                      |
| `src/content/person.ts`                                  | The whole professional profile: title, location, positioning, about, values, how-he-thinks, motivation, working style, learning, future direction, experience (Digital Wave), education, current work | Hero, About, Values, Experience, Education, Current Work, Now, Desk, AI assistant |
| `src/content/skills.ts`                                  | Three technology tiers: professional / projects / learning                                                                                                                                            | Skills section                                                                    |
| `src/content/projects.ts`                                | **Public** case studies (only Digital Wave CRM today)                                                                                                                                                 | Work page, case-study pages, sitemap                                              |
| `src/content/projects/drafts.ts`                         | UNCONFIRMED project profiles, never rendered                                                                                                                                                          | —                                                                                 |
| `src/content/notebook.ts`                                | **Public** notebook entries (empty today)                                                                                                                                                             | Notebook page, sitemap                                                            |
| `src/content/notebook/drafts.ts`                         | UNCONFIRMED essays, never rendered                                                                                                                                                                    | —                                                                                 |
| `src/content/now.ts`                                     | "Now" page content (focus, learning, future)                                                                                                                                                          | Now page                                                                          |
| `src/content/uses.ts`                                    | **Public** "Tools I use" categories (empty today)                                                                                                                                                     | Uses page                                                                         |
| `src/content/uses/drafts.ts`                             | UNCONFIRMED hardware/software details, never rendered                                                                                                                                                 | —                                                                                 |
| `src/content/roadmap.ts`, `build-log.ts`, `changelog.ts` | Site-development history                                                                                                                                                                              | Roadmap / Build Log / Changelog pages                                             |
| `public/cv/`                                             | CV PDF lives here (see §4)                                                                                                                                                                            | Desk page download CTA                                                            |

---

## 2. Current public status

**Published:**

- Identity: Software Engineer, Egypt, positioning, about, education, values, thinking/motivation/
  working-style, learning, career direction. Full Digital Wave CRM case study.
- Digital Wave CRM: confirmed facts only. **Database and external integrations are intentionally
  omitted** (see `docs/OWNER-TRUTH.md` B.12–B.13 — still UNCONFIRMED).

**Hidden (return 404, absent from nav/sitemap, kept as drafts):**

- Other six project profiles (`projects/drafts.ts`)
- Notebook essays (`notebook/drafts.ts`)
- Uses/tools details (`uses/drafts.ts`)
- CV download (until `CV.path` is set)

---

## 3. Publishing a draft

1. Move the item from `.../drafts.ts` into the matching public file.
2. Delete the entry from the drafts file.
3. Re-run QA (below).
4. The route appears automatically:
   - Notebook page renders when `notebookEntries.length > 0` and is added to the nav.
   - Uses page renders when `uses.length > 0`.
   - Project cards/sitemap render from `projects`.

For **projects**, before publishing confirm at least: problem, role, tech, and one result or
lesson — so the case study isn't a shell. Use the Digital Wave entry as the format reference.

---

## 4. Adding a CV

1. Drop the PDF at `public/cv/yusuf-cv.pdf` (see `public/cv/README.md`).
2. In `src/content/site.ts`, set: `export const CV = { path: "/cv/yusuf-cv.pdf" };`
3. The "Download my CV" button appears on `/desk` automatically.

---

## 5. Missing information checklist

Resolve these to lift content out of drafts or enrich existing pages:

- [ ] **Digital Wave — database** (B.12) and **APIs/integrations** (B.13): both UNCONFIRMED.
      Resolving these lets the case study add an Architecture section.
- [ ] **Digital Wave — B.14 → B.34**: auth, permissions, deployment, challenges, decisions,
      tradeoffs, status, lessons. Each confirmed item can become a case-study section.
- [ ] **Other projects** (drafts): confirm each exists, Yusuf's role, and 1–3 verified facts,
      then publish one by one. Do not restore the old marketing summaries.
- [ ] **Notebook**: rewrite the six draft essays in Yusuf's own voice (or delete), then publish.
- [ ] **Uses**: confirm each hardware/software item, then publish.
- [ ] **CV file** (see §4).
- [ ] **Social links** (`socialLinks` in `src/content/site.ts`) when there are profiles.
- [ ] Add missing facts to `docs/OWNER-TRUTH.md` first, then mirror them into `src/content/`.

---

## 6. Editing copy (common tasks)

- **Tagline** (hero): `person.tagline` in `src/content/person.ts`.
- **Positioning** (hero sub-head): `person.positioning`.
- **About paragraphs**: `person.about[]`.
- **Values**: `person.values[]` + `valueSummaries` in `src/components/sections/values.tsx`.
- **Skills**: `src/content/skills.ts` (three tiers render separately).
- **Availability text** (Desk, role cards): `person.availability`, `person.targetRoles`.
- **AI assistant answers**: `systemPrompt` in `src/app/api/chat/route.ts`. Update it whenever
  content changes so the assistant answers only confirmed facts.
- **Homepage section order**: `src/app/page.tsx`.

---

## 7. Design tokens & typography

Defined in `src/app/globals.css` via Tailwind v4 `@theme`. Semantic colors:

- `--color-primary` `#f8f7f4` (page background)
- `--color-text` `#1a1a1a`
- `--color-accent` `#c8a96a`
- `--color-surface` `#ffffff`
  Headings use `text-display` / `text-h1` / `text-h2` utilities; motion stays Framer Motion;
  sections use the `section-label` class. Keep the existing visual system — do not add gradients,
  neon, or 3D.

---

## 8. OG image

`public/og.png` is generated by `scripts/gen-og.swift` (macOS, CoreGraphics — no npm deps).
After editing site copy, regenerate:

```bash
swift scripts/gen-og.swift public/og.png
```

---

## 9. QA before any push/deploy

```bash
node_modules/.bin/eslint .
node_modules/.bin/tsc --noEmit
node_modules/.bin/prettier --check "src/**/*.{ts,tsx}"
node_modules/.bin/next build
```

Plus sanity checks:

- `grep -rn "draftProject\|draftNotebookEntry\|draftUseCategor" src/` → should only match
  files under `src/content/**/drafts.ts`.
- Hidden routes return 404 (`/notebook`, `/uses`, unknown slugs).
- The AI assistant API degrades gracefully when `OPENAI_API_KEY` is absent.
