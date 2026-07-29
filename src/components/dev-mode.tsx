"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cpu, Activity, Clock, GitBranch, HardDrive } from "lucide-react";
import { siteConfig } from "@/constants";
import { projects } from "@/constants/projects";
import { notebookEntries } from "@/constants/notebook";

const shortcut = { key: "d", meta: true, shift: true };

export function DevMode() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.metaKey && e.shiftKey && e.key === shortcut.key) {
        e.preventDefault();
        setActive((p) => !p);
      }
      if (e.key === "Escape" && active) setActive(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [active]);

  const toggle = useCallback(() => setActive((p) => !p), []);

  return (
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-primary/95 dark:bg-primary-dark/95 fixed inset-0 z-50 overflow-y-auto backdrop-blur-sm"
          >
            <div className="mx-auto max-w-2xl px-6 py-16">
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Cpu className="text-accent h-5 w-5" />
                  <span className="text-body text-text dark:text-surface font-mono font-medium">
                    Developer Mode
                  </span>
                </div>
                <button
                  onClick={toggle}
                  className="text-text-muted hover:text-text dark:hover:text-surface transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* System Info */}
                <section>
                  <h2 className="text-caption text-accent mb-3 flex items-center gap-2 font-mono tracking-wider uppercase">
                    <Activity className="h-3 w-3" /> System Information
                  </h2>
                  <div className="border-border/60 dark:border-border-dark/60 bg-surface/50 dark:bg-surface-dark/50 space-y-2 rounded-xl border p-5 font-mono text-sm">
                    {[
                      ["Site", siteConfig.name],
                      ["Version", "v1.0"],
                      ["Framework", "Next.js 16.2.12"],
                      ["Runtime", "Node.js (Turbopack)"],
                      ["Rendering", "Static Generation (SSG)"],
                      ["Animation", "Framer Motion 12"],
                      ["Styling", "Tailwind CSS v4"],
                      ["Font", "Inter + JetBrains Mono"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between">
                        <span className="text-text-muted dark:text-surface/50">{k}</span>
                        <span className="text-text dark:text-surface">{v}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Stats */}
                <section>
                  <h2 className="text-caption text-accent mb-3 flex items-center gap-2 font-mono tracking-wider uppercase">
                    <HardDrive className="h-3 w-3" /> Engineering Metrics
                  </h2>
                  <div className="border-border/60 dark:border-border-dark/60 bg-surface/50 dark:bg-surface-dark/50 space-y-2 rounded-xl border p-5 font-mono text-sm">
                    {[
                      ["Total Projects", String(projects.length)],
                      ["Flagship (L1)", String(projects.filter((p) => p.level === 1).length)],
                      ["Featured (L2)", String(projects.filter((p) => p.level === 2).length)],
                      ["Archive (L3)", String(projects.filter((p) => p.level === 3).length)],
                      ["Notebook Entries", String(notebookEntries.length)],
                      ["Total Pages", "9"],
                      ["Build Time", "< 3s"],
                      ["Bundle Size", "Optimized"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between">
                        <span className="text-text-muted dark:text-surface/50">{k}</span>
                        <span className="text-text dark:text-surface">{v}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Build Info */}
                <section>
                  <h2 className="text-caption text-accent mb-3 flex items-center gap-2 font-mono tracking-wider uppercase">
                    <GitBranch className="h-3 w-3" /> Build Information
                  </h2>
                  <div className="border-border/60 dark:border-border-dark/60 bg-surface/50 dark:bg-surface-dark/50 space-y-2 rounded-xl border p-5 font-mono text-sm">
                    {[
                      ["Commit", "193526a"],
                      ["Branch", "main"],
                      ["Deployment", "Vercel (Production)"],
                      ["Built", new Date().toISOString().split("T")[0]],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between">
                        <span className="text-text-muted dark:text-surface/50">{k}</span>
                        <span className="text-text dark:text-surface">{v}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Keyboard Shortcuts */}
                <section>
                  <h2 className="text-caption text-accent mb-3 flex items-center gap-2 font-mono tracking-wider uppercase">
                    <Clock className="h-3 w-3" /> Keyboard Shortcuts
                  </h2>
                  <div className="border-border/60 dark:border-border-dark/60 bg-surface/50 dark:bg-surface-dark/50 space-y-2 rounded-xl border p-5 font-mono text-sm">
                    {[
                      ["Open Command Palette", "⌘K"],
                      ["Toggle Developer Mode", "⌘⇧D"],
                      ["Toggle Dark Mode", "Via navbar toggle"],
                      ["Close Modals", "Esc"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between">
                        <span className="text-text-muted dark:text-surface/50">{k}</span>
                        <kbd className="bg-surface-elevated dark:bg-surface-elevated-dark text-text dark:text-surface rounded px-2 py-0.5">
                          {v}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <p className="text-caption text-text-muted dark:text-surface/30 mt-8 text-center font-mono">
                Press{" "}
                <kbd className="bg-surface-elevated dark:bg-surface-elevated-dark rounded px-1.5 py-0.5">
                  ⌘⇧D
                </kbd>{" "}
                to close Developer Mode
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
