"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  type KeyboardEvent,
  type PointerEvent,
  type WheelEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export interface AlbumRailItem {
  id: string;
  code: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  context: string;
  position?: string;
  accentColor: string;
}

interface AlbumRailProps {
  items: readonly AlbumRailItem[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  onInspectPlate: (item: AlbumRailItem, index: number) => void;
  ariaLabel?: string;
}

function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

/**
 * Interactive layered gallery rail with crisp visible plates, automatic
 * self-advancing transitions, pointer dragging, and a synchronized ruler scrubber.
 */
export function AlbumRail({
  items,
  activeIndex,
  onIndexChange,
  onInspectPlate,
  ariaLabel = "Interactive gallery rail",
}: AlbumRailProps) {
  const prefersReducedMotion = useReducedMotion();
  const [virtualIndex, setVirtualIndex] = useState(activeIndex);
  const [prevActiveProp, setPrevActiveProp] = useState(activeIndex);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [stepPx, setStepPx] = useState(228);

  const stageRef = useRef<HTMLDivElement>(null);
  const wheelCooldownRef = useRef(0);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    didDrag: boolean;
  }>({ active: false, startX: 0, didDrag: false });

  const total = items.length;
  const normalizedActive = wrapIndex(virtualIndex, total);
  const activeItem = items[normalizedActive] ?? items[0];

  // Keep spacing responsive so all flanking plates stay crisp and visible inside the viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateStep = () => {
      const width = el.clientWidth;
      if (width < 520) {
        setStepPx(88);
      } else if (width < 880) {
        setStepPx(152);
      } else {
        setStepPx(228);
      }
    };

    updateStep();
    const observer = new ResizeObserver(updateStep);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Sync external index jumps (e.g., clicking a contact sheet card below)
  if (activeIndex !== prevActiveProp && total > 0) {
    setPrevActiveProp(activeIndex);
    const currentWrapped = wrapIndex(virtualIndex, total);
    if (activeIndex !== currentWrapped) {
      let delta = activeIndex - currentWrapped;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      setDirection(delta >= 0 ? 1 : -1);
      setVirtualIndex(virtualIndex + delta);
    }
  }

  const stepBy = useCallback(
    (delta: number) => {
      if (total <= 1 || delta === 0) return;
      const nextVirtual = virtualIndex + delta;
      const nextWrapped = wrapIndex(nextVirtual, total);
      setDirection(delta > 0 ? 1 : -1);
      setVirtualIndex(nextVirtual);
      setPrevActiveProp(nextWrapped);
      onIndexChange(nextWrapped);
    },
    [onIndexChange, total, virtualIndex]
  );

  // Automatic self-advancing swap timer (pauses gracefully on hover or when paused)
  useEffect(() => {
    if (!isAutoPlaying || isHovered || prefersReducedMotion || total <= 1) {
      return;
    }

    const timerId = window.setInterval(() => {
      stepBy(1);
    }, 3500);

    return () => window.clearInterval(timerId);
  }, [isAutoPlaying, isHovered, prefersReducedMotion, stepBy, total]);

  const goToShortest = useCallback(
    (targetIdx: number) => {
      if (total <= 1) return;
      const currentWrapped = wrapIndex(virtualIndex, total);
      let delta = wrapIndex(targetIdx, total) - currentWrapped;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      if (delta === 0) return;
      stepBy(delta);
    },
    [stepBy, total, virtualIndex]
  );

  // Rail stage pointer drag to swipe plates horizontally
  const handleStagePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    dragStateRef.current = {
      active: true,
      startX: event.clientX,
      didDrag: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleStagePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    const deltaFromStart = event.clientX - drag.startX;
    if (Math.abs(deltaFromStart) > 8) {
      drag.didDrag = true;
    }

    const stepThreshold = Math.max(48, stepPx * 0.36);
    if (deltaFromStart <= -stepThreshold) {
      stepBy(1);
      drag.startX = event.clientX;
    } else if (deltaFromStart >= stepThreshold) {
      stepBy(-1);
      drag.startX = event.clientX;
    }
  };

  const handleStagePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  // Horizontal trackpad wheel steps smoothly without hijacking vertical scroll
  const handleStageWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    if (Math.abs(event.deltaX) < 18) return;

    const now = Date.now();
    if (now - wheelCooldownRef.current < 260) return;
    wheelCooldownRef.current = now;

    stepBy(event.deltaX > 0 ? 1 : -1);
  };

  // Keyboard support on the rail stage
  const handleStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepBy(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === " ") {
      event.preventDefault();
      setIsAutoPlaying((prev) => !prev);
    } else if (event.key === "Enter" && activeItem) {
      event.preventDefault();
      onInspectPlate(activeItem, normalizedActive);
    }
  };

  if (!activeItem) return null;

  const visibleSlots = total >= 5 ? [-2, -1, 0, 1, 2] : total >= 3 ? [-1, 0, 1] : [0];

  return (
    <div
      ref={stageRef}
      role="region"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleStageKeyDown}
      onWheel={handleStageWheel}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative select-none outline-none"
    >
      {/* Status Indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mb-2 flex max-w-md items-center justify-center gap-3 text-[0.62rem] uppercase tracking-[0.26em] text-slate"
      >
        <span
          className={`inline-block h-2 w-2 rounded-full transition-colors duration-500 ${
            isAutoPlaying && !isHovered ? "animate-pulse" : ""
          }`}
          style={{ backgroundColor: activeItem.accentColor }}
        />
        <span>
          {isAutoPlaying
            ? isHovered
              ? "Paused on hover · Click center to enlarge"
              : "Auto-swapping · Drag or click any plate"
            : "Paused · Click center to enlarge"}
        </span>
      </div>

      {/* Layered Crisp Photo Rail Viewport (All Plates Clear & Visible) */}
      <div
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        className="relative mx-auto flex h-[320px] w-full max-w-7xl cursor-grab items-center justify-center overflow-x-clip py-4 active:cursor-grabbing sm:h-[380px] md:h-[420px]"
      >
        {visibleSlots.map((slotOffset) => {
          const slotVirtual = virtualIndex + slotOffset;
          const itemIndex = wrapIndex(slotVirtual, total);
          const item = items[itemIndex];
          const isCenter = slotOffset === 0;
          const absOffset = Math.abs(slotOffset);

          const xShift = slotOffset * stepPx * (absOffset === 2 ? 0.92 : 1);
          const scale = isCenter ? 1 : absOffset === 1 ? 0.86 : 0.74;
          const zIndex = isCenter ? 30 : absOffset === 1 ? 20 : 10;

          return (
            <motion.div
              key={slotVirtual}
              initial={false}
              animate={{
                x: xShift,
                scale,
                opacity: 1,
                zIndex,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.01 }
                  : { type: "spring", stiffness: 260, damping: 28, mass: 0.9 }
              }
              className="absolute flex items-center justify-center"
            >
              <button
                type="button"
                onClick={() => {
                  if (dragStateRef.current.didDrag) {
                    dragStateRef.current.didDrag = false;
                    return;
                  }
                  if (isCenter) {
                    onInspectPlate(item, itemIndex);
                  } else {
                    goToShortest(itemIndex);
                  }
                }}
                aria-label={
                  isCenter
                    ? `Inspect full photograph for ${item.title}`
                    : `Bring ${item.title} to center`
                }
                className={`group relative block h-[220px] w-[220px] overflow-hidden rounded-2xl border bg-cream text-left transition-all duration-300 sm:h-[280px] sm:w-[280px] md:h-[320px] md:w-[320px] ${
                  isCenter
                    ? "border-charcoal/30 shadow-[0_28px_65px_rgba(38,42,40,0.22)] ring-2 ring-canvas"
                    : "border-taupe/70 shadow-[0_18px_40px_rgba(38,42,40,0.16)] ring-1 ring-canvas/85 hover:border-slate"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  priority
                  draggable={false}
                  sizes="(min-width: 768px) 340px, 260px"
                  style={{ objectPosition: item.position ?? "center center" }}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Subtle Plate Index Pill */}
                <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-full border border-cream/40 bg-charcoal/70 px-2.5 py-1">
                  <span className="text-[0.54rem] uppercase tracking-[0.22em] text-cream">
                    {item.code}
                  </span>
                </div>

                {/* Expand Hint on Center Card */}
                {isCenter ? (
                  <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-cream/45 bg-charcoal/75 px-3 py-1.5 text-[0.58rem] uppercase tracking-[0.2em] text-cream transition-transform duration-300 group-hover:scale-105">
                    Full view ↗
                  </div>
                ) : null}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Synchronized Directional Captions */}
      <div className="mx-auto mt-2 max-w-2xl px-4 text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeItem.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction * 26 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction * -26 }
            }
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-[112px]"
          >
            <p className="text-[0.64rem] uppercase tracking-[0.26em] text-slate">
              {activeItem.code} · {activeItem.categoryLabel}
            </p>
            <h2 className="mt-1.5 font-display text-3xl text-charcoal sm:text-4xl">
              {activeItem.title}{" "}
              <span className="italic text-taupe">— {activeItem.subtitle}</span>
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-charcoal/75">
              {activeItem.context}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Minimalist Floating Controls & Progress Pills */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous gallery plate"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-taupe/70 bg-canvas text-sm text-charcoal transition-colors hover:border-slate hover:bg-cream"
          >
            ←
          </button>

          {/* Animated Slide Progress Pills */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Gallery slides">
            {items.map((item, idx) => {
              const isSelected = idx === normalizedActive;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToShortest(idx)}
                  aria-label={`Jump to ${item.code}: ${item.title}`}
                  aria-current={isSelected ? "true" : undefined}
                  className={`relative h-2 overflow-hidden rounded-full transition-all duration-300 ${
                    isSelected
                      ? "w-10 bg-taupe/35"
                      : "w-2 bg-taupe/50 hover:bg-slate/75"
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      key={`${item.id}-${isAutoPlaying && !isHovered ? "play" : "pause"}`}
                      initial={{ scaleX: 0 }}
                      animate={{
                        scaleX: isAutoPlaying && !isHovered && !prefersReducedMotion ? 1 : 0.45,
                      }}
                      transition={
                        isAutoPlaying && !isHovered && !prefersReducedMotion
                          ? { duration: 3.5, ease: "linear" }
                          : { duration: 0.2 }
                      }
                      style={{ transformOrigin: "left" }}
                      className="absolute inset-0 rounded-full bg-slate"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next gallery plate"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-taupe/70 bg-canvas text-sm text-charcoal transition-colors hover:border-slate hover:bg-cream"
          >
            →
          </button>

          <span className="h-4 w-px bg-taupe/45" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? "Pause automatic swapping" : "Resume automatic swapping"}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-taupe/70 bg-canvas px-3.5 text-[0.62rem] uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-slate hover:bg-cream"
          >
            {isAutoPlaying ? (
              <>
                <span className="inline-block h-2 w-2 rounded-full bg-slate animate-pulse" />
                Pause
              </>
            ) : (
              <>
                <span className="inline-block h-2 w-2 rounded-full bg-taupe" />
                Auto
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onInspectPlate(activeItem, normalizedActive)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-slate px-4 text-[0.62rem] uppercase tracking-[0.2em] text-cream transition-colors hover:bg-charcoal"
          >
            Full view
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </div>
  );
}
