import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroEntrance } from "@/components/ui/MotionPrimitives";
import { VelantureMonolith3D } from "@/components/ui/VelantureMonolith3D";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border-subtle"
    >
      <div
        aria-hidden="true"
        className="bg-studio-atmosphere pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 pb-8 pt-6 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 lg:py-14">
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <HeroEntrance delay={0}>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                  Velanture
                </span>
                <span className="text-border-strong" aria-hidden="true">
                  /
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
                  Digital Development Studio · Led by Sumit Kumar
                </span>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.03}>
              <h1
                id="hero-heading"
                className="mt-4 tracking-tight text-text-primary sm:mt-5"
              >
                {/* Light Mode Editorial Headline (Velanture Brand Identity) */}
                <span className="block dark:hidden">
                  <span className="block text-[2.2rem] font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                    Building what your
                  </span>
                  <span className="block font-serif text-[2.55rem] font-normal italic leading-[1.04] text-text-primary sm:text-6xl lg:text-[4.25rem]">
                    business needs next<span className="text-accent">.</span>
                  </span>
                </span>

                {/* Dark Mode Headline — Preserved Unchanged */}
                <span className="hidden dark:block">
                  <span className="block text-[2.25rem] font-extrabold leading-[1.02] sm:text-5xl lg:text-[3.75rem]">
                    Your Vision.
                  </span>
                  <span className="block font-serif text-[2.6rem] font-normal italic leading-[1.02] text-accent-warm sm:text-6xl lg:text-[4.5rem]">
                    Our Engineering<span className="text-accent">.</span>
                  </span>
                </span>
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.06}>
              <p className="mt-4 block max-w-lg text-sm leading-relaxed text-text-secondary sm:text-base dark:hidden">
                We design and develop thoughtful digital experiences,
                applications and platforms—choosing the right technology around
                your goals.
              </p>
              <p className="mt-4 hidden max-w-lg text-sm leading-relaxed text-text-secondary sm:text-base dark:block">
                {SITE_CONFIG.subheadline}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.09}>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <MagneticButton className="w-full sm:w-auto">
                  <Link
                    href="#contact"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-contrast transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </MagneticButton>

                <MagneticButton className="w-full sm:w-auto">
                  <Link
                    href="#work"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-bg-card px-6 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
                  >
                    <span className="dark:hidden">Explore Our Work</span>
                    <span className="hidden dark:inline">Selected Work</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </MagneticButton>

                {(SITE_CONFIG.links.upwork.url ||
                  SITE_CONFIG.links.github.url ||
                  SITE_CONFIG.links.linkedin.url) ? (
                  <div className="flex items-center justify-between gap-4 pt-1 sm:justify-start sm:pt-0">
                    {SITE_CONFIG.links.upwork.url ? (
                      <a
                        href={SITE_CONFIG.links.upwork.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1 font-mono text-xs text-text-secondary underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent"
                      >
                        <span>Hire on Upwork</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}

                    <div className="flex items-center gap-2.5">
                      {SITE_CONFIG.links.github.url ? (
                        <a
                          href={SITE_CONFIG.links.github.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-bg-card text-text-muted transition-colors hover:border-border-strong hover:text-text-primary"
                        >
                          <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : null}
                      {SITE_CONFIG.links.linkedin.url ? (
                        <a
                          href={SITE_CONFIG.links.linkedin.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="LinkedIn"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-bg-card text-text-muted transition-colors hover:border-border-strong hover:text-text-primary"
                        >
                          <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>
            </HeroEntrance>
          </div>

          <div className="lg:col-span-6">
            <VelantureMonolith3D />
          </div>
        </div>
      </div>

      {/* Identity Separation & Trust Strip */}
      <div className="border-t border-border-subtle bg-bg-secondary/45">
        <div className="mx-auto grid max-w-7xl 2xl:max-w-[1440px] grid-cols-1 divide-y divide-border-subtle px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-10">
          <div className="py-3 sm:py-3.5 sm:pr-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Freelance Studio
            </p>
            <p className="mt-0.5 text-xs font-semibold text-text-primary sm:text-sm">
              Velanture · Collaborative Dev Team
            </p>
          </div>
          <div className="py-3 sm:px-4 sm:py-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Technology Approach
            </p>
            <p className="mt-0.5 text-xs font-semibold text-text-primary sm:text-sm">
              Client-Preferred or Best-Fit Stack
            </p>
          </div>
          <div className="py-3 sm:py-3.5 sm:pl-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Lead Engineer Profile
            </p>
            <p className="mt-0.5 text-xs font-semibold text-text-primary sm:text-sm">
              Sumit Kumar · Software Engineer at Cognizant
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
