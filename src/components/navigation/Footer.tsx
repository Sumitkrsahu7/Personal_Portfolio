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
    <footer className="light-navy-footer border-t border-border-subtle bg-bg-secondary/50">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 py-9 sm:px-6 sm:py-12 lg:px-10">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="border-b border-border-subtle pb-6 md:col-span-5 md:border-b-0 md:pb-0">
            <Link
              href="/#home"
              className="inline-flex items-center gap-3 text-sm font-semibold text-text-primary"
            >
              <span className="font-mono text-sm font-bold tracking-[0.2em]">
                SK<span className="text-accent">.</span>
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
                Velanture
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-secondary">
              Independent digital development studio led by Sumit Kumar—designing
              and building websites, full-stack applications, APIs, and software
              solutions around your business.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 md:contents">
            <div className="md:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                Navigation
              </p>
              <ul className="mt-3 space-y-2">
                {NAV_ITEMS.map((item) => (
                  <li key={item.sectionId}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[28px] items-center text-sm text-text-secondary transition-colors hover:text-text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              {(SITE_CONFIG.links.upwork.url ||
                SITE_CONFIG.links.github.url ||
                SITE_CONFIG.links.linkedin.url) ? (
                <>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    Connect
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SITE_CONFIG.links.upwork.url ? (
                      <a
                        href={SITE_CONFIG.links.upwork.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-border-strong bg-bg-card px-3.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
                      >
                        <span>Upwork</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                    {SITE_CONFIG.links.github.url ? (
                      <a
                        href={SITE_CONFIG.links.github.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub Profile"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-border-subtle bg-bg-card px-3 py-1.5 text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : null}
                    {SITE_CONFIG.links.linkedin.url ? (
                      <a
                        href={SITE_CONFIG.links.linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn Profile"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-border-subtle bg-bg-card px-3 py-1.5 text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                      >
                        <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>LinkedIn</span>
                      </a>
                    ) : null}
                  </div>
                </>
              ) : (
                <>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    Inquiries
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-text-secondary sm:text-sm">
                    Ready to discuss a website, app, or API?
                  </p>
                  <Link
                    href="/#contact"
                    className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-border-strong bg-bg-card px-3.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-row items-center justify-between gap-3 border-t border-border-subtle pt-5 sm:mt-10 sm:pt-6">
          <p className="font-mono text-[11px] text-text-muted sm:text-xs">
            © {currentYear} Velanture · Sumit Kumar
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-bg-card px-3.5 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
