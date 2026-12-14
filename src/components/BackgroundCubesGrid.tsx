"use client";

import { useEffect, useRef } from "react";

/**
 * Optimized interactive 3D isometric cubes grid background.
 * - Pre-renders the resting grid to an offscreen canvas on resize.
 * - Only runs requestAnimationFrame while cubes are actively lifting/settling.
 * - Only redraws cubes inside the pointer radius and pauses when off-screen.
 */
export function BackgroundCubesGrid({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d");
    if (!offCtx) return;

    const pointer = { x: -9999, y: -9999, active: false };
    let isVisible = true;

    type Cube = {
      cx: number;
      cy: number;
      lift: number;
      alpha: number;
    };

    let cubes: Cube[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const rx = 44;
    const ry = 24;
    const depth = 26;
    const radius = 165;
    const radiusSq = radius * radius;

    const drawCube = (
      targetCtx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      lift: number,
      edgeAlpha: number,
    ) => {
      const yTop = cy - lift;
      const t = lift > 0 ? Math.min(1, lift / 16) : 0;

      targetCtx.globalAlpha = edgeAlpha;

      // Top face
      targetCtx.beginPath();
      targetCtx.moveTo(cx, yTop - ry);
      targetCtx.lineTo(cx + rx, yTop);
      targetCtx.lineTo(cx, yTop + ry);
      targetCtx.lineTo(cx - rx, yTop);
      targetCtx.closePath();

      if (t > 0) {
        const rT = (250 + (240 - 250) * t) | 0;
        const gT = (248 + (231 - 248) * t) | 0;
        const bT = (245 + (215 - 245) * t) | 0;
        targetCtx.fillStyle = `rgb(${rT},${gT},${bT})`;
      } else {
        targetCtx.fillStyle = "#faf8f5";
      }
      targetCtx.fill();
      targetCtx.strokeStyle =
        t > 0
          ? `rgba(202,169,166,${(0.28 + t * 0.45).toFixed(2)})`
          : "rgba(190,166,147,0.22)";
      targetCtx.lineWidth = 0.85;
      targetCtx.stroke();

      const sideH = depth + lift * 0.6;

      // Left face (warm blush/taupe)
      targetCtx.beginPath();
      targetCtx.moveTo(cx - rx, yTop);
      targetCtx.lineTo(cx, yTop + ry);
      targetCtx.lineTo(cx, yTop + ry + sideH);
      targetCtx.lineTo(cx - rx, yTop + sideH);
      targetCtx.closePath();
      targetCtx.fillStyle =
        t > 0
          ? `rgba(202,169,166,${(0.2 + t * 0.36).toFixed(2)})`
          : "rgba(190,166,147,0.16)";
      targetCtx.fill();
      targetCtx.strokeStyle = "rgba(190,166,147,0.22)";
      targetCtx.stroke();

      // Right face (bright sage)
      targetCtx.beginPath();
      targetCtx.moveTo(cx + rx, yTop);
      targetCtx.lineTo(cx, yTop + ry);
      targetCtx.lineTo(cx, yTop + ry + sideH);
      targetCtx.lineTo(cx + rx, yTop + sideH);
      targetCtx.closePath();
      targetCtx.fillStyle =
        t > 0.25
          ? `rgba(200,211,194,${(0.28 + t * 0.42).toFixed(2)})`
          : "rgba(200,211,194,0.22)";
      targetCtx.fill();
      targetCtx.strokeStyle = "rgba(190,166,147,0.22)";
      targetCtx.stroke();
    };

    const drawStaticBase = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(offscreen, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const buildGrid = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;

      const pixelW = Math.max(1, Math.floor(width * dpr));
      const pixelH = Math.max(1, Math.floor(height * dpr));
      canvas.width = pixelW;
      canvas.height = pixelH;
      offscreen.width = pixelW;
      offscreen.height = pixelH;

      offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      offCtx.clearRect(0, 0, width, height);

      const next: Cube[] = [];
      const cols = Math.ceil(width / (rx * 2)) + 2;
      const rows = Math.ceil(height / ry) + 3;

      for (let row = -1; row < rows; row++) {
        const offsetX = row % 2 === 0 ? 0 : rx;
        for (let col = -1; col < cols; col++) {
          const cx = col * rx * 2 + offsetX;
          const cy = row * ry;
          const dxEdge = Math.min(cx, width - cx) / Math.max(1, width * 0.2);
          const dyEdge = Math.min(cy, height - cy) / Math.max(1, height * 0.22);
          const alpha = Math.max(0, Math.min(1, Math.min(dxEdge, dyEdge)));
          if (alpha <= 0.02) continue;

          next.push({ cx, cy, lift: 0, alpha });
          drawCube(offCtx, cx, cy, 0, alpha);
        }
      }

      offCtx.globalAlpha = 1;
      cubes = next;
      drawStaticBase();
    };

    const renderFrame = () => {
      rafId = 0;
      if (!isVisible) return;

      drawStaticBase();

      let needsMore = false;
      for (let i = 0; i < cubes.length; i++) {
        const cube = cubes[i];
        let target = 0;

        if (!reduceMotion && pointer.active) {
          const dx = cube.cx - pointer.x;
          const dy = cube.cy - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            const norm = 1 - dist / radius;
            target = norm * norm * 16;
          }
        }

        const diff = target - cube.lift;
        if (Math.abs(diff) > 0.05) {
          cube.lift += diff * 0.22;
          needsMore = true;
        } else {
          cube.lift = target;
        }

        if (cube.lift > 0.05) {
          drawCube(ctx, cube.cx, cube.cy, cube.lift, cube.alpha);
        }
      }

      ctx.globalAlpha = 1;

      if (!reduceMotion && needsMore) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (!rafId && !reduceMotion && isVisible) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible || reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= -60 && x <= rect.width + 60 && y >= -60 && y <= rect.height + 60) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
        startLoop();
      } else if (pointer.active) {
        pointer.active = false;
        startLoop();
      }
    };

    const onPointerLeave = () => {
      if (pointer.active) {
        pointer.active = false;
        startLoop();
      }
    };

    buildGrid();

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (!isVisible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 },
    );

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
    });

    if (canvas.parentElement) {
      visibilityObserver.observe(canvas.parentElement);
      resizeObserver.observe(canvas.parentElement);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
