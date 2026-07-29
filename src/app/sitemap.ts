import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants";
import { projects } from "@/constants/projects";
import { notebookEntries } from "@/constants/notebook";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { url: siteConfig.url, priority: 1 },
    { url: `${siteConfig.url}/projects`, priority: 0.9 },
    { url: `${siteConfig.url}/notebook`, priority: 0.8 },
    { url: `${siteConfig.url}/now`, priority: 0.7 },
    { url: `${siteConfig.url}/uses`, priority: 0.6 },
    { url: `${siteConfig.url}/desk`, priority: 0.7 },
    { url: `${siteConfig.url}/roadmap`, priority: 0.5 },
    { url: `${siteConfig.url}/build-log`, priority: 0.5 },
    { url: `${siteConfig.url}/changelog`, priority: 0.4 },
  ];

  const projectRoutes = projects.map((p) => ({
    url: `${siteConfig.url}${p.links.caseStudy}`,
    priority: 0.8,
  }));

  const notebookRoutes = notebookEntries.map((e) => ({
    url: `${siteConfig.url}/notebook/${e.slug}`,
    priority: 0.7,
  }));

  return [...routes, ...projectRoutes, ...notebookRoutes].map((route) => ({
    ...route,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
  }));
}
