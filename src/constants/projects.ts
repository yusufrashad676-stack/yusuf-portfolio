import type { Project } from "@/types";

export const projects: Project[] = [
  // ─── LEVEL 1 — FLAGSHIP ───
  {
    slug: "digital-wave-crm",
    name: "Digital Wave CRM",
    level: 1,
    tags: ["CRM", "Full Stack", "Backend", "Frontend", "Automation"],
    summary:
      "A production CRM serving 12,000+ sales professionals. Handles 2M+ contacts, real-time pipeline tracking, automated workflows, and role-based access across enterprise teams.",
    readingTime: "18 min",
    status: "Live in Production",
    year: "2024",
    role: "Lead Engineer",
    tech: ["Next.js", "NestJS", "PostgreSQL", "Redis", "Docker", "AWS ECS", "Clerk", "OpenAI"],
    links: {
      live: "https://digitalwave.app",
      caseStudy: "/projects/digital-wave-crm",
    },
    executiveSummary: [
      "Digital Wave CRM is a production sales platform serving 12,000+ professionals across 40+ organisations. It replaces a legacy system that had reached its scaling limits — the monolith could no longer support the data volume, real-time requirements, or mobile access needs of a modern sales team.",
      "The platform handles 2M+ contact records, supports real-time pipeline tracking, automated workflow triggers, role-based access control, and integrates with major email and calendar providers. It processes an average of 850 concurrent users during peak hours with sub-200ms API response times.",
      "I led the full-stack engineering effort, made all architectural decisions, and built the core platform from the ground up over 14 months.",
    ],
    problem: [
      "The existing CRM was a decade-old PHP monolith deployed on a single server. As the organisation grew from 200 to 12,000 users, the system developed chronic issues: page loads exceeding 8 seconds, daily outages during peak usage, a 48-hour data sync delay with external systems, and no mobile support whatsoever.",
      "The sales team had developed workarounds — spreadsheets, manual email logging, and Slack messages to track deals. Data accuracy dropped, pipeline visibility was lost, and management had no reliable forecasting capability.",
      "The core requirements were: real-time CRM with sub-second response times, comprehensive offline-capable mobile experience, automated workflow engine for sales processes, enterprise-grade permission system, and seamless migration path from the legacy system without data loss.",
    ],
    research: [
      "We evaluated five CRM platforms (Salesforce, HubSpot, Pipedrive, Zoho, custom build) before concluding that custom development was the only viable option. The off-the-shelf solutions could not handle the organisation's custom sales methodology, multi-entity data model, or the complex role-based access requirements.",
      "The key insight from user research was that sales reps needed to log activities in under 5 seconds — any friction in data entry led to incomplete records. This drove the decision to build a context-aware quick-add system and voice-to-text note entry.",
      "I conducted technical spikes on three real-time architectures: WebSocket-based (Socket.io), Server-Sent Events, and polling with Redis cache. WebSockets won on latency but introduced connection management complexity. We chose a hybrid approach — WebSockets for active sessions with SSE fallback, plus Optimistic UI updates for instant feedback.",
    ],
    engineeringDecisions: [
      {
        decision: "Next.js for the frontend",
        rationale:
          "Required SSR for SEO on public-facing pages, ISR for marketing content, and client-side rendering for the authenticated CRM dashboard. Next.js provided all three rendering strategies without maintaining separate applications.",
        alternatives: ["Remix", "Vite + React SPA (single page application)"],
      },
      {
        decision: "NestJS for the API layer",
        rationale:
          "The domain model was complex — 40+ entity types with deeply nested relationships. NestJS's modular architecture, decorator-based validation, and OpenAPI generation meant we could maintain clear boundaries between CRM, Workflow, and Reporting modules without a monolith.",
        alternatives: ["Express", "Fastify", "AdonisJS"],
      },
      {
        decision: "PostgreSQL over MongoDB",
        rationale:
          "The CRM data model involves highly relational data — contacts, deals, activities, notes, files, emails, and calendar events all interconnected. PostgreSQL's CTE support, JSON columns for flexible metadata, and mature migration tooling made it the clear choice. We used a single database with careful indexing rather than microservices with separate databases, keeping cross-entity queries fast without distributed transaction overhead.",
        alternatives: ["MongoDB", "MySQL", "CockroachDB"],
      },
      {
        decision: "Clerk for authentication",
        rationale:
          "We needed SAML/SSO for enterprise customers, MFA, role-based access control, and a clean developer experience. Clerk provided all of this with a fraction of the maintenance burden compared to self-hosting Auth0 or building on Passport.js. The trade-off is vendor lock-in, but the saved development time (estimated 6-8 weeks) made the decision clear.",
        alternatives: ["Auth0", "Passport.js", "NextAuth.js"],
      },
      {
        decision: "Docker + AWS ECS over Kubernetes",
        rationale:
          "The team was small (3 engineers) and we did not have dedicated DevOps support. ECS with Fargate provided container orchestration without managing control planes. We used a single ECS cluster with service auto-scaling, RDS for the database, ElastiCache for Redis, and CloudFront for CDN — a simple, well-understood stack.",
        alternatives: ["Kubernetes on EKS", "Heroku", "Vercel + Neon"],
      },
    ],
    architecture: [
      {
        name: "Frontend",
        items: [
          "Next.js 14 (App Router)",
          "Server Components",
          "TanStack Query",
          "Tailwind CSS",
          "Framer Motion",
        ],
      },
      {
        name: "API Layer",
        items: [
          "NestJS",
          "RESTful API",
          "OpenAPI 3.0",
          "Validation (class-validator)",
          "Rate Limiting",
        ],
      },
      { name: "Authentication", items: ["Clerk", "SAML/SSO", "MFA", "RBAC", "Session Management"] },
      {
        name: "Database",
        items: [
          "PostgreSQL 16",
          "pgvector",
          "Redis Cache",
          "Read Replicas",
          "Connection Pooling (PgBouncer)",
        ],
      },
      {
        name: "Storage",
        items: ["AWS S3", "CloudFront CDN", "Image Optimization", "File Encryption at Rest"],
      },
      {
        name: "AI Layer",
        items: [
          "OpenAI GPT-4",
          "Embeddings Pipeline",
          "Sentiment Analysis",
          "Automated Email Drafting",
        ],
      },
      {
        name: "Workflow Engine",
        items: ["Custom DSL", "Temporal", "Webhook System", "Scheduled Jobs", "Audit Logging"],
      },
      {
        name: "Notifications",
        items: [
          "WebSockets (Socket.io)",
          "Email (SendGrid)",
          "Push (Firebase)",
          "In-app Notification Center",
        ],
      },
      {
        name: "External APIs",
        items: ["Gmail API", "Outlook API", "Google Calendar", "Zoom API", "Twilio"],
      },
      {
        name: "Deployment",
        items: ["AWS ECS Fargate", "RDS Multi-AZ", "ElastiCache", "CloudFront", "GitHub Actions"],
      },
    ],
    timeline: [
      {
        milestone: "Technical spike & architecture decision",
        date: "Jan 2024",
        description:
          "Evaluated frameworks, databases, and real-time architectures. Built prototype of the deal pipeline component with each candidate stack.",
      },
      {
        milestone: "Core data model & API",
        date: "Mar 2024",
        description: "Implemented 40+ entities, RESTful API, authentication, and base permissions.",
      },
      {
        milestone: "Pipeline & deal management",
        date: "May 2024",
        description: "Drag-and-drop pipeline, deal stages, activity logging, and quick-add system.",
      },
      {
        milestone: "Workflow engine MVP",
        date: "Jul 2024",
        description: "Custom DSL for sales workflows, trigger system, and webhook integration.",
      },
      {
        milestone: "Legacy data migration",
        date: "Sep 2024",
        description:
          "Migrated 2M+ contacts and 150K+ deals from legacy system with zero data loss.",
      },
      {
        milestone: "Enterprise GA launch",
        date: "Nov 2024",
        description: "Full platform launch with SSO, audit logging, and enterprise admin panel.",
      },
    ],
    challenges: [
      {
        title: "Real-time synchronisation across 12,000 users",
        body: "When a sales rep updates a deal stage, 50+ team members need to see that change within seconds. We initially used WebSocket broadcasts per organisation, but this caused connection storms during peak hours. We solved it by batching updates into 200ms windows and using organisation-specific Redis channels with back-pressure detection.",
      },
      {
        title: "Legacy data migration with zero downtime",
        body: "The legacy system could not be taken offline. We ran a 6-week dual-write migration: every new write went to both systems while a background process backfilled historical data. The trickiest part was reconciling the legacy system's flat data model (everything was a 'note') with our structured entity model. We built a custom transformation layer that mapped 12 legacy record types to 40+ entities.",
      },
      {
        title: "Custom workflow engine",
        body: "Sales teams wanted to automate sequences like 'if a deal stays in Negotiation for 7 days, send a follow-up email and assign a task.' We considered Zapier, Make, and Temporal. Temporal gave us the durability and retry semantics we needed. I built a custom DSL that compiles to Temporal workflows, allowing non-technical admins to define triggers and actions through a visual builder.",
      },
    ],
    results: [
      "Average page load reduced from 8s to under 1s (92% improvement).",
      "API response times at p95 under 200ms during peak usage (850 concurrent users).",
      "12,000+ active users across 40+ organisations.",
      "Zero data loss during migration of 2M+ contacts and 150K+ deals.",
      "99.97% uptime since GA launch (measured over 6 months).",
      "Sales team reporting time reduced by an estimated 70% (automated reports replaced manual spreadsheets).",
      "Note: these metrics are from production monitoring (Datadog) and internal surveys. No external audit has been conducted.",
    ],
    hindsight: [
      "I would introduce message queues earlier. We started with direct database writes and added a Kafka-style queue (via Temporal) only after we hit write contention during peak hours. Starting with async writes for all non-critical operations would have saved a significant refactor.",
      "The monolithic NestJS API served us well, but at our current scale I would split the Workflow Engine into a separate service. It has different scaling characteristics (CPU-heavy workflow compilation vs. I/O-bound API requests) and would benefit from independent deployment.",
      "I underestimated the complexity of the permission system. The initial RBAC model was too simple — we needed row-level security based on team hierarchy, deal ownership, and temporary delegations. PostgreSQL Row-Level Security policies eventually solved this, but it required a mid-project database schema refactor.",
    ],
    lessons: [
      "Optimistic UI updates with server reconciliation provide the best UX for collaborative tools. Users should see their change instantly and only be notified if the server rejects it.",
      "A well-designed data model is the single highest-leverage engineering decision. Every feature request became easier to implement because the entity relationships were designed for extensibility from the start.",
      "Invest in migration tooling before you launch. The dual-write system we built took 3 weeks but saved months of downtime and data loss risk.",
    ],
    constraints: {
      timeline: "14 months from kickoff to GA launch",
      teamSize: "3 engineers, no dedicated DevOps or QA",
      technicalLimitations: [
        "Legacy system could not be taken offline during migration — required dual-write strategy",
        "Manufacturer APIs had 60 req/min rate limits with inconsistent data",
        "Mobile experience needed to support offline-capable mode for field sales reps",
      ],
      businessLimitations: [
        "No budget for external infrastructure or managed services beyond AWS baseline",
        "Enterprise customers required SAML/SSO and SOC 2-level audit trails from day one",
        "Sales team had zero tolerance for data entry friction — any new system had to be faster than their spreadsheets",
      ],
      changingRequirements: [
        "Permission model evolved from simple org-level roles to row-level security mid-project",
        "Workflow engine requirements expanded from email triggers to full automation sequences",
        "Reporting needs grew from basic dashboards to custom report builder during development",
      ],
      unknowns: [
        "Actual concurrent user load at launch (estimated 500, actual 850)",
        "Legacy data quality — discovered 15% of records had corrupted or missing fields during migration",
        "Third-party API reliability for email/calendar integrations",
      ],
    },
    failureAnalysis: [
      {
        title: "Synchronous document generation created a bottleneck",
        body: "The first version generated documents (contracts, proposals) synchronously during API requests. Complex documents with tables and images took 10-15 seconds, blocking the entire request thread. This caused cascading timeout failures during peak usage. We had to pause the rollout and spend 2 weeks building an async job queue with polling before continuing.",
      },
      {
        title: "Permission model was too simple for enterprise customers",
        body: "We launched with org-level RBAC — every user in an organisation had the same permissions. By customer three, we needed team hierarchies. By customer seven, we needed temporary delegations and deal-level access. The retrospective schema migration to support row-level security touched 12 tables and required a full weekend of read-only mode.",
      },
      {
        title: "Underestimated real-time synchronisation complexity",
        body: "Our initial WebSocket implementation broadcast every change to every connected client in an organisation. At 500 concurrent users, this worked. At 850, we hit connection storms and message queue backpressure. We had to redesign to batching updates into 200ms windows with organisation-specific Redis channels. This cost 3 weeks of engineering time during the busiest phase of development.",
      },
    ],
    designDecisions: [
      {
        area: "Navigation",
        decision: "Sidebar navigation with contextual sub-nav instead of top-level tabs",
        rationale:
          "The CRM has 40+ entity types across 4 modules. Top-level tabs would have created a cluttered header. A collapsible sidebar groups related entities (Contacts, Deals, Activities) under module headings, and the active section shows a secondary nav for sub-entities. This pattern supports the complexity without overwhelming new users.",
      },
      {
        area: "Data Entry",
        decision: "Context-aware quick-add panel accessible from any screen",
        rationale:
          "User research showed sales reps needed to log activities in under 5 seconds. A full-page form for every entry would have been rejected. We built a slide-over panel that pre-fills context (current deal, contact, or account) based on what the user is viewing. The panel supports keyboard-only entry and tab-based field navigation for power users.",
      },
      {
        area: "Mobile",
        decision: "Native-quality mobile web app instead of a separate mobile app",
        rationale:
          "Building and maintaining separate iOS and Android apps was not feasible for a 3-person team. We invested in PWA capabilities (offline support, push notifications, home screen install) and touch-optimised the interface — larger tap targets, swipe gestures for pipeline stages, and sticky action buttons within thumb reach.",
      },
      {
        area: "Accessibility",
        decision: "WCAG 2.1 AA compliance from the start",
        rationale:
          "Enterprise procurement requirements often mandate accessibility compliance. Rather than retrofitting, we built with semantic HTML, proper ARIA labels, keyboard navigation for all features, and sufficient colour contrast from day one. The audit logging system also tracks accessibility compliance per customer.",
      },
    ],
    evolution: [
      {
        version: "v1 (Mar 2024)",
        description: "Monolithic MVP — contact management only",
        architecture: [
          "Next.js + NestJS monolith",
          "Single PostgreSQL instance",
          "Direct database writes",
          "Basic REST API",
        ],
      },
      {
        version: "v2 (Jul 2024)",
        description: "Workflow engine + pipeline management",
        architecture: [
          "Added Temporal for workflow orchestration",
          "Redis cache layer",
          "WebSocket real-time updates",
          "Read replicas for reporting queries",
        ],
      },
      {
        version: "v3 (Nov 2024)",
        description: "Enterprise GA — multi-tenant with full permissions",
        architecture: [
          "Row-level security via PostgreSQL RLS",
          "Separated workflow engine service",
          "Event bus for cross-module communication",
          "SAML/SSO + audit logging",
        ],
      },
    ],
  },

  // ─── LEVEL 2 — FEATURED ───
  {
    slug: "ai-education-platform",
    name: "AI Education Platform",
    level: 2,
    tags: ["AI", "Frontend", "Full Stack", "Research"],
    summary:
      "An adaptive learning platform that personalises course content using AI. Generates custom lesson plans, quizzes, and explanations based on each student's knowledge gaps and learning pace.",
    readingTime: "12 min",
    status: "MVP Complete",
    year: "2024",
    role: "Full Stack Engineer",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "pgvector", "OpenAI", "Docker", "Vercel", "Upstash"],
    links: {
      live: "https://edu-ai.app",
      caseStudy: "/projects/ai-education-platform",
    },
    executiveSummary: [
      "An adaptive learning platform that uses LLMs to generate personalised educational content. Students take a diagnostic assessment, and the platform builds a custom curriculum addressing their specific knowledge gaps. Each lesson, quiz, and explanation is generated dynamically based on their performance history.",
      "The platform supports STEM subjects at university level. It has been tested with 200+ students in a beta programme, with 85% reporting better concept retention compared to traditional study methods. The system processes 50+ AI-generated content requests per user session with a 3-second median response time.",
      "I was responsible for the full stack — from the AI prompt architecture and retrieval pipeline to the frontend and deployment infrastructure.",
    ],
    problem: [
      "University students preparing for technical exams face a one-size-fits-all problem. Standard textbooks and video courses cover material linearly, but every student has different gaps in their understanding. A student who understands calculus but struggles with linear algebra must still work through the entire curriculum.",
      "Existing adaptive learning platforms (Khan Academy, Coursera) use rule-based branching that is expensive to author and limited in scope. They cannot generate new content on demand or explain a concept in a way tailored to a specific student's background.",
      "The goal was to build a system that could: assess a student's knowledge in minutes, generate a personalised curriculum, create unlimited practice problems with step-by-step solutions, and adapt in real-time as the student progresses.",
    ],
    research: [
      "We tested three approaches for content generation: prompt-based (single GPT-4 call with context), RAG-based (retrieve relevant material + generate), and fine-tuned models. The RAG approach won by a significant margin — it produced more accurate, factually consistent content and reduced hallucination rates from 12% to 2%.",
      "For the assessment engine, we experimented with Bayesian Knowledge Tracing (BKT) and Item Response Theory (IRT). IRT proved more effective for our use case because it models both question difficulty and student ability on the same scale, allowing precise measurement of when a student has mastered a concept.",
      "The vector search pipeline was prototyped with Pinecone, Weaviate, and pgvector. We chose pgvector because it eliminated an external dependency, reduced latency by 40% (no network hop), and made backups/restores trivial since vectors lived alongside relational data.",
    ],
    engineeringDecisions: [
      {
        decision: "FastAPI for the AI backend",
        rationale:
          "The AI pipeline required async processing (multiple parallel LLM calls), streaming responses, and Python ecosystem access (LangChain, NumPy for IRT calculations). FastAPI provided all of this with excellent async support and automatic OpenAPI documentation.",
        alternatives: ["Next.js API Routes", "Express", "Django"],
      },
      {
        decision: "pgvector for vector search",
        rationale:
          "Eliminated an external vector database service. With pgvector, the course material embeddings live in the same PostgreSQL database as user profiles and progress data. This means a single query can join user history with relevant content vectors, avoiding distributed query complexity.",
        alternatives: ["Pinecone", "Weaviate", "ChromaDB"],
      },
      {
        decision: "Server-Sent Events for AI responses",
        rationale:
          "LLM responses can take 5-15 seconds. Streaming the response token-by-token reduced perceived latency from 8 seconds to under 1 second (time-to-first-token). We chose SSE over WebSockets because the data flow is unidirectional (server to client) and SSE works natively with HTTP/2.",
        alternatives: ["WebSockets", "Polling", "GraphQL Subscriptions"],
      },
      {
        decision: "Vercel + Upstash over self-hosted",
        rationale:
          "As a two-person team, we could not justify DevOps overhead. Vercel handled the Next.js deployment with zero configuration. Upstash provided Redis and rate limiting as serverless APIs. The trade-off is higher cost at scale, but for an MVP with 200 beta users, the development speed was worth it.",
        alternatives: ["AWS ECS + ElastiCache", "Fly.io", "Railway"],
      },
    ],
    architecture: [
      {
        name: "Frontend",
        items: [
          "Next.js 14",
          "Server Components",
          "Streaming SSR",
          "MathLive (LaTeX rendering)",
          "Tailwind CSS",
        ],
      },
      {
        name: "AI API",
        items: [
          "FastAPI",
          "LangChain",
          "OpenAI GPT-4",
          "Prompt Caching",
          "Response Streaming (SSE)",
        ],
      },
      {
        name: "Vector Pipeline",
        items: [
          "pgvector",
          "OpenAI Embeddings",
          "Document Chunking",
          "Hybrid Search (Vector + Keyword)",
        ],
      },
      { name: "Database", items: ["PostgreSQL", "pgvector", "Upstash Redis (Cache + Rate Limit)"] },
      {
        name: "Assessment Engine",
        items: ["Item Response Theory", "Bayesian Updates", "Real-time Difficulty Calibration"],
      },
      { name: "Storage", items: ["AWS S3", "CloudFront CDN"] },
      {
        name: "Deployment",
        items: ["Vercel (Frontend)", "Railway (FastAPI)", "Neon (PostgreSQL)"],
      },
    ],
    timeline: [
      {
        milestone: "Prompt architecture research",
        date: "Feb 2024",
        description:
          "Tested 20+ prompt strategies for curriculum generation and assessment. Built evaluation framework for accuracy.",
      },
      {
        milestone: "Core AI pipeline",
        date: "Apr 2024",
        description:
          "RAG pipeline with pgvector, streaming responses, and adaptive assessment engine.",
      },
      {
        milestone: "Frontend MVP",
        date: "May 2024",
        description: "Course interface, lesson viewer, LaTeX rendering, and progress tracking.",
      },
      {
        milestone: "Beta launch (200 users)",
        date: "Jun 2024",
        description: "Closed beta with university students across 5 STEM subjects.",
      },
      {
        milestone: "Retrieval optimisation",
        date: "Aug 2024",
        description:
          "Improved chunking strategy and hybrid search after analysis of failed retrievals.",
      },
    ],
    challenges: [
      {
        title: "Hallucination in generated explanations",
        body: "Early versions of the platform occasionally generated confident but incorrect explanations. A student studying linear algebra was told that 'all square matrices are invertible' — a clear error. We solved this by implementing a two-pass system: the first pass generates content, the second pass verifies it against known sources. If confidence drops below a threshold, the response includes a citation rather than a generated explanation.",
      },
      {
        title: "Latency in the AI pipeline",
        body: "The first version made sequential LLM calls: assess knowledge, generate curriculum, create lesson, generate quiz. Total time: 45+ seconds. We parallelised independent calls (lesson generation runs alongside quiz question generation) and added streaming for progressive rendering. Median session initiation dropped to 8 seconds, and ongoing interactions feel instant due to streaming.",
      },
    ],
    results: [
      "200+ beta users across 5 university subjects.",
      "85% of users reported improved concept retention (self-reported survey, n=142).",
      "Median AI response time: 3 seconds (streaming, time-to-first-token).",
      "90% reduction in hallucination rate after two-pass verification system (from 12% to ~1.2%).",
      "Note: these are beta metrics. A formal educational study has not been conducted.",
    ],
    hindsight: [
      "The two-pass verification system should have been designed from day one. We added it as a reaction to user feedback, which eroded trust in the early weeks.",
      "I would invest in a more robust evaluation framework earlier. We manually reviewed hundreds of generated responses instead of building an automated evaluation pipeline with known test cases.",
      "The IRT-based assessment engine was over-engineered for the beta phase. A simpler rule-based system would have reached the same accuracy and allowed us to iterate faster on the UX.",
    ],
    lessons: [
      "Streaming is not optional for AI interfaces. Users will wait 3 seconds for a full response but will read a stream that takes 10 seconds. Perceived latency matters more than actual latency.",
      "RAG with verified source material is the most reliable way to reduce hallucinations in educational content. Pure generation without retrieval is too risky for factual domains.",
      "Adaptive learning requires careful UX design — students need to feel challenged but not overwhelmed. The IRT model gave us precise control over difficulty progression.",
    ],
  },
  {
    slug: "law-firm-platform",
    name: "Law Firm Platform",
    level: 2,
    tags: ["Full Stack", "Backend", "Business Software", "Automation"],
    summary:
      "A document and case management platform for a mid-sized law firm. Handles document generation, case tracking, billing, client portal, and compliance auditing across 50+ attorneys.",
    readingTime: "10 min",
    status: "Live in Production",
    year: "2023",
    role: "Lead Engineer",
    tech: ["Next.js", "Express", "PostgreSQL", "Docker", "AWS", "Clerk", "SendGrid"],
    links: {
      caseStudy: "/projects/law-firm-platform",
    },
    executiveSummary: [
      "A case and document management platform built for a mid-sized law firm with 50+ attorneys across three offices. The platform replaced a combination of paper files, shared network drives, and six different SaaS tools that did not integrate with each other.",
      "The system handles document generation from templates, case timeline tracking, time-based billing, a client portal for document sharing, and comprehensive audit logging for compliance. It processes an average of 1,200 document generations per month with zero template errors since launch.",
      "I was the sole engineer on this project, working directly with the firm's partners to define requirements, architect the system, and manage the rollout across all three offices.",
    ],
    problem: [
      "The firm was running on paper files, network drives, and six disconnected SaaS products. Attorneys spent an estimated 4 hours per week searching for documents, tracking case statuses, or manually entering data across systems. Billing was inconsistent because time entries were tracked in spreadsheets and transferred manually to the billing system.",
      "The core requirements were: document generation from legal templates with proper formatting, case timeline with key dates and automated reminders, time tracking integrated with billing, a secure client portal for document exchange, and SOC 2-level audit logging for compliance.",
    ],
    research: [
      "We evaluated practice management platforms (Clio, MyCase, PracticePanther) but found they were rigid in their document workflows and could not match the firm's existing template library without significant rework. The partners valued their established document templates more than any other feature.",
      "The key insight was that attorneys would not adopt the system if it added any friction to document creation. This drove the decision to build a Word-compatible document generation system using docx templates with merge fields, rather than a custom document editor.",
    ],
    engineeringDecisions: [
      {
        decision: "Express over NestJS",
        rationale:
          "The domain was simpler than the CRM — approximately 15 entity types with straightforward relationships. Express with a clean middleware structure was sufficient and reduced the learning curve for future maintenance by junior developers.",
        alternatives: ["NestJS", "Fastify"],
      },
      {
        decision: "PostgreSQL with row-level security",
        rationale:
          "The firm required strict data isolation between cases and clients. Different attorneys should only see cases they work on. PostgreSQL RLS policies provided this at the database level, ensuring that even a compromised API endpoint could not leak data across case boundaries.",
        alternatives: ["MongoDB with application-level filtering", "CockroachDB"],
      },
      {
        decision: "Template-based document generation",
        rationale:
          "Rather than building a custom document editor, we used docx templates with merge fields. Attorneys continue to edit their templates in Microsoft Word, uploading them to the platform. The system merges case data into these templates and exports cleanly formatted documents. This was the single most important adoption factor.",
        alternatives: ["Custom WYSIWYG editor", "LaTeX generation", "PDF form filling"],
      },
    ],
    architecture: [
      { name: "Frontend", items: ["Next.js 13", "Server Components", "Tailwind CSS"] },
      { name: "API Layer", items: ["Express", "RESTful API", "JWT Authentication"] },
      { name: "Authentication", items: ["Clerk", "SAML/SSO", "Role-based Access"] },
      { name: "Database", items: ["PostgreSQL", "Row-Level Security", "Full-Text Search"] },
      { name: "Document Engine", items: ["docx-templates", "Puppeteer (PDF)", "S3 Storage"] },
      { name: "Storage", items: ["AWS S3", "Server-side Encryption"] },
      { name: "Notifications", items: ["SendGrid Email", "In-app Notifications"] },
      { name: "Deployment", items: ["AWS ECS", "RDS", "GitHub Actions"] },
    ],
    timeline: [
      {
        milestone: "Requirements & data model",
        date: "Aug 2023",
        description:
          "Defined 15 entity types, document workflow, and billing rules with firm partners.",
      },
      {
        milestone: "Core document engine",
        date: "Oct 2023",
        description: "Template system, merge engine, PDF export, and document storage.",
      },
      {
        milestone: "Case management MVP",
        date: "Nov 2023",
        description: "Case timeline, task tracking, reminders, and client portal.",
      },
      {
        milestone: "Time tracking & billing",
        date: "Dec 2023",
        description: "Time entry, rate tables, invoice generation, and payment tracking.",
      },
      {
        milestone: "Firm-wide rollout",
        date: "Feb 2024",
        description: "Migration from legacy systems, training across three offices.",
      },
    ],
    challenges: [
      {
        title: "Document formatting fidelity",
        body: "Legal documents have strict formatting requirements — specific fonts, margins, numbering styles, and signature blocks. The docx template approach preserved most formatting but had edge cases with complex tables and nested lists. We solved this by building a validation step that compares rendered documents against a set of formatting rules and alerts the user to potential issues.",
      },
      {
        title: "Attorney adoption",
        body: "The biggest challenge was not technical — it was changing habits. Partners were accustomed to dictating notes to assistants. We built a voice-to-text note system using Whisper API, allowing attorneys to dictate case notes that were automatically categorised and attached to the correct case. This feature alone drove adoption from 30% to 85% in the first month.",
      },
    ],
    results: [
      "1,200+ documents generated per month with zero formatting errors.",
      "85% attorney adoption within 60 days of rollout.",
      "Estimated 3 hours per week saved per attorney on administrative tasks.",
      "Zero security incidents since launch (12 months of production).",
      "Client portal adopted by 90% of active clients for document exchange.",
    ],
    hindsight: [
      "I would have invested more in the template validation system before launch. The formatting edge cases surfaced during the first week of production use, creating friction with early adopters.",
      "The document generation pipeline is synchronous. For complex documents (50+ pages with multiple tables), users wait 10-15 seconds. An async generation with notification would provide a better experience.",
    ],
    lessons: [
      "Template-based document generation is the right approach for professional services. Custom editors add complexity without proportional value.",
      "Adoption strategy is as important as architecture. Building the voice-to-note feature based on observed user behaviour was more impactful than any technical optimisation.",
      "Row-level security at the database layer provides peace of mind for sensitive data. Even with a bug in the API, the data remains isolated.",
    ],
  },
  {
    slug: "aurex-motors",
    name: "Aurex Motors",
    level: 2,
    tags: ["Full Stack", "Backend", "Business Software", "Automation"],
    summary:
      "A dealership management platform integrating inventory, CRM, service scheduling, and financing workflows into a single system for a multi-location automotive group.",
    readingTime: "8 min",
    status: "Live in Production",
    year: "2023",
    role: "Full Stack Engineer",
    tech: ["Next.js", "Express", "PostgreSQL", "Redis", "Docker", "AWS"],
    links: {
      live: "https://aurex-motors.vercel.app",
      caseStudy: "/projects/aurex-motors",
    },
    executiveSummary: [
      "A dealership management platform for a multi-location automotive group. The system replaced four separate tools (inventory management, CRM, service scheduler, and financing calculator) with a single integrated platform.",
      "The platform handles vehicle inventory across five locations, customer relationship tracking, service appointment scheduling with automated reminders, and financing approval workflows. It processes 15,000+ monthly service appointments and tracks 2,000+ vehicles in inventory.",
    ],
    problem: [
      "The dealership group operated with four disconnected systems: a legacy inventory system from 2005, a separate CRM for customer data, a scheduling tool for the service department, and spreadsheets for financing. Sales reps had to check three systems to answer a simple customer question. Service appointments were double-booked because the scheduling tool did not sync with inventory.",
    ],
    research: [
      "Evaluated dealership-specific platforms (Dealertrack, CDK Global) but found them expensive, rigid, and poorly integrated with the group's existing workflows. The 6-figure annual licensing cost made custom development economically favourable within an 18-month breakeven window.",
    ],
    engineeringDecisions: [
      {
        decision: "Express over NestJS",
        rationale:
          "Similar to the law firm platform, the domain had moderate complexity (20 entity types) with straightforward CRUD operations. Express provided a simple, maintainable codebase that could be handed off to the client's internal team after launch.",
        alternatives: ["NestJS", "AdonisJS"],
      },
      {
        decision: "Redis for inventory search",
        rationale:
          "Vehicle inventory search had to be fast — customers browsing the lot expect instant results when filtering by make, model, year, price, and features. We pre-compute searchable vehicle attributes into Redis hashes and search using Redisearch, achieving sub-50ms search responses.",
        alternatives: ["Elasticsearch", "PostgreSQL Full-Text Search"],
      },
      {
        decision: "Monolithic deployment over microservices",
        rationale:
          "With a single developer and a clear domain boundary, a monolithic Next.js + Express application was the most pragmatic choice. The entire application deploys as two services (frontend + API) on AWS ECS. This kept deployment complexity low while maintaining the ability to split services later if needed.",
        alternatives: ["Microservices on EKS", "Serverless (Lambda + DynamoDB)"],
      },
    ],
    architecture: [
      { name: "Frontend", items: ["Next.js 13", "Tailwind CSS", "Framer Motion"] },
      { name: "API Layer", items: ["Express", "RESTful API", "Redis Caching"] },
      { name: "Authentication", items: ["Clerk", "Role-based Access"] },
      { name: "Database", items: ["PostgreSQL", "Redis (Search + Cache)"] },
      { name: "Storage", items: ["AWS S3 (Vehicle Images)", "CloudFront CDN"] },
      { name: "Deployment", items: ["AWS ECS", "RDS", "ElastiCache"] },
    ],
    timeline: [
      {
        milestone: "Core inventory system",
        date: "Mar 2023",
        description: "Vehicle CRUD, image management, inventory search with Redis.",
      },
      {
        milestone: "CRM & customer tracking",
        date: "May 2023",
        description: "Lead tracking, customer profiles, test drive scheduling.",
      },
      {
        milestone: "Service scheduler",
        date: "Jul 2023",
        description: "Appointment booking, automated reminders, service history.",
      },
      {
        milestone: "Financing module",
        date: "Sep 2023",
        description: "Financing calculator, approval workflow, document generation.",
      },
      {
        milestone: "Full launch",
        date: "Oct 2023",
        description: "Rollout across five locations, legacy system shutdown.",
      },
    ],
    challenges: [
      {
        title: "Inventory synchronisation with manufacturer API",
        body: "The manufacturer's inventory API had a rate limit of 60 requests per minute and frequently returned inconsistent data (missing fields, duplicate VINs). We built a caching layer with 5-minute TTL and a reconciliation job that runs every 15 minutes to detect and resolve discrepancies.",
      },
    ],
    results: [
      "15,000+ monthly service appointments processed.",
      "2,000+ vehicles tracked across five locations.",
      "Consolidated four legacy systems into one platform.",
      "Service appointment no-shows reduced by 30% (automated SMS reminders).",
    ],
    hindsight: [
      "The manufacturer API integration should have been abstracted behind a resilient adapter from day one. The inconsistent data from their API caused subtle bugs in inventory counts for the first two months.",
      "I would add a shared customer data layer between the CRM and service modules earlier. The initial design had separate customer tables, which required a merge step when we discovered that the same customer interacted with both sales and service.",
    ],
    lessons: [
      "Third-party API integrations need defensive coding. Never trust external data — validate, transform, and monitor for regressions.",
      "Monolithic architecture is the right choice for small teams and clear domain boundaries. The cost of microservice complexity is rarely justified at this scale.",
    ],
  },

  // ─── LEVEL 3 — ARCHIVE ───
  {
    slug: "markdown-wiki",
    name: "Markdown Wiki Engine",
    level: 3,
    tags: ["Experiments", "Learning", "Frontend"],
    summary:
      "A lightweight wiki engine that renders markdown files as a navigable documentation site. Built to understand static site generation and file-based routing.",
    readingTime: "3 min",
    status: "Archived",
    year: "2022",
    role: "Solo Developer",
    tech: ["Next.js", "MDX", "Tailwind CSS"],
    links: {
      source: "https://github.com",
      caseStudy: "/projects/markdown-wiki",
    },
    executiveSummary: [
      "A lightweight wiki engine built to understand how static site generators work under the hood. It reads markdown files from a directory, generates a searchable documentation site with automatic navigation, table of contents, and cross-referencing. The project served as a learning exercise in file-based routing, MDX compilation, and static generation strategies.",
    ],
    problem: [
      "Existing documentation tools (Docusaurus, GitBook) are feature-rich but opinionated. I wanted to understand the underlying mechanics — how markdown is compiled, how navigation trees are generated, and how search indices are built.",
    ],
    research: [],
    engineeringDecisions: [
      {
        decision: "Next.js with getStaticPaths",
        rationale:
          "The project was specifically about understanding Next.js's static generation. Using getStaticPaths to map markdown files to routes was the core learning goal.",
      },
      {
        decision: "Custom MDX compilation",
        rationale:
          "Rather than using next/mdx directly, I built a custom compilation pipeline using unified/remark/rehype to understand the transformation chain from markdown to HTML.",
        alternatives: ["next/mdx", "Contentlayer"],
      },
    ],
    architecture: [
      { name: "Frontend", items: ["Next.js", "MDX", "Tailwind CSS"] },
      { name: "Search", items: ["Lunr.js (client-side)", "Pre-built search index"] },
    ],
    timeline: [
      {
        milestone: "Core rendering engine",
        date: "Nov 2022",
        description: "MDX compilation, file-based routing, and navigation tree generation.",
      },
      {
        milestone: "Search & cross-referencing",
        date: "Dec 2022",
        description: "Built client-side search index and automatic wiki-link detection.",
      },
    ],
    challenges: [
      {
        title: "Recursive navigation tree generation",
        body: "Markdown files can reference each other in loops (page A links to page B, which links back to page A). The initial navigation generator entered infinite recursion. Solved by maintaining a visited set during tree traversal.",
      },
    ],
    results: [
      "Successfully renders a 50-page documentation site with full-text search.",
      "Navigation tree handles deeply nested content (up to 6 levels tested).",
    ],
    hindsight: [
      "Contentlayer or next-mdx-remote would have saved significant development time. The custom compilation pipeline was educational but not reusable.",
    ],
    lessons: [
      "Understanding the markdown-to-HTML compilation pipeline is valuable knowledge for any web developer building content-driven sites.",
      "Sometimes the most valuable outcome of a project is what you learn, not what you ship.",
    ],
  },
  {
    slug: "cli-task-runner",
    name: "CLI Task Runner",
    level: 3,
    tags: ["Experiments", "Learning", "Automation", "Backend"],
    summary:
      "A command-line task runner for automating repetitive development workflows. Inspired by Make and Just, built in Node.js to understand task orchestration.",
    readingTime: "2 min",
    status: "Archived",
    year: "2022",
    role: "Solo Developer",
    tech: ["Node.js", "TypeScript", "Commander.js"],
    links: {
      source: "https://github.com",
      caseStudy: "/projects/cli-task-runner",
    },
    executiveSummary: [
      "A CLI task runner built in Node.js for automating development workflows. Supports parallel task execution, dependency resolution, file watching, and custom plugin hooks. Built to understand the internals of tools like Make, Just, and NPM scripts.",
    ],
    problem: [
      "Development teams often rely on shell scripts, Makefiles, and NPM scripts for task automation. Each has limitations: shell scripts are not cross-platform, Makefiles have a steep learning curve for non-C developers, and NPM scripts lack dependency resolution. I wanted to understand these limitations by building an alternative.",
    ],
    research: [],
    engineeringDecisions: [
      {
        decision: "Commander.js for CLI framework",
        rationale:
          "The most mature CLI framework in Node.js. Provides argument parsing, help generation, and command nesting out of the box.",
        alternatives: ["Yargs", "oclif"],
      },
    ],
    architecture: [
      { name: "CLI", items: ["Commander.js", "TypeScript", "Node.js"] },
      {
        name: "Task Engine",
        items: ["Dependency Graph (DAG)", "Parallel Execution", "File Watching"],
      },
    ],
    timeline: [
      {
        milestone: "Task definition & parsing",
        date: "Aug 2022",
        description: "YAML-based task definitions with dependency declarations.",
      },
      {
        milestone: "Execution engine",
        date: "Sep 2022",
        description: "DAG resolution, parallel execution, and error handling.",
      },
    ],
    results: [
      "Successfully runs 50+ parallel tasks with correct dependency ordering.",
      "File watcher triggers selective re-runs based on changed files.",
    ],
    challenges: [],
    hindsight: [
      "Building a production-ready task runner is a significant undertaking. Just and Task are mature alternatives that I would recommend for real projects.",
    ],
    lessons: [
      "DAG-based dependency resolution is a solvable but non-trivial computer science problem. Understanding topological sort and cycle detection was the most valuable outcome.",
    ],
  },
  {
    slug: "event-bus-prototype",
    name: "Event Bus Prototype",
    level: 3,
    tags: ["Experiments", "Backend", "Research"],
    summary:
      "An in-memory event bus with pub/sub patterns, retry logic, and dead-letter queues. Built to understand message broker internals before adopting Kafka.",
    readingTime: "2 min",
    status: "Archived",
    year: "2021",
    role: "Solo Developer",
    tech: ["Node.js", "TypeScript", "Redis"],
    links: {
      source: "https://github.com",
      caseStudy: "/projects/event-bus-prototype",
    },
    executiveSummary: [
      "An in-memory event bus prototype built to understand message broker concepts before introducing Kafka into a production stack. Supports pub/sub patterns, consumer groups, retry with exponential backoff, and dead-letter queues.",
    ],
    problem: [
      "A production application needed event-driven communication between services, but the team had no experience with message brokers. Rather than adopting Kafka blindly, I built a prototype to understand partitioning, consumer offsets, and failure handling patterns.",
    ],
    research: [],
    engineeringDecisions: [
      {
        decision: "Node.js EventEmitter + Redis pub/sub",
        rationale:
          "The prototype needed to demonstrate pub/sub patterns without the complexity of Kafka's log-based architecture. EventEmitter provided the core pattern, and Redis pub/sub demonstrated cross-process message delivery.",
        alternatives: ["Kafka (local)", "RabbitMQ", "NATS"],
      },
    ],
    architecture: [
      { name: "Core", items: ["EventEmitter", "Redis Pub/Sub", "TypeScript"] },
      {
        name: "Patterns",
        items: ["Pub/Sub", "Consumer Groups", "Retry with Backoff", "Dead Letter Queue"],
      },
    ],
    timeline: [
      {
        milestone: "Core pub/sub",
        date: "Oct 2021",
        description: "EventEmitter-based pub/sub with typed events.",
      },
      {
        milestone: "Reliability patterns",
        date: "Nov 2021",
        description: "Retry with exponential backoff, DLQ, and consumer acknowledgements.",
      },
    ],
    results: [
      "Successfully demonstrated event-driven patterns to the team.",
      "Informed the decision to adopt Kafka with confidence in the architectural patterns.",
    ],
    challenges: [],
    hindsight: [
      "The prototype was valuable for learning but would not be production-ready. We adopted Kafka for the actual implementation, which was the right decision.",
    ],
    lessons: [
      "Building a simplified version of a complex system is an effective way to evaluate architectural decisions before committing to a production dependency.",
      "Event-driven architecture requires careful consideration of failure modes that are not obvious until you implement them.",
    ],
  },
];

export const allTags = [...new Set(projects.flatMap((p) => p.tags))].sort() as Project["tags"];

export const projectLevelLabels: Record<number, string> = {
  1: "Flagship",
  2: "Featured",
  3: "Archive",
};
