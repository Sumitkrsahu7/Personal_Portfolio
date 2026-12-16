import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { ProjectCaseStudyGallery } from "@/components/projects/ProjectCaseStudyGallery";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.tagline,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${SITE_CONFIG.name}`,
      description: project.tagline,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <Link
          href="/#work"
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Selected Work</span>
        </Link>

        <header className="mt-6 border-b border-border-subtle pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-accent">
              {project.category}
            </span>
            <span className="text-border-strong" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-xs text-text-muted">
              {project.classification}
            </span>
          </div>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-text-secondary sm:text-lg">
            {project.tagline}
          </p>

          <p className="mt-3 font-mono text-xs text-text-muted">
            Status: {project.status}
          </p>

          <p className="mt-4 font-mono text-xs text-text-primary">
            {project.techStack.join(" · ")}
          </p>
        </header>

        <div className="mt-8">
          <ProjectCaseStudyGallery project={project} />
        </div>

        <div className="mt-10 space-y-10">
          <section className="grid gap-6 border-b border-border-subtle pb-8 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
                01. The Problem
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
                {project.problem}
              </p>
            </div>
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
                02. The Objective
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
                {project.objective}
              </p>
            </div>
          </section>

          <section className="border-b border-border-subtle pb-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              03. Proposed Solution &amp; Contribution
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-text-secondary">
              {project.proposedSolution}
            </p>
            <div className="mt-5 border-l-2 border-accent pl-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                My Role &amp; Contribution
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-text-primary sm:text-base">
                {project.contribution}
              </p>
            </div>
          </section>

          <section className="border-b border-border-subtle pb-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              04. Functionality &amp; Architecture Decisions
            </h2>
            <div className="mt-4 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  Core Capabilities
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.keyFunctionality.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  Implementation Decisions
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.architectureDecisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                        aria-hidden="true"
                      />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="border-b border-border-subtle pb-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              05. Security Considerations
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.securityConsiderations.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                >
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-b border-border-subtle pb-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              06. Technical Challenges &amp; Solutions
            </h2>
            <div className="mt-4 divide-y divide-border-subtle border-y border-border-subtle">
              {project.challengesAndSolutions.map((item) => (
                <div key={item.challenge} className="py-4">
                  <p className="text-sm font-semibold text-text-primary">
                    Challenge: {item.challenge}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    Solution: {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              07. Verified Outcomes &amp; Links
            </h2>
            <ul className="mt-4 space-y-2">
              {project.verifiedOutcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.liveDemo.url ? (
                <a
                  href={project.links.liveDemo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-accent-contrast hover:bg-accent-hover"
                >
                  <span>View Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex min-h-[40px] items-center border border-border-subtle bg-bg-secondary px-3.5 font-mono text-xs text-text-muted">
                  {project.links.liveDemo.label}
                </span>
              )}

              {project.links.repository.url ? (
                <a
                  href={project.links.repository.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-border-strong bg-bg-primary px-4 text-sm font-medium text-text-primary hover:border-accent"
                >
                  <span>View Source Repository</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex min-h-[40px] items-center border border-border-subtle bg-bg-secondary px-3.5 font-mono text-xs text-text-muted">
                  {project.links.repository.label}
                </span>
              )}
            </div>
          </section>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-border-strong bg-bg-secondary/50 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-semibold text-text-primary">
              Need a similar .NET or full-stack solution?
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Share your requirements and I will respond with clear technical
              next steps.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/?service=${encodeURIComponent(project.contactProjectType)}#contact`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-accent-contrast hover:bg-accent-hover"
            >
              <span>Discuss a Similar Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {SITE_CONFIG.links.upwork.url ? (
              <a
                href={SITE_CONFIG.links.upwork.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-border-strong bg-bg-card px-5 text-sm font-medium text-text-primary hover:border-accent"
              >
                <span>Hire on Upwork</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
