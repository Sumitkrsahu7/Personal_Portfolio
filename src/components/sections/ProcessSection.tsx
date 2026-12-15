import { PROCESS_STEPS } from "@/data/experience";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-border-subtle bg-bg-secondary/35 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="process-heading"
            eyebrow="Development Process"
            title="Six Stages From Discovery to Delivery"
            description="A transparent workflow so requirements stay aligned, edge cases are caught early, and handoffs are documented."
          />
        </Reveal>

        <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.04}>
              <div className="border-t border-border-strong pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs font-semibold text-accent">
                    {step.number}
                  </span>
                  <span className="font-mono text-[11px] text-text-muted">
                    {step.deliverable}
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-semibold text-text-primary">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
