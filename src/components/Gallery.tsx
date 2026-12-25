"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlbumRail, type AlbumRailItem } from "@/components/AlbumRail";

type FilterKey = "all" | "europe" | "work";

interface GalleryMoment extends AlbumRailItem {
  category: ReadonlyArray<Exclude<FilterKey, "all">>;
  categoryLabel: string;
}

const GALLERY_MOMENTS: readonly GalleryMoment[] = [
  {
    id: "netherlands-station",
    code: "PLATE 01",
    src: "/gallery/visiting-netherlands.jpg",
    alt: "Seraphia at Nijmegen train station in the Netherlands",
    title: "The Netherlands",
    subtitle: "Nijmegen Station",
    categoryLabel: "Europe · Transit",
    context: "Transit across regional and international engagements in Nijmegen.",
    category: ["europe"],
    position: "center 18%",
    accentColor: "#c8d3c2",
  },
  {
    id: "un-switzerland",
    code: "PLATE 02",
    src: "/gallery/un-in-switzerland.jpg",
    alt: "Seraphia outside the United Nations building in Geneva, Switzerland",
    title: "United Nations",
    subtitle: "Geneva, Switzerland",
    categoryLabel: "Europe · Policy & Governance",
    context: "At the Palais des Nations — where global policy and accountability meet.",
    category: ["europe", "work"],
    position: "center 36%",
    accentColor: "#bea693",
  },
  {
    id: "finance-workshop-jordan",
    code: "PLATE 03",
    src: "/gallery/global-finance-workshop-jordan.jpg",
    alt: "Finance leadership workshop materials and global briefing session in Jordan",
    title: "Global Finance Workshop",
    subtitle: "Jordan",
    categoryLabel: "Workshops & Offices",
    context: "Multi-country budgeting timelines, shared cost allocation, and financial standards.",
    category: ["work"],
    position: "center 45%",
    accentColor: "#f0e7d7",
  },
  {
    id: "berlin-office",
    code: "PLATE 04",
    src: "/gallery/berlin-workstation.jpg",
    alt: "Seraphia working alongside a colleague at a shared workstation in Berlin",
    title: "A Day at the Office",
    subtitle: "Berlin, Germany",
    categoryLabel: "Europe · Offices",
    context: "Working alongside cross-border finance and programme teams.",
    category: ["europe", "work"],
    position: "center 42%",
    accentColor: "#caa9a6",
  },
  {
    id: "netherlands-night",
    code: "PLATE 05",
    src: "/gallery/visiting-netherlands-2.jpg",
    alt: "Seraphia outside Driebergen-Zeist station at dusk in the Netherlands",
    title: "Evening Transit",
    subtitle: "Driebergen-Zeist, Netherlands",
    categoryLabel: "Europe · Dusk",
    context: "Quiet transition after a full day on assignment in the Netherlands.",
    category: ["europe"],
    position: "center 35%",
    accentColor: "#d8cfc1",
  },
];

const FILTERS: ReadonlyArray<{ key: FilterKey; label: string; count: string }> = [
  { key: "all", label: "All Plates", count: "05" },
  { key: "europe", label: "Europe", count: "04" },
  { key: "work", label: "Workshops & Offices", count: "03" },
];

export function Gallery() {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeRailIndex, setActiveRailIndex] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const visibleMoments = useMemo(
    () =>
      GALLERY_MOMENTS.filter(
        (item) => filter === "all" || item.category.includes(filter)
      ),
    [filter]
  );

  const handleFilterChange = (nextFilter: FilterKey) => {
    setFilter(nextFilter);
    setActiveRailIndex(nextFilter === "all" ? 1 : 0);
  };

  const openLightboxBySrc = useCallback((src: string, opener: HTMLElement | null) => {
    const idx = GALLERY_MOMENTS.findIndex((item) => item.src === src);
    if (idx >= 0) {
      triggerRef.current = opener;
      setLightboxIndex(idx);
    }
  }, []);

  const stepLightbox = useCallback((delta: number) => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + GALLERY_MOMENTS.length) % GALLERY_MOMENTS.length;
    });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") stepLightbox(1);
      if (event.key === "ArrowLeft") stepLightbox(-1);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [lightboxIndex, stepLightbox]);

  const activeLightbox =
    lightboxIndex !== null ? GALLERY_MOMENTS[lightboxIndex] : null;

  return (
    <>
      {/* 1. Compact Archival Bar + Immediate Interactive Album Rail */}
      <section className="relative overflow-hidden border-b border-taupe/45 bg-canvas pb-14 pt-6 sm:pt-8 md:pb-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex flex-col gap-5 border-b border-taupe/35 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[0.64rem] uppercase tracking-[0.26em] text-slate">
                Visual Archive · 05 Curated Plates
              </p>
              <h1 className="mt-2 font-display text-4xl leading-[1.04] tracking-tight text-charcoal sm:text-5xl">
                Moments <span className="italic text-taupe">in motion.</span>
              </h1>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter gallery plates"
              className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-full border border-taupe/55 bg-cream/65 p-1.5"
            >
              {FILTERS.map((tab) => {
                const isActive = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(tab.key)}
                    className={`relative rounded-full px-3.5 py-2 text-[0.62rem] uppercase tracking-[0.18em] transition-colors sm:px-4 ${
                      isActive ? "text-cream" : "text-slate hover:text-charcoal"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="galleryRailFilterTab"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-slate"
                      />
                    ) : null}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{tab.label}</span>
                      <span className={isActive ? "text-cream/75" : "text-taupe"}>
                        {tab.count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Centerpiece Interactive Layered Album Rail */}
        <div className="mt-7 sm:mt-9">
          <AlbumRail
            key={filter}
            items={visibleMoments}
            activeIndex={activeRailIndex}
            onIndexChange={setActiveRailIndex}
            onInspectPlate={(item) => openLightboxBySrc(item.src, null)}
          />
        </div>
      </section>

      {/* 2. Dark Slate Archival Contact Sheet Strip (Separated Clearly from Footer) */}
      <section className="bg-sage/35 pb-20 pt-14 sm:pb-28 sm:pt-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="rounded-3xl border border-charcoal/15 bg-slate px-6 py-10 text-cream shadow-[0_24px_60px_rgba(38,42,40,0.12)] sm:px-8 sm:py-12">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-cream/15 pb-5">
              <div>
                <p className="text-[0.62rem] uppercase tracking-[0.26em] text-cream/65">
                  Contact Sheet Index
                </p>
                <p className="mt-1 font-display text-2xl italic text-cream sm:text-3xl">
                  Jump directly to any plate
                </p>
              </div>
              <p className="text-[0.64rem] uppercase tracking-[0.22em] text-cream/70">
                Click to focus · Double-click for full view
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
              {visibleMoments.map((moment, idx) => {
                const isSelected = idx === activeRailIndex;
                return (
                  <div
                    key={moment.id}
                    className={`group rounded-2xl border p-2.5 transition-all duration-300 ${
                      isSelected
                        ? "border-cream/70 bg-charcoal/55 shadow-[0_14px_32px_rgba(0,0,0,0.22)]"
                        : "border-cream/15 bg-charcoal/25 hover:border-cream/40 hover:bg-charcoal/40"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveRailIndex(idx)}
                      onDoubleClick={(e) => openLightboxBySrc(moment.src, e.currentTarget)}
                      className="block w-full text-left"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-charcoal/50">
                        <Image
                          src={moment.src}
                          alt={moment.alt}
                          fill
                          sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                          style={{ objectPosition: moment.position }}
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                        <div className="min-w-0">
                          <p className="text-[0.54rem] uppercase tracking-[0.22em] text-cream/65">
                            {moment.code}
                          </p>
                          <p className="truncate font-display text-lg italic text-cream">
                            {moment.title}
                          </p>
                        </div>
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{
                            backgroundColor: isSelected ? moment.accentColor : "transparent",
                            border: isSelected ? "none" : "1px solid rgba(240,231,215,0.35)",
                          }}
                        />
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Spacious Closing Strip on Light Canvas Before Footer */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-taupe/45 bg-cream/45 px-6 py-6 sm:px-8">
            <p className="font-display text-2xl italic text-charcoal">
              See the assignments behind these places.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="rounded-full bg-slate px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.2em] text-cream transition-colors hover:bg-charcoal"
              >
                Explore projects →
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-taupe bg-canvas px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-cream"
              >
                Let’s talk
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Resolution Uncropped Lightbox Modal */}
      <AnimatePresence>
        {activeLightbox && lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/82 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeLightbox.title}, ${activeLightbox.subtitle}`}
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-taupe/35 bg-canvas shadow-2xl sm:rounded-3xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative flex h-[min(64vh,680px)] min-h-60 items-center justify-center bg-charcoal">
                <Image
                  key={activeLightbox.src}
                  src={activeLightbox.src}
                  alt={activeLightbox.alt}
                  fill
                  sizes="(min-width: 1024px) 80vw, 100vw"
                  className="object-contain"
                  priority
                />

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image"
                  className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-charcoal/60 text-2xl text-white backdrop-blur-md transition-colors hover:bg-white hover:text-charcoal"
                >
                  ×
                </button>

                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-charcoal/55 text-lg text-white backdrop-blur-md transition-colors hover:bg-white hover:text-charcoal"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-charcoal/55 text-lg text-white backdrop-blur-md transition-colors hover:bg-white hover:text-charcoal"
                >
                  →
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6">
                <div>
                  <p className="text-[0.62rem] uppercase tracking-[0.24em] text-taupe">
                    0{lightboxIndex + 1} / 0{GALLERY_MOMENTS.length} ·{" "}
                    {activeLightbox.subtitle}
                  </p>
                  <h2 className="mt-1 font-display text-2xl italic text-charcoal sm:text-3xl">
                    {activeLightbox.title}
                  </h2>
                  <p className="mt-1 text-sm text-charcoal/75">
                    {activeLightbox.context}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {GALLERY_MOMENTS.map((thumb, idx) => (
                    <button
                      key={thumb.id}
                      type="button"
                      aria-label={`Jump to ${thumb.title}`}
                      onClick={() => setLightboxIndex(idx)}
                      className={`relative h-11 w-11 overflow-hidden rounded-lg border transition-all ${
                        idx === lightboxIndex
                          ? "border-slate ring-2 ring-taupe"
                          : "border-taupe/40 opacity-55 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={thumb.src}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                        style={{ objectPosition: thumb.position }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
