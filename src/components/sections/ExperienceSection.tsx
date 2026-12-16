import { EXPERIENCE_TIMELINE } from "@/data/experience";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border-subtle bg-bg-primary py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid gap-5 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Personal Profile · Sumit Kumar
              </p>
              <h2
                id="experience-heading"
                className="mt-2.5 text-3xl font-bold tracking-tight text-text-primary sm:text-5xl"
              >
                Career &amp;{" "}
                <span className="font-serif font-normal italic text-accent-warm">
                  Education
                </span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-text-secondary lg:col-span-5 lg:text-base">
              Verified full-time employment at Cognizant, internship history,
              and academic background—kept distinct from Velanture freelance
              work.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {EXPERIENCE_TIMELINE.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.04}>
              <article className="flex h-full flex-col justify-between border border-border-subtle bg-bg-card p-6">
                <div>
                  <div className="flex items-center justify-between border-b border-border-subtle pb-3.5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {item.type}
                    </span>
                    <span className="font-mono text-[11px] text-text-muted">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-text-primary sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-serif text-base italic text-accent-warm">
                    {item.organization} · {item.location}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-border-subtle pt-4">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs leading-relaxed text-text-muted"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 bg-accent"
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
