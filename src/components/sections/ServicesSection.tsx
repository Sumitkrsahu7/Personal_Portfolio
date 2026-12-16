"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES, TECH_SELECTION_STEPS } from "@/data/services";
import type { ContactProjectType } from "@/types/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/MotionPrimitives";

function handleSelectService(projectType: ContactProjectType) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("select-service", { detail: projectType })
    );
  }
}

export function ServicesSection() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const activeService =
    SERVICES.find((service) => service.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-border-subtle bg-bg-secondary/50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid gap-5 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Velanture Services
              </p>
              <h2
                id="services-heading"
                className="mt-2.5 text-3xl font-bold tracking-tight text-text-primary sm:text-5xl"
              >
                Digital Solutions Built{" "}
                <span className="font-serif font-normal italic text-accent-warm">
                  Around Your Business
                </span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-text-secondary lg:col-span-5 lg:text-base">
              We build in your preferred programming language and framework—or
              recommend the right stack for your budget, timeline, and growth.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 border-t border-border-subtle pt-6 lg:grid-cols-12 lg:gap-10">
          {/* Mobile-first horizontal/stacked selector */}
          <div
            role="tablist"
            aria-label="Velanture services"
            className="divide-y divide-border-subtle border-b border-border-subtle lg:col-span-6"
          >
            {SERVICES.map((service) => {
              const selected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(service.id)}
                  className={`group flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    selected
                      ? "bg-bg-card text-text-primary shadow-xs"
                      : "text-text-muted hover:bg-bg-card/70 hover:text-text-primary"
                  }`}
                >
                  <div className="flex items-baseline gap-3.5">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        selected ? "text-accent" : "text-text-muted"
                      }`}
                    >
                      {service.number}
                    </span>
                    <span className="text-base font-semibold tracking-tight sm:text-lg">
                      {service.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                      selected
                        ? "bg-accent"
                        : "bg-transparent group-hover:bg-border-strong"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6">
            <div
              role="tabpanel"
              aria-label={activeService.title}
              className="flex h-full flex-col justify-between border border-border-strong bg-bg-card p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3.5">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                    Specification // {activeService.number}
                  </span>
                  <span className="font-mono text-[11px] text-text-muted">
                    {activeService.contactProjectType}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                  {activeService.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                  {activeService.summary}
                </p>

                <div className="mt-5 border-t border-border-subtle pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    Deliverables
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {activeService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-text-secondary"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-border-subtle pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {activeService.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-border-subtle bg-bg-primary px-2.5 py-1 font-mono text-[11px] text-text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5">
                  <MagneticButton className="inline-block w-full sm:w-auto">
                    <Link
                      href={`/?service=${encodeURIComponent(activeService.contactProjectType)}#contact`}
                      onClick={() =>
                        handleSelectService(activeService.contactProjectType)
                      }
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-2.5 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
                    >
                      <span>{activeService.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How Velanture Selects Technologies */}
        <div className="mt-12 border-t border-border-subtle pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Technology-Independent Approach
          </p>
          <h3 className="mt-2 text-xl font-semibold text-text-primary sm:text-2xl">
            How We Choose the Right Stack for Your Project
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TECH_SELECTION_STEPS.map((item) => (
              <div
                key={item.step}
                className="border border-border-subtle bg-bg-card p-4"
              >
                <span className="font-mono text-xs font-semibold text-accent">
                  {item.step}
                </span>
                <p className="mt-2 text-sm font-semibold text-text-primary">
                  {item.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
