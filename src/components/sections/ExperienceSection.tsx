import { EXPERIENCE_TIMELINE } from "@/data/experience";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border-subtle py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="experience-heading"
            eyebrow="Experience & Education"
            title="Professional Journey & Academic Foundation"
            description="A verified timeline of employment, internship experience, and engineering education—distinct from personal projects."
          />
        </Reveal>

        <div className="relative mt-10 space-y-8 border-l border-border-strong pl-6 sm:pl-8">
          {EXPERIENCE_TIMELINE.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.04}>
              <article className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 border border-accent bg-bg-primary sm:-left-[37px]"
                />

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {item.type}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-text-primary sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {item.organization} · {item.location}
                    </p>
                  </div>

                  <span className="font-mono text-xs text-text-muted">
                    {item.period}
                  </span>
                </div>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>

                <ul className="mt-3 space-y-1.5">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-text-muted sm:text-sm"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 bg-accent"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
