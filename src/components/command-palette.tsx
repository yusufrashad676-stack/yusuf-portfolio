"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, FileText, BookOpen, Command, ChevronRight } from "lucide-react";
import { projects } from "@/constants/projects";
import { notebookEntries } from "@/constants/notebook";
import { cn } from "@/utils/cn";

const pages = [
  { label: "Home", href: "/", icon: "home" },
  { label: "The Lab", href: "/projects", icon: "lab" },
  { label: "Notebook", href: "/notebook", icon: "notebook" },
  { label: "Now", href: "/now", icon: "now" },
  { label: "Uses", href: "/uses", icon: "uses" },
  { label: "Open Desk", href: "/desk", icon: "desk" },
  { label: "Roadmap", href: "/roadmap", icon: "roadmap" },
  { label: "Build Log", href: "/build-log", icon: "build" },
  { label: "Changelog", href: "/changelog", icon: "changelog" },
];

type Result = {
  label: string;
  href: string;
  type: "page" | "project" | "notebook";
};

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prevOpen) => {
          const nextOpen = !prevOpen;
          if (nextOpen) {
            setQuery("");
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 50);
          }
          return nextOpen;
        });
      }
      if (e.key === "Escape") setOpen(false);
      if (e.key === "d" && e.metaKey && e.shiftKey) {
        e.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];

    const matches: Result[] = [];

    for (const page of pages) {
      if (page.label.toLowerCase().includes(q)) {
        matches.push({ label: page.label, href: page.href, type: "page" });
      }
    }

    for (const p of projects) {
      if (p.name.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))) {
        matches.push({ label: p.name, href: p.links.caseStudy, type: "project" });
      }
    }

    for (const entry of notebookEntries) {
      if (
        entry.title.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        matches.push({ label: entry.title, href: `/notebook/${entry.slug}`, type: "notebook" });
      }
    }

    return matches.slice(0, 12);
  }, [query]);

  const navigate = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router],
  );

  const handleQueryChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setSelectedIndex(0);
  }, []);

  useEffect(() => {
    if (listRef.current && selectedIndex >= 0) {
      const el = listRef.current.children[selectedIndex] as HTMLElement | undefined;
      el?.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && results[selectedIndex]) {
        navigate(results[selectedIndex].href);
      }
    },
    [results, selectedIndex, navigate],
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-surface dark:bg-surface-dark dark:border-border-dark mx-auto mt-[15vh] max-w-lg overflow-hidden rounded-xl border shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-border/50 dark:border-border-dark/50 flex items-center gap-3 border-b px-4">
              <Search className="text-text-muted h-4 w-4 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={handleQueryChange}
                onKeyDown={handleKeyDown}
                placeholder="Search pages, projects, notes..."
                className="text-body text-text dark:text-surface placeholder:text-text-muted/50 h-12 w-full bg-transparent outline-none"
              />
              <kbd className="text-caption text-text-muted dark:text-surface/40 hidden shrink-0 rounded-md border px-1.5 py-0.5 font-mono sm:block">
                <Command className="inline h-3 w-3" />K
              </kbd>
            </div>

            <div ref={listRef} className="max-h-72 overflow-y-auto p-2">
              {query && results.length === 0 && (
                <p className="text-caption text-text-muted dark:text-surface/40 px-3 py-6 text-center">
                  No results found.
                </p>
              )}

              {results.map((result, i) => (
                <button
                  key={`${result.type}-${result.href}`}
                  onClick={() => navigate(result.href)}
                  className={cn(
                    "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-150",
                    i === selectedIndex
                      ? "bg-accent/10 text-text dark:text-surface"
                      : "text-text-muted dark:text-surface/60 hover:text-text dark:hover:text-surface",
                  )}
                >
                  {result.type === "page" && <FileText className="h-4 w-4 shrink-0" />}
                  {result.type === "project" && <BookOpen className="h-4 w-4 shrink-0" />}
                  {result.type === "notebook" && (
                    <span className="text-accent text-caption shrink-0 font-mono">N</span>
                  )}
                  <div className="flex-1 truncate">
                    <span className="text-small font-medium">{result.label}</span>
                  </div>
                  <span className="text-caption text-text-muted dark:text-surface/30 shrink-0 font-mono">
                    {result.type}
                  </span>
                  <ChevronRight className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                </button>
              ))}

              {!query && (
                <div className="space-y-1">
                  <p className="text-caption text-text-muted dark:text-surface/30 px-3 pt-2 pb-1 font-mono tracking-wider uppercase">
                    Pages
                  </p>
                  {pages.map((page) => (
                    <button
                      key={page.href}
                      onClick={() => navigate(page.href)}
                      className="text-text-muted dark:text-surface/60 hover:text-text dark:hover:text-surface group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors duration-150"
                    >
                      <FileText className="h-4 w-4 shrink-0" />
                      <span className="text-small font-medium">{page.label}</span>
                      <ChevronRight className="ml-auto h-3 w-3 shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="border-border/50 dark:border-border-dark/50 hidden items-center gap-4 border-t px-4 py-2 sm:flex">
              <div className="flex items-center gap-1.5">
                <kbd className="text-caption bg-surface-elevated dark:bg-surface-elevated-dark rounded px-1.5 py-0.5 font-mono">
                  ↑
                </kbd>
                <kbd className="text-caption bg-surface-elevated dark:bg-surface-elevated-dark rounded px-1.5 py-0.5 font-mono">
                  ↓
                </kbd>
                <span className="text-caption text-text-muted dark:text-surface/40">navigate</span>
              </div>
              <div className="flex items-center gap-1.5">
                <kbd className="text-caption bg-surface-elevated dark:bg-surface-elevated-dark rounded px-1.5 py-0.5 font-mono">
                  ↵
                </kbd>
                <span className="text-caption text-text-muted dark:text-surface/40">open</span>
              </div>
              <div className="flex items-center gap-1.5">
                <kbd className="text-caption bg-surface-elevated dark:bg-surface-elevated-dark rounded px-1.5 py-0.5 font-mono">
                  esc
                </kbd>
                <span className="text-caption text-text-muted dark:text-surface/40">close</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
