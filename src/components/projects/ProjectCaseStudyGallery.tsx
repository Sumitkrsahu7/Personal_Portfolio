"use client";

import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/types/portfolio";

interface ProjectCaseStudyGalleryProps {
  project: Project;
}

type GalleryTab = "preview" | "architecture" | "security";

export function ProjectCaseStudyGallery({
  project,
}: ProjectCaseStudyGalleryProps) {
  const [activeTab, setActiveTab] = useState<GalleryTab>("preview");

  const tabs: { id: GalleryTab; label: string }[] = [
    { id: "preview", label: "Visual Preview" },
    { id: "architecture", label: "System Architecture" },
    { id: "security", label: "Security & Validation" },
  ];

  return (
    <div className="border border-border-strong bg-bg-card">
      <div
        role="tablist"
        aria-label={`${project.title} technical views`}
        className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-bg-secondary/60 px-4 py-2.5"
      >
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  selected
                    ? "bg-accent text-accent-contrast font-medium"
                    : "text-text-secondary hover:bg-bg-card hover:text-text-primary"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[11px] text-text-muted">
          {`${project.slug.toUpperCase()} · TECHNICAL VIEW`}
        </span>
      </div>

      {activeTab === "preview" ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-bg-secondary">
          <Image
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      ) : null}

      {activeTab === "architecture" ? (
        <div className="p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            3-Tier Engineering Architecture
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {project.architectureLayers.map((layer, idx) => (
              <div
                key={layer.layer}
                className="relative border border-border-subtle bg-bg-primary p-4"
              >
                <span className="font-mono text-[11px] text-accent">
                  0{idx + 1} · {layer.layer}
                </span>
                <p className="mt-2 text-sm font-semibold text-text-primary">
                  {layer.tech}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {activeTab === "security" ? (
        <div className="p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Security &amp; Data Integrity Controls
          </p>
          <ul className="mt-4 space-y-3">
            {project.securityConsiderations.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-l-2 border-accent pl-3.5 text-sm leading-relaxed text-text-secondary"
              >
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
