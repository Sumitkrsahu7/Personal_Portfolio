"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function AboutSection({
  hasPortrait = false,
}: {
  hasPortrait?: boolean;
}) {
  const [portraitAvailable, setPortraitAvailable] = useState(hasPortrait);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border-subtle bg-bg-secondary/50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Velanture &amp; Lead Engineer
              </p>
              <h2
                id="about-heading"
                className="mt-2.5 text-3xl font-bold tracking-tight text-text-primary sm:text-5xl"
              >
                Two Clear{" "}
                <span className="font-serif font-normal italic text-accent-warm">
                  Identities
                </span>
              </h2>

              {/* Dedicated Portrait Slot (graceful fallback until real photo is added) */}
              <div className="mt-6 flex items-center gap-4 border border-border-subtle bg-bg-card p-3.5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-border-strong bg-bg-secondary">
                  {portraitAvailable ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src="/images/sumit-kumar-portrait.jpeg"
                      alt="Sumit Kumar — Software Engineer & Velanture Lead"
                      onError={() => setPortraitAvailable(false)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-bg-primary">
                      <span className="font-mono text-base font-bold tracking-widest text-accent">
                        SK
                      </span>
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    Sumit Kumar
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-text-muted">
                    Lead Engineer · Velanture
                  </p>
                  <p className="mt-1 text-xs text-text-secondary">
                    Software Engineer at Cognizant (separate from studio work)
                  </p>
                </div>
              </div>

              <blockquote className="mt-6 border-l-2 border-accent pl-4 font-serif text-xl italic leading-snug text-text-primary sm:text-2xl">
                &ldquo;From ideas to dependable digital experiences—built around
                your requirements, not a rigid template.&rdquo;
              </blockquote>
            </Reveal>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-text-secondary sm:text-base lg:col-span-7 lg:pt-8">
            <Reveal delay={0.04}>
              <p>
                <strong className="font-semibold text-text-primary">
                  Velanture
                </strong>{" "}
                is an independent, customer-focused digital development studio
                operated collaboratively by{" "}
                <strong className="font-semibold text-text-primary">
                  Sumit Kumar
                </strong>{" "}
                and colleagues. We design and build websites, full-stack
                applications, APIs, and software solutions—using your preferred
                technology stack or recommending the best fit for your goals.
              </p>
            </Reveal>

            <Reveal delay={0.07}>
              <p>
                Separately from Velanture, Sumit Kumar works full-time as a{" "}
                <strong className="font-semibold text-text-primary">
                  Software Engineer at Cognizant
                </strong>
                , having previously completed a .NET Full-Stack Development
                internship there after graduating with a B.Tech in Computer
                Science and Engineering from Dr. M.G.R. Educational and Research
                Institute, Chennai (May 2025).
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <p>
                Client projects delivered through Velanture remain strictly
                independent from Cognizant employment, bringing structured
                engineering discipline and direct, transparent collaboration to
                every freelance engagement.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
