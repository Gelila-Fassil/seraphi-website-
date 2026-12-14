"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const pillars = [
  {
    id: "clarity",
    number: "01",
    title: "Clarity",
    quote: "Seeing the system as it is, before deciding what it should become.",
    detail:
      "I take a deliberate approach to understanding how financial, operational, and governance structures actually behave before recommending change — stripping away noise so decisions are necessary, effective, and sustainable.",
    note: "System diagnosis & assumption testing",
    surface: "bg-cream text-charcoal border-taupe/55",
    activeSurface: "bg-sage/65 text-charcoal border-sage",
  },
  {
    id: "perspective",
    number: "02",
    title: "Perspective",
    quote: "Holding financial, operational, and human realities in the same frame.",
    detail:
      "Programmes succeed when compliance, cash flow, procurement, and people are read together. Over a decade in high-pressure environments across Kenya, Uganda, and Somalia has shaped a grounded view of how decisions land in real offices.",
    note: "Cross-functional & regional judgement",
    surface: "bg-blush/35 text-charcoal border-blush/70",
    activeSurface: "bg-cream text-charcoal border-taupe",
  },
  {
    id: "purpose",
    number: "03",
    title: "Purpose",
    quote: "Building work that outlasts the immediate outcome.",
    detail:
      "Value is not only created, it is extended. Paying it forward underpins how I think, engage, and contribute: building structures that strengthen others, inform better decisions, and leave a lasting foundation.",
    note: "Stewardship & paying it forward",
    surface: "bg-sage/45 text-charcoal border-sage",
    activeSurface: "bg-blush/45 text-charcoal border-blush",
  },
] as const;

export function AboutLenses() {
  const [active, setActive] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-y border-taupe/40 bg-canvas py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate">
              Core Values
            </p>
            <h2 className="mt-3 font-display text-4xl italic text-charcoal sm:text-5xl">
              Clarity, Perspective, Purpose
            </h2>
          </div>
          <p className="text-xs uppercase tracking-[0.22em] text-taupe">
            Select a pillar to expand
          </p>
        </div>

        {/* Expanding Horizontal Accordion (desktop) / Stack (mobile) with Card Hover Effect */}
        <div className="mt-10 flex flex-col gap-1 lg:min-h-[25rem] lg:flex-row">
          {pillars.map((pillar, index) => {
            const isOpen = active === index;
            const isHovered = hoveredIndex === index;
            return (
              <div
                key={pillar.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative p-2 transition-all duration-500 ease-out ${
                  isOpen ? "lg:flex-[2.3]" : "lg:flex-1"
                }`}
              >
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      layoutId="coreValuesHoverBackground"
                      className="pointer-events-none absolute inset-0 block h-full w-full rounded-2xl bg-taupe/40"
                      initial={{ opacity: 0 }}
                      animate={{
                        opacity: 1,
                        transition: {
                          duration: prefersReducedMotion ? 0 : 0.15,
                        },
                      }}
                      exit={{
                        opacity: 0,
                        transition: {
                          duration: prefersReducedMotion ? 0 : 0.15,
                          delay: prefersReducedMotion ? 0 : 0.2,
                        },
                      }}
                    />
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActive(index)}
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={() => setHoveredIndex(null)}
                  className={`group relative z-20 flex h-full w-full flex-col justify-between rounded-xl border p-7 text-left transition-all duration-500 ease-out md:p-8 ${
                    isOpen
                      ? `${pillar.activeSurface} shadow-[0_16px_40px_rgba(50,50,50,0.06)]`
                      : pillar.surface
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-4">
                    <span className="text-[0.7rem] uppercase tracking-[0.26em] text-slate">
                      {pillar.number}
                    </span>
                    <span className="text-[0.65rem] uppercase tracking-[0.22em] text-charcoal/65">
                      {isOpen ? "Active" : "Expand +"}
                    </span>
                  </div>

                  <div className="mt-8">
                    <h3 className="font-display text-4xl italic text-charcoal sm:text-[2.75rem]">
                      {pillar.title}
                    </h3>
                    <p className="mt-4 font-display text-xl leading-snug text-charcoal/90 sm:text-2xl">
                      “{pillar.quote}”
                    </p>
                    {isOpen && (
                      <p className="panel-in mt-5 max-w-xl text-sm leading-7 text-charcoal/80 sm:text-base">
                        {pillar.detail}
                      </p>
                    )}
                  </div>

                  <div className="mt-8 flex w-full items-center justify-between border-t border-charcoal/15 pt-4 text-[0.65rem] uppercase tracking-[0.24em] text-slate">
                    <span>{pillar.note}</span>
                    {isOpen && <span aria-hidden>0{index + 1} / 03</span>}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const practiceStages = [
  {
    id: "system",
    roman: "I",
    tag: "System Diagnosis",
    title: "Understanding the system",
    text: "Every engagement starts by examining how decisions, money, reporting, and accountability actually move through an organisation — before proposing rules or change.",
    outcome: "Decisions & cash flow mapped end to end",
    pillTone: "bg-sage/60 border-sage text-charcoal",
    image: "/welcome/systems.jpg",
    imageAlt: "Financial systems and reporting workflows under review",
  },
  {
    id: "assumptions",
    roman: "II",
    tag: "Assumption Testing",
    title: "Challenging assumptions",
    text: "Speed is often prioritized, but structure determines sustainability. I question habits that trade away traceability and replace friction with clear, usable standards.",
    outcome: "Usable standards replacing ad-hoc workarounds",
    pillTone: "bg-blush/50 border-blush text-charcoal",
    image: "/welcome/structure.jpg",
    imageAlt: "Architectural structure and disciplined operational planning",
  },
  {
    id: "value",
    roman: "III",
    tag: "Lasting Stewardship",
    title: "Extending value forward",
    text: "Value is not only created, it is extended. The work is built to leave stronger teams, sharper judgement, and an audit-ready foundation beyond the immediate outcome.",
    outcome: "Audit-ready capability built to outlast the engagement",
    pillTone: "bg-taupe/45 border-taupe text-charcoal",
    image: "/welcome/clarity.jpg",
    imageAlt: "Focused advisory discussion bringing clarity to the team",
  },
] as const;

function StageIcon({
  id,
  className = "h-4 w-4",
}: {
  id: (typeof practiceStages)[number]["id"];
  className?: string;
}) {
  if (id === "system") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden
      >
        <circle cx="12" cy="12" r="9" />
        <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
      </svg>
    );
  }
  if (id === "assumptions") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden
      >
        <polygon points="12 3 21 8.5 12 14 3 8.5 12 3" />
        <polyline points="3 13 12 18.5 21 13" />
        <polyline points="3 17.5 12 22 21 17.5" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M7 20h10" />
      <path d="M12 20v-8" />
      <path d="M12 12c0-4 3-7 7-7 0 4-3 7-7 7Z" />
      <path d="M12 14c0-3.5-2.5-6-6-6 0 3.5 2.5 6 6 6Z" />
    </svg>
  );
}

export function PracticeStage() {
  const [selected, setSelected] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const stage = practiceStages[selected];

  return (
    <section className="relative bg-sage/45 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
          <div>
            <span className="inline-block border border-taupe/70 bg-cream px-3.5 py-1 text-[0.64rem] uppercase tracking-[0.26em] text-charcoal">
              In Practice
            </span>
            <h2 className="mt-4 font-display text-4xl leading-[1.06] text-charcoal sm:text-5xl">
              How the work <span className="italic text-slate">takes shape</span>
            </h2>
          </div>

          <Link
            href="/projects"
            className="border-b border-taupe pb-1 text-[0.72rem] uppercase tracking-[0.22em] text-charcoal transition-colors hover:border-charcoal"
          >
            See field projects →
          </Link>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Open Typographic Stage Selector Rail with Line Icons */}
          <div className="divide-y divide-taupe/45 border-y border-taupe/45 lg:col-span-5">
            {practiceStages.map((item, index) => {
              const isSelected = selected === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelected(index)}
                  onMouseEnter={() => setSelected(index)}
                  onFocus={() => setSelected(index)}
                  className="group relative flex w-full items-center gap-5 px-4 py-6 text-left transition-colors focus-visible:outline-none sm:px-5 sm:py-7"
                >
                  {isSelected && (
                    <motion.span
                      layoutId="practiceStageRail"
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.28,
                        ease: "easeOut",
                      }}
                      className="absolute inset-0 rounded-2xl border border-taupe/65 bg-cream shadow-[0_12px_30px_rgba(190,166,147,0.18)]"
                    />
                  )}

                  <span
                    className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? "border-blush bg-blush/50 text-charcoal"
                        : "border-taupe/60 bg-canvas/75 text-slate group-hover:bg-cream"
                    }`}
                  >
                    <StageIcon id={item.id} className="h-[18px] w-[18px]" />
                  </span>

                  <div className="relative z-10 min-w-0 flex-1">
                    <p className="text-[0.62rem] uppercase tracking-[0.24em] text-slate">
                      {item.roman} · {item.tag}
                    </p>
                    <h3 className="mt-1 font-display text-2xl italic text-charcoal sm:text-[1.65rem]">
                      {item.title}
                    </h3>
                  </div>

                  <span
                    aria-hidden
                    className={`relative z-10 text-sm transition-transform duration-300 ${
                      isSelected
                        ? "translate-x-0 text-charcoal"
                        : "-translate-x-1 text-taupe opacity-60 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Asymmetric Cream Frame with Real Photography & Icon Badge */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[2rem] rounded-tr-[6.5rem] border border-taupe/70 bg-cream p-6 shadow-[0_24px_60px_rgba(190,166,147,0.22)] sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.id}
                  initial={{
                    opacity: prefersReducedMotion ? 1 : 0,
                    y: prefersReducedMotion ? 0 : 8,
                  }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: prefersReducedMotion ? 1 : 0,
                    y: prefersReducedMotion ? 0 : -8,
                  }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.25rem] rounded-tr-[4.75rem] border border-taupe/45 bg-canvas">
                    <Image
                      src={stage.image}
                      alt={stage.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 46vw, 92vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[0.64rem] font-medium uppercase tracking-[0.22em] ${stage.pillTone}`}
                    >
                      <StageIcon id={stage.id} className="h-3.5 w-3.5" />
                      <span>
                        Phase {stage.roman} · {stage.tag}
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl leading-tight italic text-charcoal sm:text-[2.25rem]">
                    {stage.title}
                  </h3>

                  <p className="mt-3 text-base leading-8 text-charcoal/85">
                    {stage.text}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-taupe/35 pt-5">
                    <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-slate">
                      <StageIcon id={stage.id} className="h-4 w-4 text-taupe" />
                      <span>{stage.outcome}</span>
                    </div>

                    <Link
                      href="/contact"
                      className="rounded-full border border-taupe bg-blush/45 px-5 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-taupe/55"
                    >
                      Start a conversation →
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
