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
    <article className="grid items-center gap-8 border-t border-border-subtle pt-10 lg:grid-cols-12 lg:gap-12">
      {/* 3D Perspective Project Frame */}
      <div
        className={`lg:col-span-7 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
        style={{ perspective: "1200px" }}
      >
        <Link
          href={`/projects/${project.slug}`}
          className={`group block overflow-hidden border border-border-strong bg-bg-card shadow-lg transition-transform duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            prefersReducedMotion
              ? ""
              : isReversed
                ? "lg:rotate-y-[-3deg] lg:hover:rotate-y-0"
                : "lg:rotate-y-[3deg] lg:hover:rotate-y-0"
          }`}
        >
          {/* Minimal Browser Chrome */}
          <div className="flex items-center justify-between border-b border-border-subtle bg-bg-secondary px-3.5 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-border-strong" />
              <span className="h-2 w-2 rounded-full bg-border-strong" />
              <span className="h-2 w-2 rounded-full bg-border-strong" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              {project.slug}.case-study
            </span>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden bg-bg-secondary">
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </div>
        </Link>
      </div>

      {/* Editorial Details */}
      <div
        className={`lg:col-span-5 ${isReversed ? "lg:order-1" : "lg:order-2"}`}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-accent">
            0{index + 1}
          </span>
          <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
            {project.classification} · {project.category}
          </span>
        </div>

        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
          {project.tagline}
        </p>

        <div className="mt-4 border-l-2 border-accent pl-3.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
            Verified Contribution
          </p>
          <p className="mt-1 text-sm leading-relaxed text-text-secondary">
            {project.contribution}
          </p>
        </div>

        <p className="mt-4 font-mono text-xs text-text-muted">
          {project.techStack.join(" · ")}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Inspect Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <span className="font-mono text-[11px] text-text-muted">
            {project.links.liveDemo.url ? "Live Demo Available" : "Architecture & API Breakdown"}
          </span>
        </div>
      </div>
    </article>
  );
}
