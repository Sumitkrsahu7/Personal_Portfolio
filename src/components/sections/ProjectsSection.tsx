import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ProjectsSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-border-subtle bg-bg-primary py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid gap-6 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Selected Work
              </p>
              <h2
                id="work-heading"
                className="mt-3 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl"
              >
                Built for{" "}
                <span className="font-serif font-normal italic text-accent-warm">
                  Structure
                </span>{" "}
                &amp; Scale
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-text-secondary lg:col-span-5 lg:text-base">
              Personal full-stack builds demonstrating .NET backend
              architecture, SQL Server modeling, and Angular/MVC integration—kept
              clearly distinct from employer engagements.
            </p>
          </div>
        </Reveal>

        <div>
          {PROJECTS.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.05}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
