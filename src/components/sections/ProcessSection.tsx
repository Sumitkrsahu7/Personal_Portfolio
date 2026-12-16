"use client";

import { useState } from "react";
import { PROCESS_STEPS } from "@/data/experience";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-border-subtle bg-bg-secondary/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid gap-6 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Delivery Pipeline
              </p>
              <h2
                id="process-heading"
                className="mt-3 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl"
              >
                From{" "}
                <span className="font-serif font-normal italic text-accent-warm">
                  Discovery
                </span>{" "}
                to Handoff
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-text-secondary lg:col-span-5 lg:text-base">
              Six structured stages so requirements stay aligned, edge cases are
              caught early, and code ships with documentation.
            </p>
          </div>
        </Reveal>

        {/* Interactive Pipeline Stepper */}
        <div
          role="tablist"
          aria-label="Development process stages"
          className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
        >
          {PROCESS_STEPS.map((step, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={`flex cursor-pointer flex-col items-start border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  selected
                    ? "border-accent bg-bg-card"
                    : "border-border-subtle bg-bg-primary/60 hover:border-border-strong hover:bg-bg-card/70"
                }`}
              >
                <span
                  className={`font-mono text-xs font-semibold ${
                    selected ? "text-accent" : "text-text-muted"
                  }`}
                >
                  {step.number}
                </span>
                <span className="mt-2 text-sm font-semibold text-text-primary">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          aria-label={current.title}
          className="mt-6 grid gap-6 border border-border-strong bg-bg-card p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              {`Stage ${current.number} · ${current.title}`}
            </p>
            <p className="mt-3 text-base leading-relaxed text-text-primary sm:text-lg">
              {current.description}
            </p>
          </div>
          <div className="border-t border-border-subtle pt-4 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
              Stage Deliverable
            </p>
            <p className="mt-1.5 font-serif text-2xl italic text-accent-warm">
              {current.deliverable}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
