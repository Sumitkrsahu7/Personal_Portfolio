"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

export function EngineeringSculpture3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(containerRef, { amount: 0.1 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D visualization of full-stack software architecture: Client UI, ASP.NET Core API, and SQL Server"
      role="img"
      className="relative flex h-[280px] w-full items-center justify-center overflow-hidden border border-border-subtle bg-bg-secondary/50 sm:h-[340px] lg:h-[400px]"
      style={{ perspective: "1100px" }}
    >
      {/* Subtle architectural corner markers */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted"
      >
        SYS.ARCH // 3-TIER
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent"
      >
        REST · EF CORE · SQL
      </span>

      {/* Restrained ambient emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-48 w-48 rounded-full bg-accent/15 blur-3xl"
      />

      {/* 3D Isometric Stack */}
      <motion.div
        style={
          prefersReducedMotion
            ? { transform: "rotateX(52deg) rotateZ(-34deg)" }
            : {
                rotateX,
                rotateY,
              }
        }
        className="preserve-3d relative flex items-center justify-center"
      >
        <div
          className="preserve-3d relative h-44 w-44 sm:h-52 sm:w-52"
          style={{ transform: "rotateX(54deg) rotateZ(-36deg)" }}
        >
          {/* Vertical API & Data Interconnect Lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-6 h-px w-24 origin-left bg-accent/50"
            style={{ transform: "rotateY(90deg) translateZ(0px)" }}
          />

          {/* Bottom Layer: Persistence / SQL Server */}
          <motion.div
            animate={
              prefersReducedMotion || !isInView ? undefined : { z: [-48, -44, -48] }
            }
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(-48px)" }}
            className="absolute inset-0 border border-border-strong bg-bg-card/90 p-3.5 shadow-xl backdrop-blur-xs"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                03 · Data
              </span>
              <span className="h-1.5 w-1.5 bg-text-muted" />
            </div>
            <p className="mt-2 font-mono text-xs font-semibold text-text-primary">
              SQL Server
            </p>
            <p className="mt-1 font-mono text-[10px] text-text-muted">
              EF Core · Normalized Schema
            </p>
            <div className="mt-4 grid grid-cols-3 gap-1.5">
              <div className="h-1.5 bg-border-strong" />
              <div className="h-1.5 bg-accent/60" />
              <div className="h-1.5 bg-border-subtle" />
            </div>
          </motion.div>

          {/* Middle Core: ASP.NET Core / C# API */}
          <div
            style={{ transform: "translateZ(0px)" }}
            className="absolute inset-0 border border-accent/60 bg-bg-card/95 p-3.5 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                02 · Domain &amp; API
              </span>
              <span className="h-2 w-2 bg-accent" />
            </div>
            <p className="mt-2 font-mono text-xs font-semibold text-text-primary">
              ASP.NET Core / C#
            </p>
            <p className="mt-1 font-mono text-[10px] text-text-secondary">
              REST Contracts · Validation
            </p>
            <div className="mt-4 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="h-1 w-8 bg-accent" />
                <span className="font-mono text-[9px] text-text-muted">
                  Swagger
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1 w-12 bg-border-strong" />
                <span className="font-mono text-[9px] text-text-muted">
                  Postman
                </span>
              </div>
            </div>
          </div>

          {/* Top Layer: Angular / Modern Frontend */}
          <motion.div
            animate={
              prefersReducedMotion || !isInView ? undefined : { z: [48, 54, 48] }
            }
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(48px)" }}
            className="absolute inset-0 border border-border-strong bg-bg-primary/80 p-3.5 shadow-xl backdrop-blur-sm"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                01 · Client UI
              </span>
              <span className="h-1.5 w-1.5 bg-accent" />
            </div>
            <p className="mt-2 font-mono text-xs font-semibold text-text-primary">
              Angular · TypeScript
            </p>
            <p className="mt-1 font-mono text-[10px] text-text-muted">
              Responsive · Typed State
            </p>
            <div className="mt-4 flex gap-1.5">
              <div className="h-5 flex-1 border border-border-subtle bg-bg-secondary/80" />
              <div className="h-5 w-8 border border-accent/40 bg-accent-soft" />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
