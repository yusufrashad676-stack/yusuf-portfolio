import Link from "next/link";
import { siteConfig, EMAIL } from "@/constants";
import { SectionContainer } from "@/components/ui/section-container";
import { Divider } from "@/components/ui/divider";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-border/50 dark:border-border-dark/50 bg-primary dark:bg-primary-dark w-full border-t">
      <SectionContainer className="py-10 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="text-body-lg text-text dark:text-surface font-semibold transition-opacity hover:opacity-70"
            >
              {siteConfig.name}
            </Link>
            <p className="text-small text-text-muted dark:text-surface/50 max-w-xs">
              Production systems. Precision engineering. Quiet confidence.
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
            <div className="flex flex-col gap-2">
              <span className="text-caption text-text-muted dark:text-surface/40 font-medium tracking-wider uppercase">
                Navigation
              </span>
              {siteConfig.navItems.slice(0, 4).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-small text-text-muted dark:text-surface/50 hover:text-text dark:hover:text-surface transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-caption text-text-muted dark:text-surface/40 font-medium tracking-wider uppercase">
                Elsewhere
              </span>
              {siteConfig.navItems.slice(4).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-small text-text-muted dark:text-surface/50 hover:text-text dark:hover:text-surface transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-caption text-text-muted dark:text-surface/40 font-medium tracking-wider uppercase">
                Contact
              </span>
              <a
                href={`mailto:${EMAIL}`}
                className="text-small text-text-muted dark:text-surface/50 hover:text-text dark:hover:text-surface transition-colors"
              >
                {EMAIL}
              </a>
            </div>
          </div>
        </div>

        <Divider className="my-6" />

        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-caption text-text-muted dark:text-surface/40">
            &copy; {currentYear} {siteConfig.name}
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="text-caption text-text-muted dark:text-surface/40 hover:text-accent transition-colors"
          >
            {EMAIL}
          </a>
        </div>
      </SectionContainer>
    </footer>
  );
}
