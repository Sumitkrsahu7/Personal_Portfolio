import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  const { upwork, email, github, linkedin } = SITE_CONFIG.links;
  const hasDirectLinks = Boolean(upwork.url || email.address);
  const hasSocials = Boolean(github.url || linkedin.url);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-bg-secondary/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Start a Conversation
              </p>
              <h2
                id="contact-heading"
                className="mt-3 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl"
              >
                Let&apos;s Build{" "}
                <span className="font-serif font-normal italic text-accent-warm">
                  Reliable
                </span>{" "}
                Software.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                Share your requirements, preferred stack, or project goals. We
                respond with clear technical next steps and realistic scope.
              </p>

              {hasDirectLinks ? (
                <div className="mt-8 divide-y divide-border-subtle border-y border-border-subtle">
                  {upwork.url ? (
                    <a
                      href={upwork.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[58px] items-center justify-between py-4 transition-colors hover:text-accent"
                    >
                      <div>
                        <p className="text-sm font-semibold text-text-primary">
                          Hire via Upwork
                        </p>
                        <p className="text-xs text-text-muted">
                          Start a protected freelance contract
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}

                  {email.address ? (
                    <a
                      href={`mailto:${email.address}`}
                      className="flex min-h-[58px] items-center justify-between py-4 transition-colors hover:text-accent"
                    >
                      <div className="flex items-center gap-3">
                        <Mail
                          className="h-4 w-4 text-accent"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-medium text-text-primary">
                            Direct Email
                          </p>
                          <p className="font-mono text-xs text-text-muted">
                            {email.address}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-text-muted"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}
                </div>
              ) : (
                <div className="mt-8 border-t border-border-subtle pt-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Project Inquiry
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    No technical jargon required—describe what you are building,
                    your timeline, and whether you have a preferred stack.
                  </p>
                </div>
              )}

              {hasSocials ? (
                <div className="mt-6 flex gap-3">
                  {github.url ? (
                    <a
                      href={github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-border-strong bg-bg-card px-4 text-xs font-medium text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
                    >
                      <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                  {linkedin.url ? (
                    <a
                      href={linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-border-strong bg-bg-card px-4 text-xs font-medium text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
                    >
                      <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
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
