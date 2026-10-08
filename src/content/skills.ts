import type { SkillTier } from "@/types";

export const skillTierOrder: SkillTier[] = ["professional", "projects", "learning"];

export const skillTierLabels: Record<SkillTier, string> = {
  professional: "Comfortable using professionally",
  projects: "Used in projects",
  learning: "Experimented with / currently learning",
};

export const skillsByTier: Record<SkillTier, string[]> = {
  professional: [
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Node.js",
    "NestJS",
    "Express",
    "REST APIs",
    "PostgreSQL",
    "SQL",
    "OpenAI / LLM APIs",
    "Python",
    "Docker",
    "GitHub Actions",
    "Vercel",
    "Git",
    "GitHub",
    "npm",
  ],
  projects: ["Framer Motion"],
  learning: [
    "AI / ML engineering",
    "LLM application development",
    "RAG",
    "AI agents",
    "Workflow automation",
    "System design",
    "Software architecture",
    "Advanced backend",
    "FastAPI / Flask",
    "DevOps skills",
    "IoT and smart systems",
    "Game development",
  ],
};
