"use client";

import { useEffect, useRef } from "react";

interface Plate {
  index: number;
  y: number;
  radius: number;
  twist: number;
}

/**
 * Custom 3D Parametric Architectural Spire rendered on HTML5 Canvas.
 * Uses the same 3D spiral monolith composition in both Dark and Light modes,
 * with theme-adapted Midnight Navy / Electric Cobalt / Cool Steel tones in Light Mode.
 */
export function VelantureMonolith3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = container.clientWidth || 340;
    let height = container.clientHeight || 220;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!container || !canvas) return;
      width = container.clientWidth || 340;
      height = container.clientHeight || 220;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const plateCount = 16;
    const plates: Plate[] = Array.from({ length: plateCount }, (_, i) => {
      const t = i / (plateCount - 1);
      return {
        index: i,
        y: (t - 0.5) * 2.15,
        radius: 0.72 + Math.sin(t * Math.PI) * 0.42,
        twist: t * Math.PI * 1.4,
      };
    });

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || e.pointerType !== "mouse") return;
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, {
      passive: true,
    });

    let rafId = 0;
    let idleId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (document.hidden || !isVisible) {
        rafId = 0;
        return;
      }
      drawFrame((now - start) / 1000);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion || document.hidden || !isVisible || rafId !== 0) {
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const drawFrame = (timeSec: number) => {
      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, width, height);

      smoothX += (pointerX - smoothX) * 0.06;
      smoothY += (pointerY - smoothY) * 0.06;

      const scale = Math.min(width, height) * 0.36;
      const cx = width * 0.5;
      const cy = height * 0.52;

      const camPitch = 0.42 + smoothY * 0.22;
      const camYaw = timeSec * 0.32 + smoothX * 0.55;

      const cosP = Math.cos(camPitch);
      const sinP = Math.sin(camPitch);

      const project = (x: number, y: number, z: number) => {
        const y1 = y * cosP - z * sinP;
        const z1 = y * sinP + z * cosP;
        const perspective = 4.2 / (4.2 - z1);
        return {
          x: cx + x * scale * perspective,
          y: cy + y1 * scale * perspective,
          z: z1,
          p: perspective,
        };
      };

      ctx.save();
      ctx.beginPath();
      for (let a = 0; a <= 64; a++) {
        const ang = (a / 64) * Math.PI * 2;
        const pt = project(Math.cos(ang) * 1.45, 1.32, Math.sin(ang) * 1.45);
        if (a === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = isDark
        ? "rgba(59, 130, 246, 0.22)"
        : "rgba(66, 99, 235, 0.24)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      const projectedPlates = plates
        .map((plate) => {
          const angle = camYaw + plate.twist;
          const cosA = Math.cos(angle);
          const sinA = Math.sin(angle);
          const half = plate.radius;
          const thickness = 0.22;

          const corners3d = [
            { x: -half, z: -half * thickness },
            { x: half, z: -half * thickness },
            { x: half, z: half * thickness },
            { x: -half, z: half * thickness },
          ].map((c) => {
            const rx = c.x * cosA - c.z * sinA;
            const rz = c.x * sinA + c.z * cosA;
            const floatY =
              plate.y + Math.sin(timeSec * 1.4 + plate.index * 0.4) * 0.03;
            return project(rx, floatY, rz);
          });

          const avgZ =
            corners3d.reduce((acc, c) => acc + c.z, 0) / corners3d.length;

          return { plate, corners: corners3d, avgZ, angle };
        })
        .sort((a, b) => a.avgZ - b.avgZ);

      for (const item of projectedPlates) {
        const { corners, plate, angle } = item;
        const t = plate.index / (plateCount - 1);
        const light = 0.5 + 0.5 * Math.cos(angle);

        ctx.beginPath();
        ctx.moveTo(corners[0].x, corners[0].y);
        for (let i = 1; i < corners.length; i++) {
          ctx.lineTo(corners[i].x, corners[i].y);
        }
        ctx.closePath();

        if (isDark) {
          const r = Math.round(18 + t * 28 + light * 18);
          const g = Math.round(28 + t * 48 + light * 32);
          const b = Math.round(54 + t * 95 + light * 60);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.78)`;
          ctx.strokeStyle =
            t > 0.65
              ? `rgba(226, 180, 120, ${0.42 + light * 0.35})`
              : `rgba(96, 165, 250, ${0.35 + light * 0.4})`;
        } else {
          // Midnight Navy -> Electric Cobalt gradient plates on Cloud White
          const r = Math.round(16 + t * 50 + light * 18);
          const g = Math.round(29 + t * 70 + light * 24);
          const b = Math.round(44 + t * 185 + light * 30);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.82)`;
          ctx.strokeStyle =
            t > 0.65
              ? `rgba(16, 29, 44, ${0.45 + light * 0.3})`
              : `rgba(66, 99, 235, ${0.45 + light * 0.35})`;
        }

        ctx.lineWidth = 1.25;
        ctx.fill();
        ctx.stroke();
      }

      for (let n = 0; n < 3; n++) {
        const orbitAng = timeSec * 0.6 + (n * Math.PI * 2) / 3;
        const oy = Math.sin(timeSec + n) * 0.7;
        const node = project(
          Math.cos(orbitAng) * 1.48,
          oy,
          Math.sin(orbitAng) * 1.48
        );
        ctx.beginPath();
        ctx.arc(node.x, node.y, 3 * node.p, 0, Math.PI * 2);
        if (isDark) {
          ctx.fillStyle = n === 0 ? "#E2B478" : "#60A5FA";
        } else {
          ctx.fillStyle = n === 0 ? "#101D2C" : "#4263EB";
        }
        ctx.fill();
      }
    };

    const themeObserver = new MutationObserver(() => {
      drawFrame((performance.now() - start) / 1000);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    drawFrame(0.6);

    if (!prefersReducedMotion) {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(startLoop, { timeout: 300 });
      } else {
        idleId = globalThis.setTimeout(startLoop, 120) as unknown as number;
      }
    }

    return () => {
      cancelAnimationFrame(rafId);
      if ("cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      } else {
        clearTimeout(idleId);
      }
      document.removeEventListener("visibilitychange", onVisibilityChange);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive 3D architectural sculpture representing Velanture engineering"
      className="relative flex h-[220px] w-full items-center justify-center overflow-hidden border border-border-subtle bg-bg-secondary/35 sm:h-[300px] lg:h-[460px]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted"
      >
        VELANTURE · STUDIO
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[10px] uppercase tracking-[0.18em] text-accent"
      >
        STACK-AGNOSTIC
      </span>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
