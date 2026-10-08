# Content Credibility Audit — Phase 6, Section 8

**Date:** 2026-10-07
**Method:** Full read of all content constants (`projects.ts`, `notebook.ts`, `now.ts`, `build-log.ts`, `changelog.ts`, `roadmap.ts`, `uses.ts`, `index.ts`), homepage section copy, project case-study renderer, `layout.tsx` metadata, plus **live verification** of every externally-referenced URL.
**Classification:** **A** = safe/in-repo/self-described · **B** = quantified outcome claims requiring Yusuf's confirmation · **C** = externally verifiable and currently risky.

---

## 1. Critical finding (Category C — highest priority)

### C1. Flagstone live link points to a parked "for-sale" domain

- `src/constants/projects.ts:18` — Digital Wave CRM `links.live: "https://digitalwave.app"`.
- Live check 2026-10-06: `https://digitalwave.app` returns an HTML stub that redirects to `/lander`, which is a **GoDaddy parked page offering the domain for sale** (`forsale.godaddy.com/.../digitalwave.app`).
- **Mitigating fact:** `links.live` is **never rendered** anywhere in the UI — `project-card.tsx:22` and `command-palette.tsx:81` only use `links.caseStudy`. So no visitor currently clicks it.
- **Why it still matters:** the reserved URL is a landmine. The moment anyone adds a "View live" button, or a CTO asks "where can I see it?", it surfaces. It also signals the flagship "production CRM serving 12,000+ users" may not actually be reachable at the advertised public URL.
- **Decision needed (Yusuf):** (a) remove `links.live`, or (b) replace with the real public URL. **No auto-edit applied.**

### C2. `source: "https://github.com"` on the three archive projects

- `projects.ts` lines 687, 757, 819 — markdown-wiki, cli-task-runner, event-bus-prototype all point to the generic GitHub homepage, not a repository.
- Not currently rendered, but a "View source" button would break trust for a CTO who clicks it. Also implies no public code.
- **Decision needed:** point to real repo URLs or remove `source`.

---

## 2. External URLs verified live (Category C)

| URL                       | Source                                     | Status                 | Assessment                                                                                                                                                                                                                                                                                                                                             |
| ------------------------- | ------------------------------------------ | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `digitalwave.app`         | Flagship live link                         | **Parked for sale**    | Critical — see C1                                                                                                                                                                                                                                                                                                                                      |
| `edu-ai.app`              | AI Education live link (`projects.ts:314`) | 200, real landing page | Title "Edu.ai — Premium AI study companion" (notes/flashcards/quizzes). Plausible, but: the HTML carries `gpt-engineer-file-uploads` asset hosts (built with an AI app generator) and the landing evidences none of the case study's claims (university-level IRT engine, FastAPI/pgvector, 200 beta users). MEDIUM-HIGH risk if a CTO clicks through. |
| `aurex-motors.vercel.app` | Aurex live link (`projects.ts:583`)        | 200, real Vercel page  | Title "AUREX MOTORS \| THE ENGINE". Needs Yusuf to confirm it's the dealership product, not a template. MEDIUM risk.                                                                                                                                                                                                                                   |

---

## 3. Metadata / site identity (Category C)

### C3. Canonical, sitemap and OG metadata point to `https://yusuf.dev`

- `siteConfig.url = "https://yusuf.dev"` (`constants/index.ts:8`) feeds `metadataBase` (`layout.tsx:24`), `openGraph.url` (`layout.tsx:30`) and every `sitemap.ts` entry.
- Real deployment is `https://yusuf-portfolio-one.vercel.app`.
- **Risk:** wrong canonical for crawlers; any social/share preview links `yusuf.dev`. If Yusuf owns `yusuf.dev` and re-points it, no action needed — otherwise this is a live metadata bug.
- Also: `openGraph` sets no `images` and `twitter` uses `summary_large_image` with no image → **no social preview image** on card shares.

---

## 4. Functional credibility risks (Category C)

### C4. AI Assistant requires `OPENAI_API_KEY` at runtime

- `app/api/chat/` returns 503 without a key (verified in prior audit). Changelog v4.0 (`changelog.ts:9`) and roadmap (`roadmap.ts:5`) advertise "AI Portfolio Assistant — intelligent chat interface / trained on portfolio content."
- **Risk:** a demoing CTO triggers the FAB, gets an error, and the "intelligent" feature reads as broken. MEDIUM, and cheap to fix (fail-open copy or server-side guard).

### C5. Internal contradiction — Current Work vs Digital Wave case study

- `current-work.tsx:15-17`: Digital Wave CRM is "Active Development — Phase 3 of 4 — **Multi-tenant RBAC**".
- Case study (`projects.ts`): RBAC and row-level security shipped with **Enterprise GA (Nov 2024)**; status "Live in Production"; hindsight already covers the RBAC schema refactor.
- A reader who opens both sees "building RBAC now" vs "RBAC shipped months ago" — reads as incoherent.
- **Decision needed (Yusuf):** align the Current Work milestone with something not already claimed shipped (e.g., the Analytics Dashboard, which roadmap/now pages already list as in-progress).

### C6. Current Work lists two projects with no corroborating evidence

- "Developer Experience Platform" (Beta Testing) and "Real-time Analytics Pipeline" (Design Phase) — `current-work.tsx:22-39`.
- No case study, no link, nothing else on site references them. Present on the homepage as your most current _client_ work, so a CTO asking "can I see it?" has only your word.
- Not necessarily wrong — but should be Yusuf-confirmed as real internal/product work before v1.0.

---

## 5. Quantified outcome claims — require Yusuf confirmation (Category B)

These are precise, mostly well-hedged, but **unverifiable from the repo**. A CTO probing at interview depth would ask for the source of each. Confirm each is true as written:

**Digital Wave CRM** (`projects.ts`)

- 12,000+ professionals / 40+ organisations (16-20; sitemap meta also restates 12,000+)
- 2M+ contact records; 150K+ deals; zero-data-loss migration
- 850 concurrent peak users; p95 <200ms
- 8s→<1s page load (92%)
- 99.97% uptime over 6 months since Nov 2024 GA (hedged: "No external audit")
- ~70% reporting-time reduction (labeled estimated)
- Legacy: decade-old PHP monolith, daily outages, 48h sync delay (unchallengeable context)

**AI Education Platform** (`projects.ts`)

- 200+ beta users / 5 subjects; 85% retention self-report (n=142); 90% hallucination cut 12%→1.2%; 3s median response (hedged: "No formal study")

**Law Firm Platform** (`projects.ts`)

- 50+ attorneys / 3 offices; 1,200+ documents/month zero errors; 85% adoption in 60 days; voice-to-note drove 30%→85%; ~3h saved/attorney/week (estimated); 90% client portal adoption; zero security incidents in 12 months

**Aurex Motors** (`projects.ts`)

- 15,000+ monthly appointments; 2,000+ vehicles / 5 locations; 30% no-show reduction; 2005-era legacy system; 6-figure licensing comparison

**Notebook** (`notebook.ts:54`)

- "shipped over 50 production releases in the past 18 months across three platforms" — note: Law Firm and Aurex launched 2023, outside an 18-month window from Jul 2026; three platforms in that window isn't obviously accounted for. Needs Yusuf to confirm or soften.

---

## 6. Career claims — confirm, do not auto-edit (Category A/confirm)

- "Staff-level full-stack engineer" (`constants/index.ts:5`), site title "Yusuf — Staff Engineer", lead roles on flagship/featured projects, **"8 years building"** (`dashboard.tsx:12`), "solved scaling 200→12,000 users".
- Held as authored unless Yusuf corrects them.

---

## 7. Safe as-is (Category A — no action)

- Homepage Identity / Principles / Dashboard copy; 7 case studies / 3-tier system; tags; reading times; stack lists; engineering decisions, architecture sections, timeline milestones, hindsight, lessons — in-repo self-descriptions, internally consistent.
- Case study hedges (two explicit "no external audit" / "no formal study" notes) actively strengthen credibility — keep.
- Portfolio's own `build-log`, `changelog`, `roadmap` are honest (they document the portfolio's own build, and roadmap marks v4.0 features as completed).
- `uses.ts`, `now.ts`, `desk.ts` — believable, low-stakes, self-consistent with roadmap.
- "3 Production Systems" dashboard metric matches the three `Live in Production` projects exactly.

---

## 8. Minor (Category C, low severity)

- Notebook freshness: last post 2026-07-15, ~3 months old today (site "Now" page suggests active work). Non-blocking.
- `allTags` includes tags that only appear once; fine.
- Audit route list still contains `/projects/ai-knowledge-assistant` which has no project — returns the 404 page. Harmless (nothing links to it) but flagging in case Yusuf remembers an AI project by that slug.

---

## 9. Recommended actions (await Yusuf's decision — nothing below auto-applied)

1. **C1** — remove or re-point `links.live` for Digital Wave CRM. _(do not add link buttons until resolved)_
2. **C2** — real repo URLs or drop `source` on archive projects.
3. **C3** — confirm whether `yusuf.dev` is owned/pointed at the real deployment; add an OG image.
4. **C4** — guard the AI Assistant chat against 503 on demo.
5. **C5** — align Current Work milestone with the Analytics Dashboard (already listed in-progress) instead of Multi-tenant RBAC.
6. **C6 + all B items** — Yusuf confirms each quantified claim as true as written, or softens.
