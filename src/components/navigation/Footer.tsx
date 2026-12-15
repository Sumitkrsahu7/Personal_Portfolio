"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/#home"
              className="inline-flex items-center gap-2.5 text-sm font-semibold text-text-primary"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-strong bg-bg-card font-mono text-[11px] font-semibold text-accent">
                SK
              </span>
              <span>{SITE_CONFIG.name}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-secondary">
              {SITE_CONFIG.role}. Designing and engineering reliable .NET,
              Angular, and SQL Server web applications with clean architecture
              and clear communication.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
              Navigation
            </p>
            <ul className="mt-3 space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    className="text-sm text-text-secondary transition-colors hover:text-text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
              Connect
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={SITE_CONFIG.links.upwork.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-card px-3.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <span>Upwork</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-card px-3 py-1.5 text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
              >
                <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_CONFIG.links.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-card px-3 py-1.5 text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
              >
                <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-5 sm:flex-row sm:items-center">
          <p className="text-xs text-text-muted">
            © {currentYear} {SITE_CONFIG.name}. Built with Next.js &amp;
            TypeScript.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-card px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
