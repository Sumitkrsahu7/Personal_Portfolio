import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                id="contact-heading"
                eyebrow="Let's Work Together"
                title="Have a Project in Mind?"
                description="Share your requirements below or connect directly on Upwork. I respond with clear next steps, feasibility feedback, and realistic scope."
              />

              <div className="mt-7 divide-y divide-border-subtle border-y border-border-subtle">
                <a
                  href={SITE_CONFIG.links.upwork.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[56px] items-center justify-between py-3.5 transition-colors hover:text-accent"
                >
                  <div>
                    <p className="text-sm font-semibold text-text-primary">
                      Hire Me on Upwork
                    </p>
                    <p className="text-xs text-text-muted">
                      {SITE_CONFIG.links.upwork.isPlaceholder
                        ? "Configure NEXT_PUBLIC_UPWORK_URL for your live profile"
                        : "Start a protected Upwork contract"}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.links.email.address}`}
                  className="flex min-h-[56px] items-center justify-between py-3.5 transition-colors hover:text-accent"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-text-primary">
                        Direct Email
                      </p>
                      <p className="font-mono text-xs text-text-muted">
                        {SITE_CONFIG.links.email.address}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-text-muted"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="mt-5 flex gap-3">
                <a
                  href={SITE_CONFIG.links.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg border border-border-subtle bg-bg-card px-4 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={SITE_CONFIG.links.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg border border-border-subtle bg-bg-card px-4 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                >
                  <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.06}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
