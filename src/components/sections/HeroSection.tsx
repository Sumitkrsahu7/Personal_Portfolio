import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { EngineeringSculpture3D } from "@/components/ui/EngineeringSculpture3D";
import { HeroEntrance } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border-subtle"
    >
      {/* Subtle architectural grid masked cleanly */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-18 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <HeroEntrance delay={0}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-l-2 border-accent pl-3.5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-text-primary">
                  {SITE_CONFIG.name}
                </p>
                <span className="text-border-strong" aria-hidden="true">
                  /
                </span>
                <p className="font-mono text-xs text-text-secondary">
                  {SITE_CONFIG.role}
                </p>
                {SITE_CONFIG.availability.show ? (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {SITE_CONFIG.availability.label}
                  </span>
                ) : null}
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.05}>
              <h1
                id="hero-heading"
                className="mt-5 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
              >
                Building Digital Products with{" "}
                <span className="font-serif italic font-normal text-accent">
                  Thoughtful Engineering.
                </span>
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.1}>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-[1.05rem]">
                {SITE_CONFIG.subheadline}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.15}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="#work"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-contrast transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={SITE_CONFIG.links.upwork.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-strong bg-bg-card px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>Hire Me on Upwork</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <Link
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center px-2.5 py-2 text-sm font-medium text-text-secondary underline decoration-border-strong underline-offset-4 transition-colors hover:text-text-primary hover:decoration-accent"
                >
                  Discuss a project
                </Link>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
                <div className="flex items-center gap-5">
                  <a
                    href={SITE_CONFIG.links.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sumit Kumar on GitHub"
                    className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={SITE_CONFIG.links.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sumit Kumar on LinkedIn"
                    className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
                <p className="font-mono text-[11px] text-text-muted">
                  C# · .NET · ASP.NET Core · Angular · SQL Server
                </p>
              </div>
            </HeroEntrance>
          </div>

          <div className="lg:col-span-5">
            <HeroEntrance delay={0.1}>
              <EngineeringSculpture3D />
            </HeroEntrance>
          </div>
        </div>
      </div>
    </section>
  );
}
