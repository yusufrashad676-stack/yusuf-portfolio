import type { NavItem, SiteConfig } from "@/types";
import { notebookEntries } from "@/content/notebook";
import { uses } from "@/content/uses";

export const EMAIL = "hello@yusuf.dev";

export const CV = {
  path: null as string | null,
};

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/projects" },
  ...(notebookEntries.length > 0 ? [{ label: "Notebook", href: "/notebook" }] : []),
  { label: "Now", href: "/now" },
  ...(uses.length > 0 ? [{ label: "Uses", href: "/uses" }] : []),
  { label: "Open Desk", href: "/desk" },
];

export const siteConfig: SiteConfig = {
  name: "Yusuf",
  title: "Yusuf — Software Engineer",
  description:
    "Software Engineer in Egypt. Problem-first: I understand the real problem, then design and build the right solution — full-stack web applications, CRM and management systems, automation, and AI-powered software.",
  url: "https://yusuf-portfolio-one.vercel.app",
  ogImage: "/og.png",
  author: "Yusuf",
  email: EMAIL,
  navItems,
  socialLinks: [],
};

export const publicPages: NavItem[] = [
  ...navItems,
  { label: "Roadmap", href: "/roadmap" },
  { label: "Build Log", href: "/build-log" },
  { label: "Changelog", href: "/changelog" },
];
