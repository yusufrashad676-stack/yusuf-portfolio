# Current State Audit — Forensic Snapshot

**Date of audit:** 2026-09-30
**Auditor:** automated audit session (read-only)
**Working directory:** `/Users/ok/lps/Eng:yusuf`
**Method:** source inspection + live local production server (`next start` on port 3111) + headless Chromium (Playwright 1.63.0, bundled Chromium) DOM/metric probes
**Files changed during audit:** 2 new files only — this report and `docs/screenshots/current-audit/`. No source file, config, dependency, commit, push, or deployment was modified.

---

## 0. IMPORTANT CAVEAT ON VISUAL REVIEW

**I could not visually review the screenshots.** This session's model has no image-input capability, so although 105 PNGs were captured and are on disk, I never "saw" them. Instead I substituted programmatic verification against the live DOM: computed styles, resolved CSS custom properties, layout geometry, landmark/semantics trees, text content, and network responses.

Consequence: **every claim in this report about how something _looks_ is inferred from the DOM/CSS, not from a human eye.** Colour contrast, visual balance, typographic rhythm, spacing harmony, animation quality, and any purely visual defect remain **unverified**. A human reviewer must open `docs/screenshots/current-audit/` before trusting this document's visual conclusions.

---

## 1. Current Technical State

### 1.1 Version control

| Item              | Value                                                                    |
| ----------------- | ------------------------------------------------------------------------ |
| Branch            | `main`                                                                   |
| HEAD commit       | `ca29206` — "Portfolio v1.0"                                             |
| Previous commit   | `193526a` — "Initial commit from Create Next App"                        |
| Working tree      | **clean** — `nothing to commit, working tree clean`                      |
| Upstream tracking | `main → origin/main`, up to date                                         |
| Remote            | `origin` → `https://github.com/yusufrashad676-stack/yusuf-portfolio.git` |
| Total commits     | **2**                                                                    |
| `docs/` in git    | **No** — `docs/` is untracked and not in `.gitignore`                    |

The entire portfolio is **one single commit** (`ca29206`, 93 files, ~7,988 insertions) on top of a `create-next-app` template commit. There is no development history. The site's own `/build-log` page presents 6 dated entries from 2026-06-15 to 2026-07-28 and `/changelog` presents 6 versions (v1.0 → v4.0), but **none of that maps to actual git history** — the git record is 2 commits.

### 1.2 Deployment

| Item                         | Value                                                                                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vercel project               | `yusuf-portfolio` (id `prj_RhIu6RTwUZQ7qyMzvjRAA7sHGgeR`)                                                                                               |
| Vercel team                  | `digital-wave-team` (`team_LITM67ynC1zEVEy6RBt09E02`)                                                                                                   |
| Local linkage                | `.vercel/project.json` present                                                                                                                          |
| Live production URL          | `https://yusuf-portfolio-one.vercel.app` — returns HTTP 200                                                                                             |
| Deployment method            | **CLI only** (`vercel deploy --prod`). GitHub is **not** connected to the Vercel project, so pushes do **not** auto-deploy.                             |
| Deployed artifact provenance | Deployments were made from the local working tree via CLI, **not** from `origin/main`. The live site is not guaranteed to correspond to any git commit. |

### 1.3 Stack

| Item                  | Value                                                  |
| --------------------- | ------------------------------------------------------ |
| Next.js               | **16.2.12** (Turbopack)                                |
| React                 | 19.2.4                                                 |
| React DOM             | 19.2.4                                                 |
| TypeScript            | ^5                                                     |
| Tailwind CSS          | ^4 (via `@tailwindcss/postcss`)                        |
| framer-motion         | ^12.15.0                                               |
| lucide-react          | ^0.511.0                                               |
| next-themes           | ^0.4.6                                                 |
| **openai**            | **^7.1.0**                                             |
| clsx / tailwind-merge | ^2.1.1 / ^3.3.1                                        |
| Node (Vercel)         | 24.x                                                   |
| Source files          | 84 files, ~6,446 LOC under `src/`                      |
| Source size           | 6 constants files dominate: `projects.ts` is 877 lines |

### 1.4 Environment variables

**Exactly one env var is referenced in the entire codebase:**

| Var              | File:line                      | Purpose                                                              |
| ---------------- | ------------------------------ | -------------------------------------------------------------------- |
| `OPENAI_API_KEY` | `src/app/api/chat/route.ts:56` | Passed to `new OpenAI({ apiKey })`. Guarded at L58 → 503 if missing. |

- **Zero `NEXT_PUBLIC_*` variables** — nothing is exposed to the client bundle.
- `.env.local` **exists** but contains only a comment plus `VERCEL_OIDC_TOKEN` (created by `vercel link`). **`OPENAI_API_KEY` is NOT set** — confirmed by `grep -c 'OPENAI_API_KEY' .env.local` → `0`. (No secret value was read or printed; only key names and lengths were inspected.)
- `.env.example` — **does not exist**.
- `.env`, `.env.production`, `.env.development` — **do not exist**.

---

## 2. Route Inventory

### 2.1 Complete route table

| Route                                     | File                               | Type                   | HTTP | Notes                                       |
| ----------------------------------------- | ---------------------------------- | ---------------------- | ---- | ------------------------------------------- |
| `/`                                       | `src/app/page.tsx`                 | Static                 | 200  | No `generateMetadata` — inherits root title |
| `/projects`                               | `src/app/projects/page.tsx`        | Static, `"use client"` | 200  | No `generateMetadata`                       |
| `/projects/digital-wave-crm`              | `src/app/projects/[slug]/page.tsx` | SSG                    | 200  | `generateMetadata` + `generateStaticParams` |
| `/projects/ai-education-platform`         | same                               | SSG                    | 200  |                                             |
| `/projects/law-firm-platform`             | same                               | SSG                    | 200  |                                             |
| `/projects/aurex-motors`                  | same                               | SSG                    | 200  |                                             |
| `/projects/markdown-wiki`                 | same                               | SSG                    | 200  |                                             |
| `/projects/cli-task-runner`               | same                               | SSG                    | 200  |                                             |
| `/projects/event-bus-prototype`           | same                               | SSG                    | 200  |                                             |
| `/notebook`                               | `src/app/notebook/page.tsx`        | Static, `"use client"` | 200  | No `generateMetadata`                       |
| `/notebook/why-boring-technology-scales`  | `src/app/notebook/[slug]/page.tsx` | SSG                    | 200  |                                             |
| `/notebook/architecture-mistakes-crm`     | same                               | SSG                    | 200  |                                             |
| `/notebook/designing-software-for-change` | same                               | SSG                    | 200  |                                             |
| `/notebook/what-i-learned-from-shipping`  | same                               | SSG                    | 200  |                                             |
| `/notebook/on-estimates`                  | same                               | SSG                    | 200  |                                             |
| `/notebook/reading-code`                  | same                               | SSG                    | 200  |                                             |
| `/now`                                    | `src/app/now/page.tsx`             | Static                 | 200  | No `generateMetadata`                       |
| `/uses`                                   | `src/app/uses/page.tsx`            | Static                 | 200  | No `generateMetadata`                       |
| `/desk`                                   | `src/app/desk/page.tsx`            | Static                 | 200  | No `generateMetadata`                       |
| `/roadmap`                                | `src/app/roadmap/page.tsx`         | Static                 | 200  | No `generateMetadata`                       |
| `/build-log`                              | `src/app/build-log/page.tsx`       | Static                 | 200  | No `generateMetadata`                       |
| `/changelog`                              | `src/app/changelog/page.tsx`       | Static                 | 200  | No `generateMetadata`                       |
| `/api/chat`                               | `src/app/api/chat/route.ts`        | Dynamic, POST          | 503  | Requires `OPENAI_API_KEY`                   |
| `/robots.txt`                             | `src/app/robots.ts`                | Static                 | 200  |                                             |
| `/sitemap.xml`                            | `src/app/sitemap.ts`               | Static                 | 200  |                                             |
| `/manifest.webmanifest`                   | `src/app/manifest.ts`              | Static                 | 200  |                                             |
| `/favicon.ico`                            | `src/app/favicon.ico`              | Static                 | 200  |                                             |

**Totals:** 9 top-level pages, 7 case studies, 6 notebook entries, 1 API route, 3 metadata routes. **22 URLs in sitemap.xml.** 29 routes in the build manifest.

### 2.2 Navigation reachability — **defect**

`siteConfig.navItems` (`src/constants/index.ts:12-19`) has only **6** entries: Home, The Lab, Notebook, Now, Uses, Open Desk.

**Three real, fully-built, sitemap-listed pages have zero internal links anywhere in the site:**

- `/roadmap`
- `/build-log`
- `/changelog`

They are reachable only via ⌘K or by typing the URL. The footer slices the same 6-item array (`footer.tsx:30,45`), so it does not add them either. This affects 3 of 9 top-level pages (33%).

### 2.3 Soft-404 defect — **confirmed by live probe**

```
GET /totally-missing                → 404 Not Found   ✅ correct
GET /projects/does-not-exist        → 200 OK          ❌ WRONG
```

Response headers for the second case show `x-nextjs-prerender: 1`, `x-nextjs-cache: HIT`, `Cache-Control: s-maxage=31536000`. The 404 page _content_ renders (body contains "does not exist") but the **status code is 200 and it is cacheable for a year**.

Cause: `generateStaticParams` is declared without `export const dynamicParams = false`, so Next 16 prerendered a catch-all fallback for the `[slug]` segment at build time, and `notFound()` inside a prerendered fallback resolves to a 200. Any unknown project slug returns a cacheable HTTP 200. Same risk applies to `/notebook/[slug]`.

Screenshots `54-404-page.png` (correct 404) and `55-404-soft-projects-unknown-slug.png` (the soft 404) are both captured.

---

## 3. Feature Inventory

### 3.1 Live, working features

| Feature                        | Implementation                                                                                                               | Verified                                                                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Dark mode                      | `next-themes`, `attribute="class"`, `defaultTheme="system"`                                                                  | ✅ DOM `colorScheme: "dark"` renders distinct theme (captured 07–12, 81)        |
| Command palette (⌘K / Ctrl+K)  | `src/components/command-palette.tsx`, fuzzy match over 9 pages + 7 projects + 6 notebook entries, capped 12, arrow/Enter nav | ✅ Opens with both `Ctrl+K` and `Meta+K`; search for "crm" returns Digital Wave |
| Scroll progress bar            | `scroll-progress-wrapper.tsx` + `scroll-progress.tsx`                                                                        | ✅                                                                              |
| Section scroll reveal          | `ui/reveal.tsx` (`useInView` + framer-motion)                                                                                | ✅ 16 usages                                                                    |
| Grid reveal signature moment   | `ui/grid-reveal.tsx` — scroll-driven dot-grid opacity                                                                        | ✅                                                                              |
| Projects filtering             | `projects/project-filter.tsx`, bucket by level                                                                               | ✅ Verified counts: no-filter 7, AI→1, Backend→5, Frontend→3, CRM→1             |
| Case study sticky nav          | `projects/sticky-nav.tsx` — 10 hardcoded anchors + `scrollIntoView`                                                          | ⚠️ Partial — see §5.3                                                           |
| Reading progress on long pages | `projects/reading-progress.tsx`                                                                                              | ✅ Used by case studies and notebook                                            |
| Scroll-triggered navbar blur   | `layout/navbar.tsx` via `useScroll`/`useMotionValueEvent`                                                                    | ✅                                                                              |
| Mobile nav overlay             | `layout/navbar.tsx`                                                                                                          | ✅ Opens, shows all 5 secondary links                                           |
| Global error boundary          | `src/app/error.tsx`                                                                                                          | ✅ Present                                                                      |
| 404 page                       | `src/app/not-found.tsx`                                                                                                      | ✅                                                                              |
| SEO routes                     | `sitemap.ts`, `robots.ts`, `manifest.ts`, root `metadata`                                                                    | ⚠️ Present but see §12                                                          |
| Security headers               | `next.config.ts` — 4 headers                                                                                                 | ⚠️ Partial — see §11                                                            |
| Skip-to-content link           | `layout.tsx:91-96` → `#main-content`                                                                                         | ✅ Present on all 11 probed routes                                              |
| `aria-current="page"` on nav   | `navbar.tsx` via `usePathname()`                                                                                             | ✅ Correctly reports `"page"` on Home, `null` elsewhere                         |
| AI Assistant widget            | `components/ai-assistant.tsx` — FAB, 380×520 panel, 5 suggestion chips, streaming reader                                     | ❌ **Non-functional** — see §5.1                                                |
| Developer Mode overlay         | `components/dev-mode.tsx`                                                                                                    | ❌ **Shortcut broken** — see §5.2                                               |

### 3.2 Content inventory

| Source                           | Count                     | Entries                                                                                                                                                 |
| -------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `constants/projects.ts`          | **7**                     | L1: `digital-wave-crm`. L2: `ai-education-platform`, `law-firm-platform`, `aurex-motors`. L3: `markdown-wiki`, `cli-task-runner`, `event-bus-prototype` |
| `constants/notebook.ts`          | **6**                     | why-boring-technology-scales, architecture-mistakes-crm, designing-software-for-change, what-i-learned-from-shipping, on-estimates, reading-code        |
| `constants/uses.ts`              | **5 sections / 22 items** | hardware 5, software 5, editor 4, workflow 4, ai 4                                                                                                      |
| `constants/roadmap.ts`           | **8**                     | 5 completed, 1 in-progress, 2 planned                                                                                                                   |
| `constants/build-log.ts`         | **6 dates / 6 changes**   | 2026-06-15 → 2026-07-28                                                                                                                                 |
| `constants/changelog.ts`         | **6 versions**            | v1.0 → v4.0                                                                                                                                             |
| `constants/now.ts`               | **1 object / 5 keys**     | focus 1, research 2, learning 3, reading 3, experiments 2                                                                                               |
| `src/app/desk/page.tsx` (inline) | **6 openings**            | Senior Engineering Roles, Product Engineering, AI Systems, Technical Consulting, Architecture Reviews, Remote Collaboration                             |
| `siteConfig.navItems`            | **6**                     | Home, The Lab, Notebook, Now, Uses, Open Desk                                                                                                           |
| `siteConfig.socialLinks`         | **0**                     | Empty array                                                                                                                                             |

### 3.3 Dead code — 17 unused component files (verified by grep)

Zero references outside their own file and the unused `ui/index.ts` barrel:

`ui/input.tsx`, `ui/textarea.tsx`, `ui/chip.tsx`, `ui/card.tsx`, `ui/tooltip.tsx`, `ui/page-container.tsx`, `ui/stack.tsx`, `ui/grid.tsx`, `ui/modal.tsx`, `ui/drawer.tsx`, `ui/dialog.tsx`, `ui/tabs.tsx`, `ui/accordion.tsx`, `ui/command-menu.tsx`, `ui/toast.tsx`, `ui/skeleton.tsx` (3 exports), plus barrels `ui/index.ts`, `layout/index.ts`, `sections/index.ts`.

Also dead:

- `src/lib/utils.ts` — **entire file** (4 exports: `formatDate`, `formatDateShort`, `slugify`, `truncate`)
- `src/hooks/index.ts` — 4 of 5 hooks unused (`useMediaQuery`, `useDebounce`, `useBodyLock`, `useClickOutside`); only `useInView` is live
- `src/animations/motion-variants.ts` — 5 of 11 variants unused (`fastTransition`, `fadeIn`, `fadeInUp`, `staggerContainer`, `staggerItem`)
- `globals.css` — `bg-grid`, `bg-grid-dark`, `--animate-fade-in`, `--animate-slide-down`, `--shadow-md` all unused
- 4 dead types: `Theme`, `SocialLink`, `SectionProps`, `InputVariant`
- `ui/page-container.tsx` renders a nested `<main>` — correctly unused, since `layout.tsx:70` already provides one

---

## 4. Screenshot Inventory

**Directory:** `/Users/ok/lps/Eng:yusuf/docs/screenshots/current-audit/`
**Count:** **106 PNGs** + `_capture-manifest.json`
**Total size:** ~25 MB
(The manifest records 105 first-pass captures; `48a-developer-mode-SHORTCUT-BROKEN-real-press-does-nothing.png` was added afterwards as evidence for the Developer Mode bug, giving 106 files on disk.)
**Capture method:** headless Chromium (Playwright 1.63.0), `deviceScaleFactor: 2` (2× retina), `reducedMotion: "reduce"`, `animations: "disabled"` for determinism. Desktop 1440×900, tablet 768×1024, mobile 390×844.
**Result:** 105 attempted, 105 succeeded, 0 failed, 0 skipped.
**Historical screenshots overwritten:** none — the directory did not exist before this audit.

### 4.1 Home — desktop light (7)

`01-home-desktop-hero` · `01b-home-desktop-fullpage` · `02-home-desktop-identity` · `03-home-desktop-principles` · `03b-home-desktop-principles-continued` · `04-home-desktop-current-work` · `05-home-desktop-dashboard` · `06-home-desktop-footer`

### 4.2 Home — desktop dark (6)

`07-home-dark-hero` · `08-home-dark-identity` · `09-home-dark-principles` · `10-home-dark-current-work` · `11-home-dark-dashboard` · `12-home-dark-footer`

### 4.3 The Lab / projects — desktop (5)

`13-projects-desktop-landing` · `13b-projects-desktop-fullpage` · `14-projects-desktop-filter-ai` · `15-projects-desktop-flagship-card` · `16-projects-desktop-featured-cards` · `17-projects-desktop-archive`

### 4.4 Digital Wave CRM — full case study, 16 captures

`17b-crm-00-page-top` · `18-crm-01-overview` · `19-crm-02-problem` · `20-crm-03-research` · `21-crm-04-engineering-decisions` · `22-crm-05-constraints` · `23-crm-06-architecture` · `24-crm-07-timeline` · `25-crm-08-challenges` · `26-crm-09-what-did-not-work` · `27-crm-10-results` · `28-crm-11-design-decisions` · `29-crm-12-architecture-evolution` · `30-crm-13-what-id-build-differently` · `31-crm-14-lessons-learned` · `32-crm-15-page-bottom-footer` · `33-crm-16-sticky-nav-in-page`

**All 14 case-study sections captured**, including the 4 that are missing from the sticky nav: `#constraints`, `#failures`, `#design`, `#evolution`.

### 4.5 AI Education Platform — second featured case study, in full (12)

`34-aiep-01-overview` (full-page, 2.0 MB) · `35-aiep-02-problem` · `35-aiep-03-research` · `35-aiep-04-decisions` · `35-aiep-05-architecture` · `35-aiep-06-timeline` · `35-aiep-07-challenges` · `35-aiep-08-results` · `35-aiep-09-hindsight` · `35-aiep-10-lessons` · `36-aiep-99-footer`

### 4.6 Notebook (5)

`37-notebook-index` · `37b-notebook-index-fullpage` · `38-notebook-article-top` · `38b-notebook-article-fullpage` · `39-notebook-article-bottom`

### 4.7 Product pages (12 — each with viewport + full-page)

`40-now` · `40-now-fullpage` · `41-uses` · `41-uses-fullpage` · `42-roadmap` · `42-roadmap-fullpage` · `43-build-log` · `43-build-log-fullpage` · `44-changelog` · `44-changelog-fullpage` · `45-desk` · `45-desk-fullpage`

### 4.8 Interactive features (9)

`46-command-palette-open` · `47-command-palette-search-results` · `48-developer-mode-open` · `49-developer-mode-scrolled` · `48a-developer-mode-SHORTCUT-BROKEN-real-press-does-nothing` · `50-ai-assistant-fab-closed` · `51-ai-assistant-open` · `52-ai-assistant-typed` · `53-ai-assistant-after-response`

### 4.9 Error / utility (2)

`54-404-page` · `55-404-soft-projects-unknown-slug`

### 4.10 Tablet 768 (10)

`60-tablet-home-01` (+bottom) · `61-tablet-projects-01` (+bottom) · `62-tablet-crm-01` (+bottom) · `63-tablet-desk-01` (+bottom) · `64-tablet-notebook-01` (+bottom)

### 4.11 Mobile 390 (22)

`70-mobile-home-01` (+bottom) · `70b-mobile-home-02-identity` · `70c-mobile-home-03-principles` · `70d-mobile-home-04-current-work` · `70e-mobile-home-05-dashboard` · `71-mobile-navigation-open` · `73-mobile-projects-01` (+bottom) · `73b-mobile-projects-02` · `75-mobile-crm-01` (+bottom) · `75b-mobile-crm-02-architecture` · `75c-mobile-crm-03-results` · `78-mobile-desk-01` (+bottom) · `79-mobile-ai-assistant-open` · `80-mobile-notebook-01` (+bottom) · `81-mobile-dark-home-01`

### 4.12 Gaps in the screenshot set

| Requested                                                                                 | Status                                                                    |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Home, all 5 sections, footer                                                              | ✅ complete                                                               |
| The Lab: landing, filtering, flagship, featured, archive                                  | ✅ complete                                                               |
| CRM: all 14 sections + nav/footer                                                         | ✅ complete                                                               |
| One additional featured case study in full                                                | ✅ AI Education Platform complete                                         |
| Notebook index + one full article                                                         | ✅ complete                                                               |
| Now, Uses, Roadmap, Build Log, Changelog, Open Desk                                       | ✅ all 6 complete                                                         |
| ⌘K palette open                                                                           | ✅ complete                                                               |
| Developer Mode open                                                                       | ⚠️ captured, but only via synthetic event — see §5.2                      |
| AI Assistant open                                                                         | ✅ complete                                                               |
| AI Assistant after a **successful** answer                                                | ❌ **IMPOSSIBLE** — no API key; only the failure state is captured (`53`) |
| Dark mode                                                                                 | ✅ complete (6 desktop + 1 mobile)                                        |
| 404                                                                                       | ✅ complete                                                               |
| Responsive: home, projects, CRM, desk, mobile nav                                         | ✅ complete at all 3 widths                                               |
| The 6 remaining case studies (law-firm, aurex, markdown-wiki, cli-task-runner, event-bus) | ❌ **not captured** — only inventory, no screenshots                      |
| The 5 remaining notebook articles                                                         | ❌ **not captured**                                                       |

---

## 5. Broken or Incomplete Functionality

### 5.1 AI Assistant — non-functional, and it leaks infrastructure config to visitors

**Confirmed live failure.** The FAB renders, the panel opens, all 5 suggestion chips render, input accepts text, Enter submits — and then:

```
POST /api/chat  →  HTTP 503
{"error":"AI assistant is not configured. Set OPENAI_API_KEY environment variable."}
```

`ai-assistant.tsx:63-74` reads `err.error` and writes the server's raw string **verbatim** into the assistant bubble. Captured live text:

> "AI assistant is not configured. Set OPENAI_API_KEY environment variable."

`leaks_internals: true` (probe assertion). The user-facing fallback string `"The assistant is not available right now."` at `ai-assistant.tsx:69` is unreachable, because the server always sends a truthy `error`.

**All 5 suggestion chips are therefore non-functional** in the current state.

**This is advertised as shipped.** `changelog.ts:9` (v4.0) lists "AI Portfolio Assistant — intelligent chat interface"; `roadmap.ts:4-8` marks "AI Portfolio Assistant" as `completed`. The deployed production site very likely shows this error to every visitor — see §11.

There is **no mock, no fallback, no graceful degradation, no config probe**. The UI has no awareness of whether the feature is available.

Secondary client bug: if `res.body` is null, `ai-assistant.tsx:77-80` returns early leaving a permanently empty assistant bubble.

### 5.2 Developer Mode — the ⌘⇧D shortcut does not work

**Confirmed by event-level probe.** With Shift held, browsers report an **uppercase** `key`:

```
Playwright Meta+Shift+D -> [{key:"D", meta:true, ctrl:false, shift:true}, ...]
Playwright Meta+k       -> [{key:"k", meta:true, ...}]
```

`dev-mode.tsx:17` compares against lowercase:

```ts
if (e.metaKey && e.shiftKey && e.key === shortcut.key)   // shortcut.key === "d"
```

`"D" === "d"` is false → the handler never fires. Probe result:

```
devmode open (real Meta+Shift+D):            false
devmode open (synthetic lowercase 'd'):      true
```

`48-developer-mode-open.png` and `49-developer-mode-scrolled.png` were captured by dispatching a synthetic `KeyboardEvent` with `key: "d"`. `48a-developer-mode-SHORTCUT-BROKEN-real-press-does-nothing.png` documents that the real shortcut does nothing.

**Second defect:** `dev-mode.tsx:17` checks only `e.metaKey`, never `e.ctrlKey`. Even after fixing the case bug, ⌘⇧D would be macOS-only. (Note `command-palette.tsx:52` also listens for ⌘⇧D purely to close itself — that part is harmless and arguably intended, but it also does not handle `ctrlKey`.)

**Third defect — stale data, now confirmed live.** The overlay renders:

```
Commit | 193526a | Branch | main | Deployment | Vercel (Production) | Built | 2026-09-30
```

`193526a` is the _template_ commit. Actual HEAD is `ca29206`. `Built` uses `new Date()` evaluated at module load (`dev-mode.tsx:115`), so on prerendered pages it is **frozen at build time**, not "now".

### 5.3 Case-study sticky nav is missing 4 sections that exist on the page

`sticky-nav.tsx:6-17` hardcodes 10 anchors. The page renders **14** `<section id>` targets. Missing from the nav:

| Section                               | Page line                    |
| ------------------------------------- | ---------------------------- |
| `#constraints`                        | `case-study-content.tsx:260` |
| `#failures` (What Did Not Work)       | `:361`                       |
| `#design` (Design Decisions)          | `:383`                       |
| `#evolution` (Architecture Evolution) | `:419`                       |

All four are in the user's requested screenshot list, so this section of the UI is knowingly incomplete.

### 5.4 Three case studies render visibly empty sections — **confirmed in the live DOM**

`case-study-content.tsx:100` and `:198` render `<section id="research">` and `<section id="challenges">` **without a `.length` guard**, while `constraints` / `failureAnalysis` / `designDecisions` / `evolution` all _are_ guarded. Empty arrays in data therefore produce a heading with nothing under it.

DOM probe result — sections whose body text is under 40 chars after removing the heading:

```
/projects/markdown-wiki       -> ["research :: Research"]
/projects/cli-task-runner     -> ["research :: Research", "challenges :: Challenges"]
/projects/event-bus-prototype -> ["research :: Research", "challenges :: Challenges"]
```

Root cause: `types/index.ts:73,77` type `research` and `challenges` as **required** `string[]`, which an empty array satisfies. There is no compile-time protection and no render-time guard. 5 empty arrays total (`projects.ts:696,766,798,828,860`).

### 5.5 Referenced assets that 404

| Asset           | Referenced at                      | Live status                                                                                                                                                                                       |
| --------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/og.png`       | `constants/index.ts:9` (`ogImage`) | **404** — and `siteConfig.ogImage` is **never read** by `layout.tsx`; the `openGraph` block sets no `images`. No `opengraph-image` file convention exists. **Social cards render with no image.** |
| `/icon-192.png` | `manifest.ts:14`                   | **404**                                                                                                                                                                                           |
| `/icon-512.png` | `manifest.ts:19`                   | **404**                                                                                                                                                                                           |

`public/` contains only 5 unreferenced `create-next-app` SVGs: `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`.

### 5.6 No `global-error.tsx`

A failure inside `layout.tsx` itself renders Next's unstyled default error page, bypassing the designed 500.

### 5.7 `loading.tsx` is effectively dead

Every page is a client component with no Suspense boundary and nothing to suspend on. `loading.tsx` will not render in practice.

### 5.8 `next/image` is never used

Zero `<Image>` / `next/image` imports in `src/`, while `next.config.ts:28` sets `remotePatterns: [{ hostname: "**" }]` — an allow-all image proxy configuration for an unused feature (see §11).

---

## 6. Fictional / Placeholder / Unverifiable Content

**Searched for:** `TODO`, `FIXME`, `XXX`, `HACK`, `WIP`, `lorem`, `ipsum`, `coming soon`, `under construction`, `example.com`, `your-`, `yourusername`, `johndoe`, `test@`.
**Result: 0 matches for all of them.** There are no `TODO` markers and no lorem ipsum anywhere.

### 6.1 Placeholder domains in data — 6 URLs, all currently invisible

| File:line         | Value                             | Rendered?         |
| ----------------- | --------------------------------- | ----------------- |
| `projects.ts:18`  | `https://digitalwave.app`         | ❌ never rendered |
| `projects.ts:314` | `https://edu-ai.app`              | ❌ never rendered |
| `projects.ts:583` | `https://aurex-motors.vercel.app` | ❌ never rendered |
| `projects.ts:687` | `https://github.com`              | ❌ never rendered |
| `projects.ts:757` | `https://github.com`              | ❌ never rendered |
| `projects.ts:819` | `https://github.com`              | ❌ never rendered |

`Project.links.live` and `Project.links.source` have **zero `.tsx` references** — `case-study-content.tsx` renders no Live/Source link at all. These are landmines: wiring them up is a one-line change that would ship 3 non-resolving domains and 3 links to `github.com`'s homepage.

### 6.2 No social links anywhere

`siteConfig.socialLinks` is `[]`. `linkedin.com`, `twitter.com`/`x.com`, `dribbble.com`, `beance.com` — **0 occurrences** anywhere in the codebase. For a portfolio sent to recruiters, the absence of any GitHub, LinkedIn, or X link is a significant gap given the repo now exists on GitHub.

### 6.3 Unverifiable metric claims — 44+ instances

Concentrated in `constants/projects.ts`. Representative samples quoted verbatim:

| Line                  | Claim                                                                                                                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `projects.ts:188`     | `"99.97% uptime since GA launch (measured over 6 months)."`                                                                                                                                   |
| `projects.ts:11`      | `"A production CRM serving 12,000+ sales professionals. Handles 2M+ contacts..."`                                                                                                             |
| `projects.ts:184`     | `"Average page load reduced from 8s to under 1s (92% improvement)."`                                                                                                                          |
| `projects.ts:222`     | `"...discovered 15% of records had corrupted or missing fields during migration"`                                                                                                             |
| `projects.ts:319`     | `"...tested with 200+ students in a beta programme, with 85% reporting better concept retention... 50+ AI-generated content requests per user session with a 3-second median response time."` |
| `projects.ts:328`     | `"...reduced hallucination rates from 12% to 2%."`                                                                                                                                            |
| `projects.ts:441`     | `"85% of users reported improved concept retention (self-reported survey, n=142)."`                                                                                                           |
| `projects.ts:443`     | `"90% reduction in hallucination rate after two-pass verification system (from 12% to ~1.2%)."`                                                                                               |
| `projects.ts:550`     | `"This feature alone drove adoption from 30% to 85% in the first month."`                                                                                                                     |
| `projects.ts:554`     | `"1,200+ documents generated per month with zero formatting errors."`                                                                                                                         |
| `projects.ts:555`     | `"85% attorney adoption within 60 days of rollout."`                                                                                                                                          |
| `projects.ts:588`     | `"...processes 15,000+ monthly service appointments and tracks 2,000+ vehicles in inventory."`                                                                                                |
| `projects.ts:661`     | `"Service appointment no-shows reduced by 30% (automated SMS reminders)."`                                                                                                                    |
| `notebook.ts:49`      | Title: `"What I learned from shipping to production 50 times"`                                                                                                                                |
| `notebook.ts:54`      | `"I have shipped over 50 production releases in the past 18 months across three platforms."`                                                                                                  |
| `index.ts:7`          | Meta description: `"...a CRM serving 12,000+ users."`                                                                                                                                         |
| `current-work.tsx:19` | `"A CRM serving 12,000+ users with role-based access control..."`                                                                                                                             |

**Credit where due:** the two most aggressive claims carry their own disclaimers —

- `projects.ts:190` — `"Note: these metrics are from production monitoring (Datadog) and internal surveys. No external audit has been conducted."`
- `projects.ts:444` — `"Note: these are beta metrics. A formal educational study has not been conducted."`

**However**, both render as ordinary result bullets with **no `::` prefix and no visual distinction** (`case-study-content.tsx:223-225`) — a reader cannot tell them apart from the bold numbers above them.

**Also unverifiable and asserted nowhere else:**

- `dashboard.tsx:8-13` — `Technologies: 12`, `Years Building: 8`. The `max` denominators (12/6/20/12) are **invented purely to draw progress bars** and imply targets ("12 projects", "20 technologies") stated nowhere. The `value: 7` and `value: 3` figures do match `projects.length` and the three `Live in Production` entries.
- `dev-mode.tsx:94-95` — `"Build Time": "< 3s"`, `"Bundle Size": "Optimized"`. Unfalsifiable; "Optimized" is not a measurement.
- `dev-mode.tsx:68` — `"Rendering": "Static Generation (SSG)"`. Inaccurate: there is a dynamic route (`/api/chat`) and `sitemap.ts:31` calls `new Date()`.
- `dev-mode.tsx:66-70` — hardcoded version strings for Next.js, Framer Motion, Tailwind, Node.

### 6.4 Cross-source factual contradictions

| Claim A                                                                         | Claim B                                                                                                           |
| ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `constants/index.ts:5` — `"Yusuf — Staff Engineer"`                             | `manifest.ts:5,7` — `"Yusuf — Software Engineer"` / `"Software Engineer building intelligent systems."`           |
| `constants/index.ts:5` — "Staff-level full-stack engineer"                      | `now.ts:9-11` — "Systems thinking", "Rust — building a small CLI tool", "MIT 6.824 labs"                          |
| `dev-mode.tsx:65` — Version `"v1.0"`                                            | `changelog.ts:5` — `"v4.0"`; `package.json:3` — `"0.1.0"`                                                         |
| `dev-mode.tsx:71` — Font `"Inter + JetBrains Mono"`                             | `layout.tsx:13,18` loads **Geist / Geist_Mono**; `uses.ts:23` says "JetBrains Mono" — a 4-way conflict (see §7.1) |
| `dashboard.tsx:17` — Backend: `"Python, Go, Node.js"`                           | `api/chat/route.ts:35` — `"NestJS, Express, FastAPI (Python), Go"` (no Node)                                      |
| `current-work.tsx:20` — CRM tech `["React","Node.js","PostgreSQL","WebSocket"]` | `projects.ts:16` — `["Next.js","NestJS","PostgreSQL","Redis","Docker","AWS ECS","Clerk","OpenAI"]`                |

**4 sources of truth for the same content:** `src/constants/*`, `sections/current-work.tsx:12-40` (2 of its 3 projects don't exist in `constants/projects.ts` at all), `sections/principles.tsx:9-40`, and a 48-line `systemPrompt` literal at `api/chat/route.ts:4-52` that duplicates the content and covers **only 4 of the 7 projects**.

---

## 7. Visual Inconsistencies

_All items in this section are inferred from computed styles and DOM structure, not from visual review. See §0._

### 7.1 The typography system is entirely broken — **confirmed by computed style**

This is the single most consequential CSS defect found.

```
globals.css:25   --font-sans: var(--font-inter);        ← --font-inter NEVER DEFINED
globals.css:26   --font-mono: var(--font-jetbrains-mono); ← NEVER DEFINED
layout.tsx:14    defines --font-geist-sans                 ← defined
layout.tsx:19    defines --font-geist-mono                 ← defined
```

Live computed values on `/`:

```
--font-sans                       : ""      (resolves to nothing)
--font-mono                       : ""      (resolves to nothing)
--font-inter                      : (EMPTY/UNDEFINED)
--font-jetbrains-mono             : (EMPTY/UNDEFINED)
--font-geist-sans                 : (defined)
--font-geist-mono                 : (defined)

h1  computed font-family : -apple-system, "system-ui", "Segoe UI", Roboto, "Helvetica Neue",
                            "Noto Sans", Arial, sans-serif, …          ← Tailwind default stack
body computed font-family : -apple-system, "system-ui", …
mono computed font-family : -apple-system, "system-ui", …              ← NOT A MONO STACK
```

**Consequences:**

1. Every heading and body text renders in the browser/OS system font, not Geist.
2. **Every `font-mono` utility renders in a proportional font.** This is used for `.section-label`, the Dev Mode tables, tag chips, monospace metrics, and the command-palette type labels — the entire "engineering/blueprint" typographic voice of the design is absent.
3. **Two woff2 files (29,288 B + 23,108 B = ~52 KB) are downloaded on every page and never used.**

This single 2-line token mismatch produces 4 distinct visible symptoms and is the reason the design likely does not look the way the design system intends.

### 7.2 Other inconsistencies

| Issue                                                                                                                                                                     | Evidence                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Section-label accent rule (`.section-label::before`) is monospace-dependent → also affected by §7.1                                                                       | `globals.css:129`                   |
| Footer "Elsewhere" column is `navItems.slice(4)` = Uses + Open Desk — a column labelled "Elsewhere" containing internal nav items, while there is no social column at all | `footer.tsx:45`                     |
| `AGENTS.md` documents the hero CTA subject as `Download%20Brain`; code uses `Let's%20work%20together`                                                                     | `hero.tsx:60`                       |
| `AGENTS.md` states the site is deployed at `yusuf-portfolio-one.vercel.app`; `siteConfig.url` says `yusuf.dev`                                                            | —                                   |
| Unencoded apostrophe in `hero.tsx:60` mailto `subject=`                                                                                                                   | `'` is not valid unencoded in a URI |
| `navbar.tsx:120` and `hero.tsx:60` hardcode `hello@yusuf.dev` instead of using the `EMAIL` constant                                                                       | duplication                         |

---

## 8. Mobile Issues (390px)

### 8.1 `/uses` has 87px horizontal overflow — **confirmed**

```
documentElement.scrollWidth = 477
documentElement.clientWidth = 390
overflow = 87px
```

**Root cause isolated:** `src/app/uses/page.tsx:62` applies `shrink-0` to a flex child:

```jsx
<span className="text-small text-text-muted dark:text-surface/50 shrink-0 text-right">
```

`shrink-0` prevents the flex item from shrinking, so long description strings cannot wrap within the available width. The overflowing strings are:

- `"Format on save, bracket pair colorization, minimap off"` → right edge **476px**
- `"Terraform for AWS, Docker for local development"` → **466px**
- `"Architecture discussions, code review, technical writing"` → **466px**
- `"Vim, ESLint, Prettier, Tailwind CSS IntelliSense"` → **435px**
- `"Datadog for APM, Sentry for error tracking"` → **411px**
- `"Mechanical keyboard, Gateron Brown switches"` → **428px**

The `fixed` header/footer elements stretch to 477px as a _symptom_ of the document being 477px wide, not the cause. All 10 other probed routes measured **0px overflow**.

### 8.2 Tap targets under 32px

Measured on `/uses` at 390px:

| Element                                                                       | Size                            |
| ----------------------------------------------------------------------------- | ------------------------------- |
| Skip-to-content link                                                          | 1×1 (visually hidden — correct) |
| Navbar "Yusuf" wordmark                                                       | 48×27                           |
| Mobile menu links ("Home", "The Lab", "Notebook", "Now", "Uses", "Open Desk") | 342×**21**                      |
| Footer email links                                                            | 342×21 and 93×18                |

The mobile nav links are full-width (342px) so horizontal accuracy is fine, but **21px height falls short of the 44px iOS / 48px Android guidance**, and the footer's 18px email link is well below it.

### 8.3 Mobile body scroll not locked

Probe result when the mobile menu is open: `body { overflow: visible }`. The nav overlay does not lock background scroll. Whether this is intentional (the menu may be a full-height flex container that scrolls itself) could not be confirmed without visual review.

### 8.4 Good news

- **0px horizontal overflow** on `/`, `/projects`, `/projects/digital-wave-crm`, `/desk`, `/notebook`, `/now`, `/roadmap`, `/build-log`, `/changelog`.
- Mobile nav opens correctly and shows all 5 secondary links.
- No console errors and no page errors on any mobile route.

---

## 9. Accessibility Concerns

### 9.1 What passes (measured on 11 routes)

| Check                               | Result                                              |
| ----------------------------------- | --------------------------------------------------- |
| `lang` attribute                    | `en` on all ✅                                      |
| Skip-to-content link present        | ✅ on all 11 routes                                 |
| Exactly one `<h1>`                  | ✅ on all 11 routes                                 |
| Landmarks                           | `main`=1, `nav`≥1, `header`=1, `footer`=1 on all ✅ |
| Images without `alt`                | 0 ✅                                                |
| Buttons without accessible name     | 0 ✅                                                |
| Inputs without label                | 0 ✅                                                |
| `aria-current="page"` on active nav | ✅ correct                                          |
| Command palette `role="dialog"`     | present                                             |
| AI assistant FAB `aria-label`       | present                                             |

### 9.2 Concerns

| Issue                                                              | Detail                                                                                                                                                                                                                           |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **No `aria-live` on the AI message list**                          | Streaming responses are announced to nobody. `ai-assistant.tsx` has no live region.                                                                                                                                              |
| **Focus trap absent in the command palette**                       | The palette is `role="dialog"` but does not trap Tab, and `Escape` is the only dismissal.                                                                                                                                        |
| **No `aria-modal="true"` verified on the palette**                 | The probe did not confirm it.                                                                                                                                                                                                    |
| **No `aria-modal` / focus management on the AI panel or Dev Mode** | Dev Mode is a full-screen `fixed` overlay with no `role="dialog"`, no focus trap, no focus restore. Keyboard users can tab into the page behind it.                                                                              |
| **Theme toggle has no accessible name** in the mobile-menu variant | The desktop `IconButton` is fine (0 unnamed buttons measured), but the mobile menu renders its own button (`navbar.tsx:120` region) — worth manual verification.                                                                 |
| **`⌘⇧D` is macOS-only**                                            | `dev-mode.tsx:17` checks `metaKey` but never `ctrlKey`. Windows/Linux keyboard and screen-reader users cannot open it at all.                                                                                                    |
| **Motion is not gated by user preference in JS**                   | `globals.css` has a `prefers-reduced-motion` block, and captures used `reducedMotion: "reduce"` — but framer-motion animations are JS-driven and do not automatically respect it. No `useReducedMotion()` hook is used anywhere. |
| **Sticky nav scroll targets**                                      | `sticky-nav.tsx` calls `scrollIntoView` without a header offset; sections use `scroll-mt-24`, which may or may not be sufficient.                                                                                                |
| **`role="alertdialog"` on a non-alert dialog**                     | `ui/dialog.tsx:…` uses `role="alertdialog"` (dead file, but wrong if revived).                                                                                                                                                   |
| **No `global-error.tsx`**                                          | Layout-level crashes produce an unstyled page.                                                                                                                                                                                   |

---

## 10. Performance Concerns

Measured against the **local production build** (`next start`), 1440×900, 2× DPR.

| Metric                 | `/`         | `/projects` | `/projects/digital-wave-crm` | `/desk` |
| ---------------------- | ----------- | ----------- | ---------------------------- | ------- |
| TTFB                   | 30 ms       | 16 ms       | 5 ms                         | 8 ms    |
| First Contentful Paint | 200 ms      | 64 ms       | 36 ms                        | 52 ms   |
| **LCP**                | **1404 ms** | 88 ms       | 36 ms                        | 868 ms  |
| CLS                    | **0.0000**  | 0.0000      | 0.0000                       | 0.0000  |
| DOMContentLoaded       | 178 ms      | 47 ms       | 18 ms                        | 39 ms   |
| Load event             | 226 ms      | 48 ms       | 19 ms                        | 39 ms   |
| DOM nodes              | 302         | 292         | 553                          | 158     |
| Requests (home)        | 44          | —           | —                            | —       |
| JS/CSS transfer (home) | ~20 KB      | —           | —                            | —       |

### Concerns

1. **Home LCP is 1404 ms** — 14× slower than `/projects` (88 ms) despite a similar page weight. Cause: the hero's `transition={{ duration: 0.8 }}` entrance animation on an `opacity` wrapper plus the staggered `heroContainer` sequence. LCP is being gated on an animation. `prefers-reduced-motion` does not disable it (see §9.2).
2. **`/desk` LCP 868 ms** — same pattern, smaller page.
3. **~52 KB of woff2 fonts downloaded and never rendered** (§7.1). Pure waste on every page load.
4. **Only `reduce`-motion was tested.** The 21–22 static chunks and 44 requests are reasonable; the two `optimizePackageImports` targets are appropriate.
5. CLS is **0.0000 on all four routes** — genuinely good, no layout shift.
6. No `next/image` usage means the pages are image-free and light; this is an asset-light design, which is a strength.

---

## 11. Security Concerns

### 11.1 CRITICAL — unauthenticated, unmetered, billable LLM proxy

`src/app/api/chat/route.ts` has:

- **No authentication**
- **No rate limiting**
- **No origin/referer check**
- **No per-user quota**
- **No request schema validation** — `const { messages } = await req.json()` (L65) accepts any shape; `messages.slice(-10)` at L71 throws on `undefined` → caught → 500
- **No timeout / `maxDuration`**
- Uses the legacy `max_tokens` param and the legacy `.chat.completions` surface

`robots.ts:10` sets `Disallow: /api/`, but **robots.txt is an SEO hint, not access control.**

Any anonymous visitor who knows the URL can drive arbitrary paid OpenAI calls, including prompt injection. The `systemPrompt` (L4-52) instructs the model to say "I don't have information about that" — but that is a soft guardrail, not a security boundary.

This is the single highest-risk item in the codebase.

### 11.2 Security headers — partial

Configured in `next.config.ts:3-20` (verified present on live responses):

| Header                   | Value                             |
| ------------------------ | --------------------------------- |
| `X-Frame-Options`        | `DENY`                            |
| `X-Content-Type-Options` | `nosniff`                         |
| `Referrer-Policy`        | `strict-origin-when-cross-origin` |
| `X-DNS-Prefetch-Control` | `on`                              |

Missing: `Content-Security-Policy` (the highest-value omission — feasible here since the site injects no raw HTML and renders no third-party content), `Permissions-Policy`, and an explicit HSTS (Vercel supplies `strict-transport-security: max-age=63072000; includeSubDomains; preload` on the live deployment, so this is covered in prod but not in local dev).

### 11.3 `X-Powered-By` exposure

- **Locally**: present on every response (`X-Powered-By: Next.js`). `poweredByHeader` is not set in `next.config.ts`.
- **On Vercel production**: **not present** (Vercel strips it at the edge). So this is a local-dev-only observation.

### 11.4 Over-broad image proxy configuration

`next.config.ts:28` — `remotePatterns: [{ protocol: "https", hostname: "**" }]` permits optimization/proxying of **any** HTTPS host. `next/image` is never used, so this is dead configuration that also happens to be the broadest possible allowance.

### 11.5 Secret handling

- `.env.local` is present and gitignored (created by `vercel link`); it contains a `VERCEL_OIDC_TOKEN`. No secret values were read, printed, or transmitted during this audit.
- No `.env.example` exists, so the required `OPENAI_API_KEY` is undocumented anywhere in the repo.
- No secrets are hardcoded in `src/`.

---

## 12. SEO Concerns

### 12.1 CRITICAL — every canonical URL points to a different person's website

`constants/index.ts:8` sets `siteConfig.url = "https://yusuf.dev"`. Live probe:

```
$ curl -sI https://yusuf.dev
HTTP/2 200
server: GitHub.com
$ curl -s https://yusuf.dev | grep <title>
<title>Yusuf Çakal</title>
```

**`yusuf.dev` is a real, live GitHub Pages site belonging to a different person ("Yusuf Çakal").** It is not this portfolio.

This value is the root of every SEO URL on the site:

| Output                                    | Value                           | Effect                                                 |
| ----------------------------------------- | ------------------------------- | ------------------------------------------------------ |
| `layout.tsx:24` `metadataBase`            | `https://yusuf.dev`             | all relative OG/Twitter URLs resolve to the wrong host |
| `og:url` (verified on live prod)          | `https://yusuf.dev`             | social shares will claim the wrong canonical URL       |
| `sitemap.xml` — **all 22 `<loc>` values** | `https://yusuf.dev/...`         | every sitemap entry points at another website          |
| `robots.txt` `Sitemap:`                   | `https://yusuf.dev/sitemap.xml` | points at another website                              |

**Actual deployment is** `https://yusuf-portfolio-one.vercel.app` (`.vercel/project.json` → `projectName: "yusuf-portfolio"`). Either the constant is wrong or a custom domain is intended but not yet attached.

### 12.2 Missing social image

- `siteConfig.ogImage = "/og.png"` → **404**.
- `ogImage` is **never read** by `layout.tsx`; the `openGraph` block sets no `images`.
- Verified on live production: `og:title`, `og:description`, `og:url`, `og:site_name`, `og:locale`, `og:type` are present — **but no `og:image`**.
- Result: **every social share renders with no image.**

### 12.3 Title inconsistency

`siteConfig.title = "Yusuf — Staff Engineer"` vs `manifest.ts:5` `"Yusuf — Software Engineer"` and `manifest.ts:7` `"Software Engineer building intelligent systems."` Google reads both.

### 12.4 Per-page metadata missing

`generateMetadata` exists only on the two `[slug]` routes. **9 of 11 indexable pages have no page-specific title or description** — `/`, `/projects`, `/notebook`, `/now`, `/uses`, `/desk`, `/roadmap`, `/build-log`, `/changelog` all inherit the identical root title and description. Verified: all 22 sitemap URLs are discoverable but 9 share one title.

### 12.5 Manifest icons 404

`manifest.webmanifest` advertises `/icon-192.png` and `/icon-512.png`; both return **404** (verified on live production). PWA install will produce a broken icon.

### 12.6 Other

- No `opengraph-image` / `twitter-image` file convention.
- No canonical `<link>` tags are emitted (no `alternates.canonical` in `layout.tsx`).
- `noindex` is not set anywhere; the intent appears to be public indexing, which is correct.
- `/roadmap`, `/build-log`, `/changelog` are in the sitemap but have **zero internal links** (§2.2) — a crawl-path weakness.
- No `global-error.tsx` (§5.6).

---

## 13. Technical Debt

| #   | Item                                                                                                                                      | Location                                                                                    | Severity    |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ----------- |
| 1   | Broken font token chain — entire typography system inert                                                                                  | `globals.css:25-26` vs `layout.tsx:14,19`                                                   | **Blocker** |
| 2   | Open unauthenticated LLM proxy                                                                                                            | `api/chat/route.ts`                                                                         | **Blocker** |
| 3   | `OPENAI_API_KEY` unset; error string leaked to users; feature marketed as complete                                                        | `.env.local`, `ai-assistant.tsx:69`, `changelog.ts:9`, `roadmap.ts:4-8`                     | **Blocker** |
| 4   | `siteConfig.url` → a different person's live website                                                                                      | `constants/index.ts:8`                                                                      | **Blocker** |
| 5   | Soft-404: unknown `[slug]` returns cacheable HTTP 200                                                                                     | `projects/[slug]/page.tsx`, `notebook/[slug]/page.tsx`                                      | High        |
| 6   | 5 empty arrays render visible empty sections; no `.length` guard; typed as required                                                       | `projects.ts:696,766,798,828,860`; `types/index.ts:73,77`; `case-study-content.tsx:100,198` | High        |
| 7   | 3 referenced assets 404; `ogImage` never wired into metadata                                                                              | `index.ts:9`, `manifest.ts:14,19`, `layout.tsx:27-34`                                       | High        |
| 8   | 3 pages unreachable by any link                                                                                                           | `constants/index.ts:12-19`                                                                  | High        |
| 9   | Dev Mode shortcut broken (case bug) + macOS-only                                                                                          | `dev-mode.tsx:17`                                                                           | High        |
| 10  | Stale hardcoded data in Dev Mode (commit, version, font, rendering)                                                                       | `dev-mode.tsx:65,68,71,94,95,112,115`                                                       | Medium      |
| 11  | `/uses` 87px mobile overflow (`shrink-0`)                                                                                                 | `uses/page.tsx:62`                                                                          | Medium      |
| 12  | Sticky nav missing 4 of 14 sections                                                                                                       | `sticky-nav.tsx:6-17`                                                                       | Medium      |
| 13  | No CSP / Permissions-Policy                                                                                                               | `next.config.ts:3-20`                                                                       | Medium      |
| 14  | 9 pages lack page-specific metadata                                                                                                       | 9 × `page.tsx`                                                                              | Medium      |
| 15  | 4 competing sources of truth for project/principle content                                                                                | `constants/*`, `current-work.tsx`, `principles.tsx`, `api/chat/route.ts:4-52`               | Medium      |
| 16  | 17 dead component files + 3 dead barrels                                                                                                  | `src/components/ui/*`                                                                       | Medium      |
| 17  | Dead `lib/utils.ts` (entire), 4 dead hooks, 5 dead motion variants, 5 dead CSS utilities, 4 dead types                                    | multiple                                                                                    | Medium      |
| 18  | `remotePatterns hostname: "**"` for an unused image feature                                                                               | `next.config.ts:28`                                                                         | Medium      |
| 19  | 44+ unverifiable metric claims; 2 disclaimers render as normal bullets                                                                    | `constants/projects.ts`                                                                     | Medium      |
| 20  | 6 placeholder URLs in dead data fields (3× bare `github.com`)                                                                             | `projects.ts:18,314,583,687,757,819`                                                        | Medium      |
| 21  | `README.md` is `create-next-app` boilerplate; wrong path (`app/page.tsx`); `OPENAI_API_KEY` undocumented; no `LICENSE`; no `.env.example` | `README.md`                                                                                 | Medium      |
| 22  | Dashboard progress bars use invented `max` denominators                                                                                   | `dashboard.tsx:8-13`                                                                        | Medium      |
| 23  | 3 version numbers on one site (v0.1.0 / v1.0 / v4.0)                                                                                      | `package.json`, `dev-mode.tsx:65`, `changelog.ts:5`                                         | Low         |
| 24  | Hardcoded `mailto` bypassing `EMAIL`; unencoded `'` in subject                                                                            | `navbar.tsx:120`, `hero.tsx:60`                                                             | Low         |
| 25  | `Stack` uses dynamic `` `gap-${gap}` `` — would break if revived                                                                          | `stack.tsx:45`                                                                              | Low         |
| 26  | No `global-error.tsx`                                                                                                                     | —                                                                                           | Low         |
| 27  | `loading.tsx` unreachable (no Suspense boundaries)                                                                                        | `loading.tsx`                                                                               | Low         |
| 28  | `now.ts` / `uses.ts` untyped; `uses/page.tsx:8-14` re-declares keys                                                                       | —                                                                                           | Low         |
| 29  | `Project.status` / `Project.tech` populated for all 7 projects but never rendered from `constants`                                        | `projects.ts`                                                                               | Low         |
| 30  | `constraints.budget` declared, never populated, never rendered                                                                            | `types/index.ts:82`, `case-study-content.tsx:265-354`                                       | Low         |
| 31  | Entire project is 1 commit; `/build-log` (6 entries) and `/changelog` (6 versions) have no git counterpart                                | git history                                                                                 | Low         |
| 32  | Vercel not connected to GitHub — no auto-deploy, no PR previews                                                                           | Vercel settings                                                                             | Low         |
| 33  | `docs/` untracked; no CI workflow                                                                                                         | repo                                                                                        | Low         |
| 34  | `AGENTS.md` documents `Download%20Brain` CTA; code says `Let's work together`                                                             | `hero.tsx:60`                                                                               | Low         |

**Not present (checked, clean):** no `TODO`/`FIXME`/`HACK` markers; no lorem ipsum; no `.only`/`.skip` tests; no `console.log` left in components; no `any` types in `src/`; no committed secrets; no `next lint` deprecation; no `noUncheckedIndexedAccess` violations (tsconfig enables it and tsc passes).

---

## 14. What Was Completed Previously

Reconstructed from `AGENTS.md`, `/build-log`, `/changelog`, and the code itself. **Note: this is the project's self-reported history, not git history.**

| Phase | Reported content                                                                                                                                                                        | Corroborated by code?                                                                                                          |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 1     | Scaffold, ESLint/Prettier/Husky/lint-staged, folder structure, color/typography/spacing system, 20 UI components, motion variants, dark mode, navbar, footer, SEO routes, global styles | ✅ All present. Note: 20 UI components built, **17 of them never used.**                                                       |
| 1.5   | Three creative directions evaluated; "Concept C — Intelligent Systems" approved                                                                                                         | Not verifiable from code                                                                                                       |
| 2     | Full landing experience — Hero, Identity, Principles, Current Work, Dashboard                                                                                                           | ✅ All 5 present                                                                                                               |
| 2.5   | Positioning/heading/spacing polish; section dividers added then removed                                                                                                                 | ✅ Consistent with code                                                                                                        |
| 2.75  | Dot-grid signature motif, type-scale refinement, `.section-label`, GridReveal, copy refinement, footer tagline                                                                          | ✅ All present (`bg-dot`, `.section-label`, `grid-reveal.tsx`, "Production systems. Precision engineering. Quiet confidence.") |
| 3     | Multi-page expansion: 7 case studies, 6 notebook entries, Now/Uses/Roadmap/Build Log/Changelog/Desk                                                                                     | ✅ All present and rendering                                                                                                   |
| 4     | Command palette, Dev Mode, AI Assistant, API route                                                                                                                                      | ⚠️ Built, but ⌘⇧D broken and AI Assistant non-functional                                                                       |
| 4.5   | "Obsessive refinement" — filler copy removed, dead variants removed, metrics corrected, reduced-motion reset, `<main>` landmark                                                         | ✅ Mostly corroborated                                                                                                         |
| 5     | "Hiring readiness" — specific title/description, social links removed, `error.tsx`, security headers, sitemap fix, case-study trust sections (constraints/failures/design/evolution)    | ✅ Corroborated, but the sitemap fix introduced the `yusuf.dev` problem (§12.1)                                                |
| 6     | "Brutal review" — skip link, `aria-current`, robots `/api/` disallow, dead code removal, notebook word-boundary truncation                                                              | ✅ Present in the single commit `ca29206`                                                                                      |

**The most important structural observation:** phases 4.5, 5, and 6 each _added_ trust and polish (disclaimers, constraints, failure analysis, design decisions, evolution, skip links, a11y). The case-study depth is genuinely the strongest asset in the project. But the same phases introduced or failed to fix the four blockers in §13, and one of them (the Phase 5 "sitemap fix") **created** the `yusuf.dev` misconfiguration.

---

## 15. What Still Needs to Be Completed Before a Real v1.0 Launch

Ordered by dependency and severity. **No implementation has been performed — this is a recommendation list only.**

### Must fix before launch (blockers)

1. **Repair the font token chain** (`globals.css:25-26` → point at `--font-geist-sans` / `--font-geist-mono`, or rename the layout vars). This single change restores the entire intended typography system and eliminates ~52 KB of unused font downloads. Everything visual downstream depends on it.
2. **Set `OPENAI_API_KEY`** in Vercel project settings — **or** hide the AI Assistant behind a config probe so it never renders when unconfigured. Never surface `OPENAI_API_KEY` text to a visitor. Until resolved, also correct `changelog.ts:9` and `roadmap.ts:4-8` which claim the feature is shipped.
3. **Secure `/api/chat`**: add rate limiting, a request schema check, `maxDuration`, and a time budget. Consider removing the endpoint entirely — for a static portfolio an LLM proxy is a large cost and risk surface for a small payoff.
4. **Fix `siteConfig.url`**. If the intended domain is `yusuf.dev`, that domain belongs to someone else and must be replaced. If the real domain is the Vercel URL, update the constant and rebuild — this fixes `metadataBase`, all 22 sitemap `<loc>` values, the robots `Sitemap:` pointer, and `og:url` simultaneously.

### High priority

5. Add `export const dynamicParams = false` to both `[slug]` routes so unknown slugs return a real 404.
6. Add `.length` guards for `research` and `challenges` in `case-study-content.tsx` (or make them optional in the type) to eliminate 5 visibly empty sections.
7. Create the missing assets (`og.png` as a real 1200×630 image, `icon-192.png`, `icon-512.png`) and actually wire `ogImage` into the `openGraph` block.
8. Fix the Dev Mode shortcut: compare `e.key.toLowerCase() === "d"` and accept `e.metaKey || e.ctrlKey`.
9. Either add `/roadmap`, `/build-log`, `/changelog` to `siteConfig.navItems` (or a footer/secondary-nav group), or remove them from `sitemap.ts`. Do not leave 3 sitemap pages with zero internal links.
10. Fix the `/uses` mobile overflow (`uses/page.tsx:62` — remove `shrink-0` or allow wrapping).

### Medium priority

11. Add `Content-Security-Policy` and `Permissions-Policy` to `next.config.ts`.
12. Add per-page `generateMetadata` to the 9 pages that lack it, or accept that they intentionally share the root metadata (but then the sitemap should not list them as distinct pages with equal priority).
13. Reconcile the 4 sources of truth — make `current-work.tsx` and the `api/chat` system prompt derive from `src/constants/*` instead of duplicating them.
14. Add the 4 missing sections to `sticky-nav.tsx` so it matches the 14 rendered anchors.
15. Remove the 17 dead component files, the 3 dead barrels, `lib/utils.ts`, 4 dead hooks, 5 dead motion variants, and 5 dead CSS utilities. This roughly halves the component surface.
16. Delete `remotePatterns` (no `next/image` usage) or keep it scoped to real hosts.
17. Decide what to do about the 44+ unverifiable metrics. Options: keep them with visible disclaimers, soften them, or remove them. Also visually distinguish the 2 existing disclaimer strings so they read as caveats, not results.
18. Either populate the 6 placeholder URLs (`digitalwave.app`, `edu-ai.app`, `aurex-motors.vercel.app`, 3× `github.com`) with real targets, or delete the dead `links.live` / `links.source` fields so the landmines are gone.
19. Add a `LICENSE`, rewrite `README.md` (correct path, document `OPENAI_API_KEY`, list the 11 routes), and add `.env.example`.
20. Reconcile the 3 version numbers (`package.json` 0.1.0 / `dev-mode` v1.0 / `changelog` v4.0). Ideally derive the Dev Mode version from a single source.
21. Add real social links — the GitHub repo exists (`yusufrashad676-stack/yusuf-portfolio`) and `socialLinks` is `[]`. For a portfolio sent to recruiters this is a material gap.
22. Consider connecting the Vercel project to GitHub so pushes deploy and PRs get previews.

### Lower priority / polish

23. Reduce home LCP (1404 ms) — the hero entrance animation gates LCP. Gate it on `useReducedMotion()`.
24. Honour `prefers-reduced-motion` in JavaScript via framer-motion's `useReducedMotion()` (currently only the CSS block respects it).
25. Add a `global-error.tsx`.
26. Delete or repurpose `loading.tsx` (currently unreachable).
27. Add focus trapping and `aria-modal` to the command palette, Dev Mode, and AI panel; add `aria-live` to the AI message list.
28. Increase mobile tap-target heights (mobile nav links 21px, footer email 18px).
29. Decide whether `body` should scroll-lock when the mobile menu is open.
30. Type `now.ts` and `uses.ts`; remove the key re-declaration in `uses/page.tsx:8-14`.
31. Fix `AGENTS.md` to match reality: the CTA subject (`Download%20Brain` vs `Let's work together`), and the deployment domain.
32. Build real git history. The entire project is 1 commit while the site advertises 6 build-log entries and 6 changelog versions. A reviewer who checks the GitHub repo will see `create-next-app` → one giant commit.
33. **Have a human visually review all 105 screenshots** — this audit could not do it (§0).

### Explicitly not recommended without your decision

- Do not create new portfolio content, projects, metrics, or history to fill gaps. The audit's purpose was to document what exists; anything added should be real.
- Do not "fix" the AI Assistant by adding a mock/fallback that fakes answers.

---

## 16. Verification Results

| Command                            | Result      | Exit code | Notes                                                                                                                                                                  |
| ---------------------------------- | ----------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                     | ✅ **PASS** | 0         | `eslint .` — no errors, no warnings                                                                                                                                    |
| `./node_modules/.bin/tsc --noEmit` | ✅ **PASS** | 0         | There is **no `typecheck` npm script** — this is the equivalent. `tsconfig.json` enables `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`; all pass. |
| `npx prettier --check .`           | ✅ **PASS** | 0         | "All matched files use Prettier code style!"                                                                                                                           |
| `rm -rf .next && npm run build`    | ✅ **PASS** | 0         | Compiled 3.9 s, TS 2.8 s, 29 static pages in 296 ms. **Zero warnings, zero errors.**                                                                                   |

**No file was modified to make any of these pass.** All four passed on the first attempt.

### Build output

```
Next.js 16.2.12 (Turbopack)
- Environments: .env.local
- Experiments (use caution): optimizePackageImports
✓ Compiled successfully in 3.9s
✓ Finished TypeScript in 2.8s
✓ Generating static pages (29/29) in 296ms
```

Route output: 27 static + 1 SSG-family + 1 dynamic (`/api/chat`).

### Runtime probe results (local production server, port 3111)

| Probe                                       | Result                                                                                        |
| ------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 9 top-level routes                          | all HTTP 200                                                                                  |
| 13 dynamic slugs (7 projects + 6 notebook)  | all HTTP 200                                                                                  |
| `/totally-missing`                          | HTTP 404 ✅                                                                                   |
| `/projects/does-not-exist`                  | **HTTP 200 ❌ (soft 404)**                                                                    |
| `POST /api/chat`                            | **HTTP 503** + config-error string                                                            |
| `/og.png`, `/icon-192.png`, `/icon-512.png` | **all 404**                                                                                   |
| sitemap `<loc>` count                       | 22, all on `https://yusuf.dev`                                                                |
| `https://yusuf.dev` live                    | **HTTP 200, `server: GitHub.com`, title "Yusuf Çakal"** — a different person                  |
| Live production `og:image`                  | **absent**                                                                                    |
| Live production `X-Powered-By`              | absent (Vercel strips it)                                                                     |
| Local `X-Powered-By`                        | present                                                                                       |
| Console errors during capture               | 2 total, both expected: the 503 from `/api/chat` and a 404 for a missing asset                |
| Uncaught page errors                        | **0**                                                                                         |
| Horizontal overflow @390px                  | 87px on `/uses`; **0px on 9 other routes**                                                    |
| Font tokens                                 | `--font-sans` and `--font-mono` both resolve to `""`; all text falls back to the system stack |
| `⌘K` / `Ctrl+K`                             | ✅ opens                                                                                      |
| `⌘⇧D`                                       | ❌ does not open (case bug)                                                                   |
| AI Assistant                                | ❌ returns config error to the user                                                           |

### Things that prevented complete visual capture

| Blocker                                                | Effect                                                                                                 | Mitigation applied                                                                                                                   |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| **This session's model has no image-input capability** | I could not visually review any of the 105 screenshots. All visual conclusions are DOM/CSS inferences. | Compensated with programmatic probes of computed styles, geometry, semantics, and text. **A human must still review the images.**    |
| Developer Mode shortcut broken                         | Could not open the overlay by keyboard as a user would                                                 | Captured via synthetic `KeyboardEvent`; also captured `48a-…-SHORTCUT-BROKEN-…` as evidence                                          |
| `OPENAI_API_KEY` not set                               | Could not capture "AI Assistant after a successful answer"                                             | Captured the failure state only (`53-ai-assistant-after-response`)                                                                   |
| Requested scope exceeded available budget              | 6 remaining case studies and 5 remaining notebook articles were not captured                           | Documented as a gap in §4.12                                                                                                         |
| Playwright not in the project                          | Could not use existing tooling                                                                         | Installed Playwright **outside the workspace** in the system temp dir; the project's `package.json` and `node_modules` are untouched |

---

## 17. Appendix — Audit Method and Integrity Notes

- **Read-only guarantee.** No source file, config file, dependency, or content file was created, modified, or deleted. `git status` reported a clean tree before and after (the only new paths are `docs/CURRENT-STATE-AUDIT.md` and `docs/screenshots/current-audit/`, both untracked additions).
- **No commit, push, or deploy was performed.**
- **No secret was read, printed, or transmitted.** `.env.local` was inspected for key _names_ and value _lengths_ only, using a filter that never echoes values.
- **Screenshot overwrite protection.** The capture script skips any file that already exists (`SKIP_EXISTING`). The directory did not previously exist, so no historical screenshots were affected.
- **Tooling installed outside the workspace.** Playwright 1.63.0 was installed in the OS temp directory, not in the project. `package.json`, `package-lock.json`, and `node_modules` are unmodified.
- **The local build was reproduced from a clean state** (`rm -rf .next` before `npm run build`) to ensure the build result was not relying on a stale cache.

### Reproducing this audit

```bash
# 1. Verification
npm run lint
./node_modules/.bin/tsc --noEmit
npx prettier --check .
rm -rf .next && npm run build

# 2. Run
npm run start -- -p 3111

# 3. Confirmed defects worth re-testing
curl -sI http://localhost:3111/projects/does-not-exist | head -1        # expect 200, should be 404
curl -s -X POST http://localhost:3111/api/chat -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"hi"}]}'                       # expect 503
curl -sI https://yusuf.dev | grep -i server                                 # expect GitHub.com
```
