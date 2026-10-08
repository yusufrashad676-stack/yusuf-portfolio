import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "digital-wave-crm",
    name: "Digital Wave CRM",
    level: 1,
    tags: ["CRM", "Full Stack", "Backend", "Frontend", "Automation", "AI"],
    summary:
      "A real CRM product developed by our company as part of our software platform — centralizing customer management, the sales pipeline, workflows, and day-to-day operations for businesses.",
    status: "Venture in progress",
    role: "Co-founder & Co-developer — built together with my co-founder, Khaled.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "JavaScript",
      "HTML / CSS",
      "React Query / SWR",
      "Framer Motion",
      "Node.js",
      "NestJS",
      "Express",
      "Python",
      "FastAPI / Flask",
      "REST APIs",
    ],
    links: {
      caseStudy: "/projects/digital-wave-crm",
    },
    features: [
      "Customer management",
      "Sales pipeline",
      "Tasks & follow-ups",
      "Activity log / notes",
      "Dashboard / reports",
      "Roles & permissions",
      "Workflows / automation",
      "AI features",
      "Invoices / documents",
      "Business settings",
    ],
    executiveSummary: [
      "Digital Wave CRM is a real product developed by our company as part of our software platform, designed to solve real business CRM and workflow management needs. It centralizes customer management, workflows, and operations in one system.",
      "My role is Co-founder & Co-developer. My co-founder, Khaled, and I built the product together, sharing responsibility for designing, developing, and evolving the CRM — we did not split domains; both of us worked across all parts.",
    ],
    problem: [
      "Businesses that need a CRM to manage customers, sales, workflows, and day-to-day operations end up juggling the same information across scattered tools and manual processes.",
      "Digital Wave CRM solves this by centralizing customer data, bringing clarity to the sales pipeline, removing manual work, and making workflows visible — one system for customers, sales, workflows, and day-to-day operations.",
      "The product is a venture in progress: it is being built by our company, not presented as an already-settled company or a finished product.",
    ],
  },
];

export const allTags = [...new Set(projects.flatMap((p) => p.tags))].sort() as Project["tags"];

export const projectLevelLabels: Record<number, string> = {
  1: "Flagship",
  2: "Featured",
  3: "Archive",
};
