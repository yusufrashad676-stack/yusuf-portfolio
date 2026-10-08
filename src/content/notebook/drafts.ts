import type { NotebookEntry } from "@/types";

/**
 * UNCONFIRMED NOTEBOOK DRAFTS — NOT PUBLIC.
 *
 * These essays were AI-drafted in an earlier portfolio generation. They have
 * not been reviewed or confirmed by Yusuf, so they must never be published as-is.
 * Each one should be rewritten in the owner's voice or deleted, then moved to
 * `src/content/notebook.ts` before it can appear on the site.
 */
export const draftNotebookEntries: NotebookEntry[] = [
  {
    slug: "why-boring-technology-scales",
    title: "Why boring technology scales",
    date: "2026-07-15",
    readingTime: "4 min",
    tags: ["Architecture", "Engineering Philosophy"],
    content: [
      "The most reliable systems use boring technology. Not because the team is afraid of new tools, but because they understand a fundamental truth: predictability beats performance in production.",
      "A PostgreSQL database you understand will outperform a Cosmos DB you are learning, even if the latter has better benchmarks. The reason is not the technology itself — it is the accumulated knowledge of how it behaves under real conditions.",
      "Boring technology has been battle-tested. The failure modes are documented. The monitoring patterns are well understood. When something breaks, you can find seven Stack Overflow answers, three blog posts, and a conference talk about the exact same issue.",
      "This does not mean never adopt new tools. It means you need a higher bar for complexity. Every new dependency is a cognitive cost that your team pays forever. The question should not be 'can this solve our problem?' but 'is the marginal benefit worth the long-term cost?'",
      "Teams sometimes adopt Kafka because they 'might need it someday' when a PostgreSQL queue with a background worker would serve them for years. Teams build microservices before the monolith is even slow, or stand up Kubernetes to manage three containers. Start boring. Add complexity only when the data proves you need it. Your future self — and the engineer who inherits the system — will thank you.",
    ],
  },
  {
    slug: "architecture-mistakes-crm",
    title: "Architecture mistakes teams make in a CRM",
    date: "2026-07-10",
    readingTime: "5 min",
    tags: ["Architecture", "CRM", "Lessons Learned"],
    content: [
      "CRMs are deceptively demanding systems: relational data, growing permission requirements, and features that start simple and then evolve. A few architecture mistakes recur often enough to be worth flagging in advance.",
      "Mistake 1: Treating the permission model as an afterthought. Org-level roles work while the system is small, but as requirements grow you will need team hierarchies, record-level ownership, and temporary delegations. Retrofitting these into an existing data model requires a painful schema migration. Start with a permission model that is flexible, even if you only need simple roles today.",
      "Mistake 2: Generating documents synchronously. Complex documents with tables and images take seconds to render, and doing that inside an API request blocks unrelated operations. Long-running work belongs in a background job queue with status feedback. Design for async from day one if any operation could take more than a few hundred milliseconds.",
      "Mistake 3: Not abstracting the notification system. Email-only notifications are simple, but adding in-app notifications, push, and webhooks later means threading notification logic through every service. A small notification abstraction layer — even a centralised event bus — avoids weeks of refactoring.",
      "The common threat across all three mistakes is optimising for the present use case without anticipating how requirements evolve. The lesson is not to over-engineer, but to identify which dimensions of the system are most likely to change and invest in flexibility there early.",
    ],
  },
  {
    slug: "designing-software-for-change",
    title: "Designing software for change",
    date: "2026-07-05",
    readingTime: "3 min",
    tags: ["Engineering Philosophy", "Architecture"],
    content: [
      "The only constant in software is that requirements change. Teams that accept this design differently from teams that believe they can get it right the first time.",
      "Accepting change means: boundaries between modules are more important than the modules themselves. A clean interface lets you rewrite a module without touching its consumers. This is the single highest-leverage investment you can make.",
      "It means: prefer composition over inheritance. Prefer data over logic. A system where behaviour is determined by configuration (or data) is easier to change than one where behaviour is hardcoded in control flow.",
      "It means: test behaviours, not implementations. Tests that assert on internal state break when you refactor. Tests that assert on observable outcomes survive rewrites.",
      "The goal is not to predict what will change. It is to build a system where change does not cascade. Where you can replace one piece without rebuilding the whole.",
    ],
  },
  {
    slug: "what-i-learned-from-shipping",
    title: "What shipping taught me about deployment reliability",
    date: "2026-06-28",
    readingTime: "4 min",
    tags: ["Process", "Deployment", "Lessons Learned"],
    content: [
      "Here is what repeated production shipping teaches about deployment reliability.",
      "1. Deploy early, deploy often. The first deployment to production should happen in week one, not month six. The earlier you discover the gap between your local environment and production, the sooner you can close it. An early production deployment can be useful by itself and validates the deployment pipeline before it gets complex.",
      "2. Feature flags are non-negotiable. Every significant feature should be toggleable at runtime. This means you can deploy incomplete work without breaking the system, test with internal users before general release, and instantly disable a feature if something goes wrong.",
      "3. Monitoring before metrics. Too many teams build dashboards before they understand what to measure. Start with the question: 'what does it mean for this system to be healthy?' Then instrument exactly those signals. For a CRM, the critical signals are: API latency, error rate, and database connection pool usage. Everything else is debugging context.",
      "4. Rollbacks must be fast. A rollback that takes longer than five minutes erodes trust in the deployment process. Automate it. Test it. Make it boring.",
      "5. Write deployment runbooks. Before a deployment, write down every step, every command, every check. The act of writing forces you to think through failure modes. The document becomes the source of truth when stress levels are high.",
    ],
  },
  {
    slug: "on-estimates",
    title: "On estimates and engineering honesty",
    date: "2026-06-20",
    readingTime: "2 min",
    tags: ["Process", "Engineering Philosophy"],
    content: [
      "I do not give precise estimates. I give ranges. The wider the uncertainty, the wider the range. This is not avoiding commitment — it is engineering honesty.",
      "A single-point estimate ('this will take three weeks') is almost always wrong. It creates an implicit promise that the team will be held to, regardless of what is discovered along the way.",
      "Instead, I give three-point estimates: optimistic, realistic, and pessimistic. The range communicates uncertainty. The pessimistic case includes the things we know we do not know. Over time, the ability to estimate accurately improves because we can measure the gap between realistic and actual.",
      "The question is never 'when will it be done?' It is 'what do we know today, and what will we know next week that we do not know now?'",
    ],
  },
  {
    slug: "reading-code",
    title: "Reading code is a skill",
    date: "2026-06-15",
    readingTime: "2 min",
    tags: ["Engineering Philosophy", "Learning"],
    content: [
      "Junior engineers ask: 'how do I write better code?' Senior engineers ask: 'how do I read code faster?'",
      "Writing is one skill. Reading is another. Most engineering education focuses on the former, but in practice, we spend far more time reading than writing. Every code review, every debugging session, every onboarding to a new codebase — all of these depend on reading comprehension.",
      "To read code effectively: start at the boundaries (APIs, contracts, interfaces) before diving into implementation. Trace a single request from entry to exit to understand the data flow. Read the tests first — they document the intended behaviour more reliably than comments.",
      "A useful habit is to read one unfamiliar codebase per quarter — an open-source library, an internal tool you have not touched, a project in a language you do not use daily. The skill of quickly understanding an unfamiliar system is the highest-leverage investment an engineer can make.",
    ],
  },
];
