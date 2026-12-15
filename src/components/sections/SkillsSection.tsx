import { SKILL_CATEGORIES } from "@/data/skills";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-border-subtle py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="skills-heading"
            eyebrow="Technical Expertise"
            title="Core Engineering Stack"
            description="Technologies used daily to design, build, test, and maintain full-stack applications—prioritizing depth over buzzwords."
          />
        </Reveal>

        <div className="mt-10 divide-y divide-border-subtle border-y border-border-subtle">
          {SKILL_CATEGORIES.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.03}>
              <div className="grid gap-4 py-5 md:grid-cols-12 md:items-center">
                <div className="md:col-span-4">
                  <h3 className="text-base font-semibold text-text-primary">
                    {group.category}
                  </h3>
                  <p className="mt-0.5 text-xs text-text-muted">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 md:col-span-8 md:justify-end">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-border-subtle bg-bg-card px-3 py-1 font-mono text-xs text-text-primary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
