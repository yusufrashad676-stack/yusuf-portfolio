import type { UseCategory } from "@/content/uses";

/**
 * UNCONFIRMED USES DRAFTS — NOT PUBLIC.
 *
 * The hardware, software, editor, workflow, and AI-tool details below came from
 * the earlier portfolio generation and were NEVER confirmed by Yusuf. They are
 * kept here for convenience only. Each item must be confirmed before it may
 * move into `src/content/uses.ts`.
 */
export const draftUseCategories: UseCategory[] = [
  {
    key: "hardware",
    label: "Hardware",
    items: [
      { name: 'MacBook Pro 16" M3 Max', detail: "64GB RAM, 1TB storage" },
      { name: "Apple Studio Display", detail: "Primary display" },
      { name: "Keychron Q1 Pro", detail: "Mechanical keyboard, Gateron Brown switches" },
      { name: "Logitech MX Master 3S", detail: "Daily driver mouse" },
      { name: "AirPods Pro 2", detail: "Audio for calls and focus" },
    ],
  },
  {
    key: "software",
    label: "Software",
    items: [
      { name: "Visual Studio Code", detail: "Primary editor with Vim keybindings" },
      { name: "Warp", detail: "Terminal with AI features" },
      { name: "Arc Browser", detail: "Daily browser for development" },
      { name: "iTerm2", detail: "Secondary terminal" },
      { name: "Obsidian", detail: "Engineering notes and knowledge base" },
    ],
  },
  {
    key: "editor",
    label: "Editor",
    items: [
      { name: "Theme", detail: "One Dark Pro (modified)" },
      { name: "Font", detail: "JetBrains Mono, 14px" },
      { name: "Extensions", detail: "Vim, ESLint, Prettier, Tailwind CSS IntelliSense" },
      { name: "Settings", detail: "Format on save, bracket pair colorization, minimap off" },
    ],
  },
  {
    key: "workflow",
    label: "Workflow",
    items: [
      { name: "Git", detail: "Feature branch workflow with squash merges" },
      { name: "Hosting", detail: "Vercel for continuous deployment of this site" },
      { name: "Editor tooling", detail: "ESLint, Prettier, and Husky pre-commit hooks" },
      { name: "Package management", detail: "npm for dependency and script management" },
    ],
  },
  {
    key: "ai",
    label: "AI Tools",
    items: [
      { name: "Claude", detail: "Architecture discussions, code review, technical writing" },
      { name: "LLM APIs", detail: "Experimenting with AI features and assistants" },
      { name: "Copilot", detail: "Inline code completion in VS Code" },
      { name: "Warp AI", detail: "Command-line assistance and debugging" },
    ],
  },
];
