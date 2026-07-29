import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Yusuf",
  title: "Yusuf — Staff Engineer",
  description:
    "Staff-level full-stack engineer. Builds production systems across frontend architecture, backend services, and AI integration. 7 case studies including a CRM serving 12,000+ users.",
  url: "https://yusuf.dev",
  ogImage: "/og.png",
  author: "Yusuf",
  email: "hello@yusuf.dev",
  navItems: [
    { label: "Home", href: "/" },
    { label: "The Lab", href: "/projects" },
    { label: "Notebook", href: "/notebook" },
    { label: "Now", href: "/now" },
    { label: "Uses", href: "/uses" },
    { label: "Open Desk", href: "/desk" },
  ],
  socialLinks: [],
};

export const EMAIL = "hello@yusuf.dev";
