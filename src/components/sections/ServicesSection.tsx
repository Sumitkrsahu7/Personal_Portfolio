"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import type { ContactProjectType } from "@/types/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

function handleSelectService(projectType: ContactProjectType) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("select-service", { detail: projectType })
    );
  }
}

export function ServicesSection() {
  const featured = SERVICES.find((s) => s.featured) ?? SERVICES[0];
  const supporting = SERVICES.filter((s) => s.id !== featured.id);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-border-subtle bg-bg-secondary/35 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="services-heading"
            eyebrow="Services"
            title="Engineering Services Built Around Client Outcomes"
            description="Focused execution on .NET, Angular, and SQL Server—built to solve real workflow bottlenecks without unnecessary complexity."
          />
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Featured Flagship Service */}
          <Reveal className="lg:col-span-5">
            <article className="flex h-full flex-col justify-between border border-border-strong bg-bg-card p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                    Featured Service
                  </span>
                  <span className="font-mono text-2xl font-semibold text-text-muted">
                    {featured.number}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-text-primary">
                  {featured.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                  {featured.summary}
                </p>

                <div className="mt-5 border-t border-border-subtle pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    Typical Deliverables
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {featured.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary"
                      >
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 bg-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-border-subtle pt-5">
                <p className="font-mono text-[11px] text-text-muted">
                  {featured.technologies.join(" · ")}
                </p>
                <Link
                  href={`/?service=${encodeURIComponent(featured.contactProjectType)}#contact`}
                  onClick={() =>
                    handleSelectService(featured.contactProjectType)
                  }
                  className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>{featured.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>

          {/* Supporting Editorial Service Index */}
          <div className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-7">
            {supporting.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <article className="group py-5 first:pt-4 last:pb-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 font-mono text-sm font-semibold text-accent">
                        {service.number}
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-text-primary">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-text-secondary">
                          {service.summary}
                        </p>
                        <p className="mt-2 font-mono text-[11px] text-text-muted">
                          {service.technologies.join(" · ")}
                        </p>
                      </div>
                    </div>

                    <Link
                      href={`/?service=${encodeURIComponent(service.contactProjectType)}#contact`}
                      onClick={() =>
                        handleSelectService(service.contactProjectType)
                      }
                      className="inline-flex min-h-[38px] shrink-0 items-center gap-1 self-start font-mono text-xs font-medium text-accent transition-colors hover:text-accent-hover sm:mt-0.5"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
