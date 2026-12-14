"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const FALLBACK_FRAME_WIDTH = 800;
const FALLBACK_FRAME_HEIGHT = 450;
const HERO_BG = "#072718";

interface StoryStage {
  id: string;
  label?: string;
  ghostWord: string;
  headingLead: string;
  headingAccent: string;
  description: string;
}

const STORY_STAGES: readonly StoryStage[] = [
  {
    id: "opening",
    label: "GET TO KNOW ME",
    ghostWord: "HEY,",
    headingLead: "I’m",
    headingAccent: "Seraphia.",
    description:
      "A little glimpse into my world, my journey, and the things that inspire me.",
  },
  {
    id: "journey",
    ghostWord: "EVERY",
    headingLead: "journey",
    headingAccent: "has a story.",
    description:
      "Mine is shaped by creativity, curiosity, and meaningful experiences.",
  },
  {
    id: "intention",
    ghostWord: "CREATING",
    headingLead: "with",
    headingAccent: "intention.",
    description:
      "Finding beauty in ideas, connections, and everything I bring to life.",
  },
  {
    id: "beginning",
    ghostWord: "THIS IS JUST",
    headingLead: "the",
    headingAccent: "beginning.",
    description: "There's so much more to discover.",
  },
];

function buildStridedLoadOrder(total: number): number[] {
  const order: number[] = [];
  const seen = new Set<number>([0]);
  const strides = [8, 4, 2, 1];

  for (const stride of strides) {
    for (let i = 0; i < total; i += stride) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  }
  return order;
}

function getStageForProgress(progress: number): number {
  if (progress < 0.25) return 0;
  if (progress < 0.5) return 1;
  if (progress < 0.75) return 2;
  return 3;
}

function isImageReady(img: HTMLImageElement | undefined): img is HTMLImageElement {
  return Boolean(img && img.complete && img.naturalWidth > 0);
}

interface OffscreenCanvasPair {
  sample: HTMLCanvasElement;
  feather: HTMLCanvasElement;
}

function drawCoverFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  vw: number,
  vh: number,
  dpr: number,
  offscreen: OffscreenCanvasPair
) {
  const iw = img.naturalWidth || FALLBACK_FRAME_WIDTH;
  const ih = img.naturalHeight || FALLBACK_FRAME_HEIGHT;
  if (vw <= 0 || vh <= 0 || iw <= 0 || ih <= 0) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const aspect = vw / vh;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // Desktop landscape: sample the image's own clean emerald wall smoothly across the canvas,
  // then composite Seraphia on the right (~68% center, 86% height) with soft invisible outer feathering.
  if (vw >= 1024 && aspect >= 1.25) {
    const { sample, feather } = offscreen;
    if (sample.width !== 12 || sample.height !== 12) {
      sample.width = 12;
      sample.height = 12;
    }
    const sctx = sample.getContext("2d");
    if (sctx) {
      sctx.imageSmoothingEnabled = true;
      sctx.imageSmoothingQuality = "high";
      sctx.clearRect(0, 0, 12, 12);
      // Sample only the clean studio emerald left & right margins (excluding Seraphia) for a seamless natural wall
      const marginW = Math.min(140, Math.floor(iw * 0.2));
      sctx.drawImage(img, 0, 0, marginW, ih, 0, 0, 7, 12);
      sctx.drawImage(img, iw - marginW, 0, marginW, ih, 7, 0, 5, 12);
      ctx.drawImage(sample, 0, 0, vw, vh);
    } else {
      ctx.fillStyle = HERO_BG;
      ctx.fillRect(0, 0, vw, vh);
    }

    const drawH = Math.round(vh * 0.86);
    const drawW = Math.round(drawH * (iw / ih));
    const dy = vh - drawH;
    const desiredCenter = Math.round(vw * 0.68);
    const dx = Math.min(
      Math.round(desiredCenter - drawW * 0.515),
      Math.round(vw - drawW * 0.82)
    );

    const fw = Math.max(1, Math.round(drawW * dpr));
    const fh = Math.max(1, Math.round(drawH * dpr));
    if (feather.width !== fw || feather.height !== fh) {
      feather.width = fw;
      feather.height = fh;
    }
    const fctx = feather.getContext("2d");
    if (fctx) {
      fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fctx.globalCompositeOperation = "source-over";
      fctx.clearRect(0, 0, drawW, drawH);
      fctx.imageSmoothingEnabled = true;
      fctx.imageSmoothingQuality = "high";
      fctx.drawImage(img, 0, 0, drawW, drawH);

      // Softly feather only the empty outer emerald margins so the portrait melts seamlessly into the wall.
      fctx.globalCompositeOperation = "destination-in";

      const hMask = fctx.createLinearGradient(0, 0, drawW, 0);
      hMask.addColorStop(0, "rgba(0,0,0,0)");
      hMask.addColorStop(0.22, "rgba(0,0,0,1)");
      hMask.addColorStop(0.86, "rgba(0,0,0,1)");
      hMask.addColorStop(1, "rgba(0,0,0,0)");
      fctx.fillStyle = hMask;
      fctx.fillRect(0, 0, drawW, drawH);

      const vMask = fctx.createLinearGradient(0, 0, 0, drawH);
      vMask.addColorStop(0, "rgba(0,0,0,0)");
      vMask.addColorStop(0.045, "rgba(0,0,0,1)");
      vMask.addColorStop(1, "rgba(0,0,0,1)");
      fctx.fillStyle = vMask;
      fctx.fillRect(0, 0, drawW, drawH);

      ctx.drawImage(feather, 0, 0, fw, fh, dx, dy, drawW, drawH);
    } else {
      ctx.drawImage(img, dx, dy, drawW, drawH);
    }
    return;
  }

  // Portrait tablet & mobile: centered safe cover framing
  ctx.fillStyle = HERO_BG;
  ctx.fillRect(0, 0, vw, vh);
  const scale = Math.max(vw / iw, vh / ih);
  const drawW = iw * scale;
  const drawH = ih * scale;
  const anchorX = vw < 1024 && aspect < 1.1 ? 0.515 : 0.25;
  const anchorY = vw < 1024 && aspect < 1.1 ? 0 : 0.02;

  const dx = Math.round((vw - drawW) * anchorX);
  const dy = Math.round((vh - drawH) * anchorY);
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

export function Hero({ frames }: { frames: string[] }) {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const imageMapRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const targetIndexRef = useRef(0);
  const renderedIndexRef = useRef(-1);
  const stageIndexRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);
  const viewportRef = useRef({ width: 0, height: 0, dpr: 1 });
  const offscreenRef = useRef<OffscreenCanvasPair | null>(null);

  const [stageIndex, setStageIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const totalFrames = frames.length;
    if (totalFrames === 0) return;

    let disposed = false;
    const imageMap = imageMapRef.current;
    renderedIndexRef.current = -1;
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mediaQuery.matches;

    const findBestLoadedIndex = (target: number): number => {
      if (isImageReady(imageMap.get(frames[target]))) return target;

      for (let offset = 1; offset < totalFrames; offset++) {
        const back = target - offset;
        if (back >= 0 && isImageReady(imageMap.get(frames[back]))) {
          return back;
        }
        const forward = target + offset;
        if (forward < totalFrames && isImageReady(imageMap.get(frames[forward]))) {
          return forward;
        }
      }
      return -1;
    };

    const drawFrame = (forceRedraw = false) => {
      rafIdRef.current = null;
      if (disposed) return;

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;

      const { width, height, dpr } = viewportRef.current;
      if (width <= 0 || height <= 0) return;

      const target = reducedMotionRef.current ? 0 : targetIndexRef.current;
      const bestIndex = findBestLoadedIndex(target);
      if (bestIndex === -1) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = HERO_BG;
        ctx.fillRect(0, 0, width, height);
        return;
      }
      if (!forceRedraw && bestIndex === renderedIndexRef.current) return;

      const img = imageMap.get(frames[bestIndex]);
      if (!isImageReady(img)) return;

      if (!offscreenRef.current) {
        offscreenRef.current = {
          sample: document.createElement("canvas"),
          feather: document.createElement("canvas"),
        };
      }
      drawCoverFrame(ctx, img, width, height, dpr, offscreenRef.current);
      renderedIndexRef.current = bestIndex;
    };

    const scheduleDraw = (forceRedraw = false) => {
      if (disposed) return;
      if (forceRedraw) {
        renderedIndexRef.current = -1;
      }
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(() => drawFrame(false));
      }
    };

    const syncViewportSize = () => {
      const container = stageRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));

      viewportRef.current = { width, height, dpr };

      const targetCanvasW = Math.round(width * dpr);
      const targetCanvasH = Math.round(height * dpr);
      if (canvas.width !== targetCanvasW || canvas.height !== targetCanvasH) {
        canvas.width = targetCanvasW;
        canvas.height = targetCanvasH;
      }

      scheduleDraw(true);
    };

    const updateScrollProgress = () => {
      if (disposed) return;

      if (reducedMotionRef.current) {
        targetIndexRef.current = 0;
        if (stageIndexRef.current !== 0) {
          stageIndexRef.current = 0;
          setStageIndex(0);
        }
        scheduleDraw(false);
        return;
      }

      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      const rawProgress = totalScrollable > 0 ? -rect.top / totalScrollable : 0;
      const progress = Math.min(1, Math.max(0, rawProgress));

      const nextFrame = Math.min(
        totalFrames - 1,
        Math.max(0, Math.round(progress * (totalFrames - 1)))
      );
      targetIndexRef.current = nextFrame;

      const nextStage = getStageForProgress(progress);
      if (nextStage !== stageIndexRef.current) {
        stageIndexRef.current = nextStage;
        setStageIndex(nextStage);
      }

      scheduleDraw(false);
    };

    const onFrameReady = (index: number) => {
      if (disposed) return;
      const currentTarget = targetIndexRef.current;
      const currentRendered = renderedIndexRef.current;
      const isCloserThanRendered =
        currentRendered === -1 ||
        Math.abs(index - currentTarget) <=
          Math.abs(currentRendered - currentTarget);

      if (isCloserThanRendered) {
        scheduleDraw(index === currentTarget || currentRendered === -1);
      }
    };

    const loadFrame = (
      index: number,
      options: { highPriority?: boolean; maxRetries?: number } = {}
    ): Promise<void> => {
      const { highPriority = false, maxRetries = 1 } = options;

      return new Promise((resolve) => {
        if (disposed || index < 0 || index >= totalFrames) {
          resolve();
          return;
        }

        const url = frames[index];
        const existing = imageMap.get(url);
        if (isImageReady(existing)) {
          onFrameReady(index);
          resolve();
          return;
        }

        let attempt = 0;

        const tryLoad = () => {
          if (disposed) {
            resolve();
            return;
          }

          const img = new window.Image();
          img.decoding = "async";
          if (highPriority) {
            img.fetchPriority = "high";
          }

          const handleSuccess = () => {
            imageMap.set(url, img);
            if (disposed) {
              resolve();
              return;
            }
            onFrameReady(index);
            resolve();
          };

          img.onload = handleSuccess;

          img.onerror = () => {
            if (disposed) {
              resolve();
              return;
            }
            if (attempt < maxRetries) {
              attempt += 1;
              const backoffMs = 350 * attempt;
              window.setTimeout(tryLoad, backoffMs);
              return;
            }
            resolve();
          };

          img.src = attempt === 0 ? url : `${url}?retry=${attempt}`;

          if (isImageReady(img)) {
            handleSuccess();
          }
        };

        tryLoad();
      });
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
      updateScrollProgress();
    };

    syncViewportSize();
    updateScrollProgress();

    const resizeObserver = new ResizeObserver(() => {
      syncViewportSize();
      updateScrollProgress();
    });
    if (stageRef.current) {
      resizeObserver.observe(stageRef.current);
    }

    mediaQuery.addEventListener("change", onMotionChange);
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress, { passive: true });

    // Load frame 0 immediately with retries, then progressively preload the rest.
    void loadFrame(0, { highPriority: true, maxRetries: 4 }).then(async () => {
      if (disposed || reducedMotionRef.current) return;

      const queue = buildStridedLoadOrder(totalFrames);
      const concurrency = window.innerWidth < 768 ? 4 : 6;
      let cursor = 0;

      const worker = async () => {
        while (!disposed) {
          const nextPos = cursor++;
          if (nextPos >= queue.length) break;
          await loadFrame(queue[nextPos], { maxRetries: 1 });
        }
      };

      await Promise.all(
        Array.from({ length: Math.min(concurrency, queue.length) }, worker)
      );
    });

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      mediaQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [frames]);

  const activeStage = STORY_STAGES[stageIndex] ?? STORY_STAGES[0];
  const transitionDuration = prefersReducedMotion ? 0 : 0.42;

  return (
    <section
      id="top"
      data-hero-track
      ref={trackRef}
      className="relative h-[300vh] w-full bg-[#072718] motion-reduce:h-svh"
    >
      <div className="sticky top-0 h-screen h-svh w-full overflow-hidden">
        <div
          ref={stageRef}
          className="relative h-full w-full overflow-hidden bg-[#072718]"
        >
          {/* Full-screen Canvas Animation Layer (full native DPR resolution) */}
          <canvas
            ref={canvasRef}
            aria-label="Portrait sequence of Seraphia Kitema"
            role="img"
            className="absolute inset-0 z-[1] block h-full w-full contrast-[1.03] saturate-[1.04]"
          />

          {/* Mobile/Portrait Tablet Bottom Contrast Scrim Only (desktop remains pure & seamless) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[52%] bg-gradient-to-t from-[#051d14]/92 via-[#051d14]/52 to-transparent lg:hidden"
          />

          {/* Fixed-Position Editorial Story Overlay (shifted slightly right toward Seraphia) */}
          <div className="pointer-events-none absolute bottom-10 left-[6%] right-[6%] z-[2] max-w-lg lg:bottom-auto lg:left-[11%] lg:right-auto lg:top-1/2 lg:max-w-[27.5rem] lg:-translate-y-1/2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{
                  opacity: prefersReducedMotion ? 1 : 0,
                  y: prefersReducedMotion ? 0 : 14,
                }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: prefersReducedMotion ? 1 : 0,
                  y: prefersReducedMotion ? 0 : -14,
                }}
                transition={{
                  duration: transitionDuration,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="flex h-6 items-center gap-3">
                  {activeStage.label ? (
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.38em] text-taupe">
                      {activeStage.label}
                    </p>
                  ) : (
                    <span className="h-px w-10 bg-taupe/75" aria-hidden />
                  )}
                </div>

                <span
                  aria-hidden
                  className="mt-2 block select-none font-sans text-[2.2rem] font-extrabold uppercase leading-none tracking-tight text-transparent [-webkit-text-stroke:1.3px_rgba(240,231,215,0.42)] sm:text-[2.75rem] lg:text-[3.2rem]"
                >
                  {activeStage.ghostWord}
                </span>

                <h1 className="mt-1 font-display text-[2.35rem] leading-[1.08] font-normal tracking-tight text-cream sm:text-[3.1rem] lg:text-[3.75rem]">
                  {activeStage.headingLead}{" "}
                  <span className="inline-block border-b-[3px] border-taupe pb-1 italic text-pale-gold">
                    {activeStage.headingAccent}
                  </span>
                </h1>

                <p className="mt-6 max-w-md text-[0.96rem] leading-7 text-cream/85 sm:text-[1.04rem] sm:leading-8">
                  {activeStage.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#welcome"
                className="rounded-full bg-taupe px-6 py-2.5 text-xs font-semibold tracking-wide text-charcoal transition-colors hover:bg-cream"
              >
                Explore My Work
              </a>
              <Link
                href="/contact"
                className="rounded-full border border-cream/35 px-6 py-2.5 text-xs font-medium tracking-wide text-cream transition-colors hover:border-cream hover:bg-cream/10"
              >
                Contact Me
              </Link>
            </div>

            {/* Portrait Tablet & Mobile Scroll Cue tucked cleanly below action pills */}
            <a
              href="#welcome"
              className={`pointer-events-auto mt-5 inline-flex items-center gap-2.5 text-[0.66rem] uppercase tracking-[0.26em] text-cream/80 transition-opacity duration-300 hover:text-cream lg:hidden ${
                stageIndex >= 3 ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            >
              <span>SCROLL TO EXPLORE</span>
              <span aria-hidden>↓</span>
            </a>
          </div>

          {/* Desktop Bottom-Left Scroll Cue aligned with text */}
          <a
            href="#welcome"
            className={`absolute bottom-7 left-[11%] z-[2] hidden items-center gap-2.5 text-[0.68rem] uppercase tracking-[0.28em] text-cream/80 transition-opacity duration-300 hover:text-cream lg:inline-flex ${
              stageIndex >= 3 ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            <span>SCROLL TO EXPLORE</span>
            <span aria-hidden>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
