import Link from "next/link";
import { siteConfig, EMAIL } from "@/content/site";
import { SectionContainer } from "@/components/ui/section-container";
import { Divider } from "@/components/ui/divider";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const mainNav = siteConfig.navItems.filter((item) => item.href !== "/");

  return (
    <footer className="border-border/50 dark:border-border-dark/50 bg-primary dark:bg-primary-dark w-full border-t">
      <SectionContainer className="py-8 md:py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-8">
          <div className="flex flex-row items-center justify-between gap-4 md:flex-col md:items-start md:gap-2">
            <Link
              href="/"
              className="text-body-lg text-text dark:text-surface font-semibold transition-opacity hover:opacity-70"
            >
              {siteConfig.name}
            </Link>
            <p className="text-small text-text-muted dark:text-surface/50 max-w-xs">
              Software Engineer in Egypt, building practical software for real problems — from
              full-stack applications to AI-powered automation.
            </p>
          </div>

          <div className="flex flex-row gap-12">
            <div className="flex flex-col gap-2">
              <span className="text-caption text-text-muted dark:text-surface/50 font-medium tracking-wider uppercase">
                Navigation
              </span>
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-small text-text-muted dark:text-surface/50 hover:text-text dark:hover:text-surface transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/build-log"
                className="text-small text-text-muted dark:text-surface/50 hover:text-text dark:hover:text-surface transition-colors"
              >
                Build Log
              </Link>
              <Link
                href="/changelog"
                className="text-small text-text-muted dark:text-surface/50 hover:text-text dark:hover:text-surface transition-colors"
              >
                Changelog
              </Link>
              <Link
                href="/roadmap"
                className="text-small text-text-muted dark:text-surface/50 hover:text-text dark:hover:text-surface transition-colors"
              >
                Roadmap
              </Link>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-caption text-text-muted dark:text-surface/50 font-medium tracking-wider uppercase">
                Contact
              </span>
              <a
                href={`mailto:${EMAIL}`}
                className="text-small text-text-muted dark:text-surface/50 hover:text-text dark:hover:text-surface transition-colors"
              >
                {EMAIL}
              </a>
              <span className="text-small text-text-muted dark:text-surface/50">
                Based in Egypt · Remote worldwide
              </span>
            </div>
          </div>
        </div>

        <Divider className="my-5" />

        <p className="text-caption text-text-muted dark:text-surface/50 text-center">
          &copy; {currentYear} {siteConfig.name}
        </p>
      </SectionContainer>
    </footer>
  );
}
