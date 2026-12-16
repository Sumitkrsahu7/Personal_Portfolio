import { CREDIBILITY_SIGNALS } from "@/data/experience";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function CredibilitySection() {
  return (
    <section
      id="standards"
      aria-labelledby="standards-heading"
      className="border-b border-border-subtle bg-bg-primary py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Engineering Standards
          </p>
          <h2
            id="standards-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl"
          >
            Built on{" "}
            <span className="font-serif font-normal italic text-accent-warm">
              Verifiable
            </span>{" "}
            Practices
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {CREDIBILITY_SIGNALS.map((signal, index) => (
            <Reveal key={signal.title} delay={index * 0.04}>
              <div className="border-t-2 border-accent pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    {signal.category}
                  </span>
                  <span className="font-serif text-2xl italic text-text-muted">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-text-primary">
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
