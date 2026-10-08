"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { cn } from "@/utils/cn";
import { siteConfig, EMAIL } from "@/content/site";
import { IconButton } from "@/components/ui/icon-button";
import { Divider } from "@/components/ui/divider";

export function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-primary/80 dark:bg-primary-dark/80 border-border/50 dark:border-border-dark/50 border-b backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <nav
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-8 lg:px-12"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="text-body-lg text-text dark:text-surface font-semibold transition-opacity hover:opacity-70"
          >
            {siteConfig.name}
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {siteConfig.navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className="group text-small text-text-muted hover:text-text dark:text-surface/50 dark:hover:text-surface font-medium transition-colors duration-200"
                >
                  <span className="relative">
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "bg-accent absolute inset-x-0 -bottom-1.5 h-px origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <IconButton
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              size="sm"
            >
              <Sun className="h-4 w-4 scale-100 rotate-0 transition-transform dark:scale-0 dark:-rotate-90" />
              <Moon className="absolute h-4 w-4 scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0" />
            </IconButton>

            <IconButton
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              size="sm"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </IconButton>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-primary dark:bg-primary-dark fixed inset-0 z-30 md:hidden"
        >
          <div className="flex h-16" />
          <nav className="flex flex-col gap-1 px-6 pt-4" aria-label="Mobile navigation">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobile}
                className="text-body-lg text-text-muted dark:text-surface/50 hover:text-text dark:hover:text-surface rounded-lg px-4 py-3 font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Divider className="my-4" />
            <a
              href={`mailto:${EMAIL}`}
              onClick={closeMobile}
              className="text-body bg-text text-surface hover:bg-accent hover:text-text dark:bg-surface dark:text-text dark:hover:bg-accent inline-flex h-11 items-center justify-center rounded-lg px-6 font-medium transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              Get in Touch
            </a>
          </nav>
        </motion.div>
      )}
    </>
  );
}
