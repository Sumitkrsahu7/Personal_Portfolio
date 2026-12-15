import { CREDIBILITY_SIGNALS } from "@/data/experience";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function CredibilitySection() {
  return (
    <section
      id="standards"
      aria-labelledby="standards-heading"
      className="border-b border-border-subtle py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="standards-heading"
            eyebrow="Engineering Standards"
            title="What Clients Can Expect"
            description="No fabricated testimonials or inflated metrics—just disciplined engineering habits and documented delivery."
          />
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {CREDIBILITY_SIGNALS.map((signal, index) => (
            <Reveal key={signal.title} delay={index * 0.04}>
              <div className="border-t-2 border-accent/60 pt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  {signal.category}
                </p>
                <h3 className="mt-2 text-base font-semibold text-text-primary">
                  {signal.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {signal.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
