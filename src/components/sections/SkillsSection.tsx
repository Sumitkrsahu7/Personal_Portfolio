"use client";

import { useState } from "react";
import { Database, Layers, Server } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  icon: "client" | "api" | "data";
  categories: string[];
  flowNote: string;
}

const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: "client",
    label: "01 · Frontend & UI",
    role: "Responsive interfaces in your preferred framework",
    icon: "client",
    categories: ["Frontend Development"],
    flowNote:
      "Verified core in Angular, TypeScript, HTML5, CSS3—plus adaptability to React/Next.js or client-preferred UI stacks.",
  },
  {
    id: "api",
    label: "02 · Backend & APIs",
    role: "Structured business logic & REST integrations",
    icon: "api",
    categories: [
      "Programming Languages",
      "Backend & Frameworks",
      "API Development & Testing",
    ],
    flowNote:
      "Deep verified proficiency in C#, .NET, ASP.NET Core/MVC, Swagger, and Postman—with flexibility for client-preferred runtimes.",
  },
  {
    id: "data",
    label: "03 · Data & Delivery",
    role: "Schema integrity, version control & cloud launch",
    icon: "data",
    categories: ["Databases", "Development Tools & Workflow"],
    flowNote:
      "Normalized SQL Server & EF Core persistence, Git workflows, and reliable production deployments.",
  },
];

export function SkillsSection() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("api");
  const activeNode =
    ARCHITECTURE_NODES.find((n) => n.id === selectedNodeId) ??
    ARCHITECTURE_NODES[1];

  const matchingGroups = SKILL_CATEGORIES.filter((group) =>
    activeNode.categories.includes(group.category)
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-border-subtle bg-bg-primary py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid gap-5 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Capabilities &amp; Core Stack
              </p>
              <h2
                id="skills-heading"
                className="mt-2.5 text-3xl font-bold tracking-tight text-text-primary sm:text-5xl"
              >
                Stack-Flexible{" "}
                <span className="font-serif font-normal italic text-accent-warm">
                  Engineering
                </span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-text-secondary lg:col-span-5 lg:text-base dark:hidden">
              We don&apos;t force a technology stack onto your idea. We find the
              right tools for the problem—balancing budget, complexity,
              scalability, and long-term ownership.
            </p>
            <p className="hidden text-sm leading-relaxed text-text-secondary lg:col-span-5 lg:text-base dark:block">
              We adapt to your preferred stack while bringing deep verified
              experience across frontend, backend APIs, and relational data.
            </p>
          </div>
        </Reveal>

        <div
          role="tablist"
          aria-label="Architecture layers"
          className="grid gap-3 md:grid-cols-3"
        >
          {ARCHITECTURE_NODES.map((node) => {
            const selected = node.id === activeNode.id;
            const Icon =
              node.icon === "client"
                ? Layers
                : node.icon === "api"
                  ? Server
                  : Database;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedNodeId(node.id)}
                className={`flex cursor-pointer flex-col items-start border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  selected
                    ? "border-accent bg-bg-card"
                    : "border-border-subtle bg-bg-secondary/40 hover:border-border-strong hover:bg-bg-card/60"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-mono text-xs text-accent">
                    {node.label}
                  </span>
                  <Icon
                    className={`h-4 w-4 ${selected ? "text-accent" : "text-text-muted"}`}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 text-base font-semibold text-text-primary">
                  {node.role}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                  {node.flowNote}
                </p>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          aria-label={activeNode.label}
          className="mt-5 border border-border-strong bg-bg-card p-5 sm:p-8"
        >
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {matchingGroups.map((group) => (
              <div key={group.category}>
                <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs text-text-muted">
                  {group.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-border-subtle bg-bg-primary px-3 py-1 font-mono text-xs text-text-primary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
