"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const isReversed = index % 2 === 1;

  return (
    <article className="relative overflow-hidden border-t border-border-subtle py-12 sm:py-16">
      {/* Oversized editorial watermark index */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-4 select-none font-serif text-[7rem] font-normal italic leading-none text-border-subtle/60 sm:text-[10rem] lg:right-10"
      >
        0{index + 1}
      </span>

      <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Large 3D Perspective Project Canvas */}
        <div
          className={`lg:col-span-7 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
          style={{ perspective: "1400px" }}
        >
          <Link
            href={`/projects/${project.slug}`}
            prefetch={false}
            className={`group relative block overflow-hidden border border-border-strong bg-bg-card shadow-2xl transition-transform duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              prefersReducedMotion
                ? ""
                : isReversed
                  ? "lg:rotate-y-[-4deg] lg:hover:rotate-y-0"
                  : "lg:rotate-y-[4deg] lg:hover:rotate-y-0"
            }`}
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-bg-secondary">
              <Image
                src={project.thumbnail}
                alt={project.thumbnailAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
          </Link>
        </div>

        {/* Editorial Case Study Summary */}
        <div
          className={`lg:col-span-5 ${isReversed ? "lg:order-1" : "lg:order-2"}`}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-accent">
              0{index + 1}
            </span>
            <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
              {project.classification}
            </span>
          </div>

          <h3 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            <Link
              href={`/projects/${project.slug}`}
              prefetch={false}
              className="transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-1 font-serif text-lg italic text-accent-warm">
            {project.category}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
            {project.tagline}
          </p>

          <div className="mt-5 border-l-2 border-accent pl-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Verified Contribution
            </p>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary">
              {project.contribution}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="border border-border-subtle bg-bg-secondary/70 px-2.5 py-1 font-mono text-[11px] text-text-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href={`/projects/${project.slug}`}
              prefetch={false}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Inspect Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <span className="font-mono text-[11px] text-text-muted">
              {project.links.liveDemo.url ? "Live Demo" : "Architecture & API Breakdown"}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
