import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border-subtle bg-bg-secondary/35 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                id="about-heading"
                eyebrow="About Me"
                title="Engineering Clarity Over Unnecessary Complexity"
                description="B.Tech Computer Science graduate (May 2025) and Software Developer specializing in .NET full-stack systems."
              />

              <div className="mt-6 border-l-2 border-accent pl-4">
                <p className="font-serif text-lg italic leading-snug text-text-primary">
                  &ldquo;Start with the data model and API contract, validate edge
                  cases early, and keep UI and server responsibilities cleanly
                  separated.&rdquo;
                </p>
              </div>
            </Reveal>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-text-secondary sm:text-base lg:col-span-7">
            <Reveal delay={0.05}>
              <p>
                I&apos;m{" "}
                <strong className="font-semibold text-text-primary">
                  Sumit Kumar
                </strong>
                , a software developer with a B.Tech in Computer Science and
                Engineering from Dr. M.G.R. Educational and Research Institute,
                Chennai (graduated May 2025). My background pairs formal
                computer science fundamentals with enterprise software delivery
                at Cognizant.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p>
                Having progressed from a .NET Full-Stack Development internship
                to Programmer Analyst Trainee at Cognizant—and now stepping into
                a Software Developer role starting December 2026—I focus on
                building applications that are straightforward to understand,
                test, and extend.
              </p>
            </Reveal>

            <Reveal delay={0.11}>
              <p>
                Whether I&apos;m modeling a normalized SQL Server database with
                Entity Framework Core, structuring ASP.NET Core REST APIs
                verified through Swagger and Postman, or integrating an Angular
                frontend, I prioritize clear communication, realistic scopes,
                and documented handoffs.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
