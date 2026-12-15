import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProjectsSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-border-subtle py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="work-heading"
            eyebrow="Selected Work"
            title="Full-Stack Projects Built for Structure & Clarity"
            description="Personal engineering projects demonstrating .NET backend architecture, SQL Server modeling, and Angular/MVC integration—kept clearly distinct from employer work."
          />
        </Reveal>

        <div className="mt-10 space-y-12">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
