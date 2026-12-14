"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { projects, type Project } from "@/lib/content";

const COUNTRY_MEDIA: Record<
  Project["id"],
  { image: string; alt: string; scope: string; highlight: string }
> = {
  kenya: {
    image: "/welcome/practice.jpg",
    alt: "Field operations and advisory team collaborating around a shared table",
    scope: "Level 3 Emergency Start-Up · 3 Months",
    highlight: "Operational finance, banking, procurement & field onboarding built from zero.",
  },
  uganda: {
    image: "/welcome/structure.jpg",
    alt: "Modern glass building representing structural reorganisation and governance",
    scope: "Close-Out & Regional Re-Entry",
    highlight: "Compliant programme exit, statutory tax negotiation & debt write-off framework.",
  },
  somalia: {
    image: "/welcome/systems.jpg",
    alt: "Structured reporting and multi-donor consortium financial systems",
    scope: "BRCiS Multi-Donor Consortium · 2 Cases",
    highlight: "Consortium governance, partner accountability & rapid COVID-19 reallocation.",
  },
};

export function Projects({ initialCountry = "kenya" }: { initialCountry?: Project["id"] }) {
  const [country, setCountry] = useState<Project["id"]>(initialCountry);
  const [storyIndex, setStoryIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const active = projects.find((project) => project.id === country) ?? projects[0];
  const story = active.stories[storyIndex] ?? active.stories[0];
  const media = COUNTRY_MEDIA[active.id];

  function choose(id: Project["id"], scrollToDossier = false) {
    setCountry(id);
    setStoryIndex(0);
    if (scrollToDossier) {
      document.getElementById("case-explorer")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  return (
    <>
      {/* 1. Bright Executive Projects Hero */}
      <section className="border-b border-taupe/40 bg-canvas pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Side: Headline, Context & Regional Switcher */}
            <Reveal className="lg:col-span-6">
              <span className="inline-block border border-taupe/60 bg-cream/65 px-3.5 py-1 text-[0.64rem] uppercase tracking-[0.26em] text-slate">
                Projects · East Africa
              </span>

              <h1 className="mt-5 font-display text-[2.35rem] leading-[1.06] text-charcoal sm:text-5xl lg:text-[3.3rem]">
                Delivery systems built{" "}
                <span className="italic text-taupe">where scrutiny is highest.</span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-7 text-charcoal/80">
                Field start-ups, compliant country close-outs, and multi-donor consortium governance
                across Kenya, Uganda, and Somalia.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#case-explorer"
                  className="bg-slate px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.2em] text-cream transition-colors hover:bg-charcoal"
                >
                  Explore case dossier ↓
                </a>
                <Link
                  href="/contact"
                  className="border border-taupe bg-cream/70 px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-cream"
                >
                  Work together →
                </Link>
              </div>

              {/* Interactive Country Quick-Jump Tabs */}
              <div className="mt-8 border-t border-taupe/35 pt-6">
                <p className="text-[0.62rem] uppercase tracking-[0.26em] text-slate">
                  Select a country mandate
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {projects.map((project, index) => {
                    const isSelected = project.id === country;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => choose(project.id, true)}
                        className={`rounded-sm border px-4 py-2 text-[0.7rem] uppercase tracking-[0.18em] transition-colors ${
                          isSelected
                            ? "border-slate bg-slate font-medium text-cream"
                            : "border-taupe/50 bg-cream/40 text-charcoal/80 hover:border-taupe hover:bg-cream"
                        }`}
                      >
                        <span className="mr-1.5 text-taupe">0{index + 1}</span>
                        {project.country}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Right Side: Tailored Cream + Slate Regional Showcase */}
            <Reveal delay={90} className="lg:col-span-6">
              <div className="rounded-2xl border border-taupe/55 bg-cream/55 p-3.5 sm:p-5">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-taupe/40 bg-canvas">
                  <Image
                    key={active.id}
                    src={media.image}
                    alt={media.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 46vw, 92vw"
                    className="object-cover"
                  />
                </div>

                <div className="mt-3.5 grid gap-3 sm:grid-cols-12">
                  {/* Slate Footprint Tile */}
                  <div className="flex flex-col justify-between rounded-xl border border-slate bg-slate p-4 text-cream sm:col-span-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-3xl text-cream">03</span>
                      <span className="text-[0.62rem] uppercase tracking-[0.2em] text-taupe">
                        Countries
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-cream/15 pt-2.5 text-[0.64rem] uppercase tracking-[0.18em] text-cream/85">
                      <span>Kenya</span>
                      <span aria-hidden>·</span>
                      <span>Uganda</span>
                      <span aria-hidden>·</span>
                      <span>Somalia</span>
                    </div>
                  </div>

                  {/* Active Country Mandate Card */}
                  <a
                    href="#case-explorer"
                    className="group flex flex-col justify-between rounded-xl border border-taupe/60 bg-canvas p-4 transition-colors hover:border-slate sm:col-span-7"
                  >
                    <div className="flex items-center justify-between text-[0.6rem] uppercase tracking-[0.24em] text-taupe">
                      <span>Active Mandate · {active.country}</span>
                      <span className="text-slate transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </div>
                    <p className="mt-2 font-display text-2xl italic text-charcoal">
                      {active.place}
                    </p>
                    <p className="mt-1 line-clamp-1 text-xs text-charcoal/70">
                      {media.scope}
                    </p>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Interactive Country Case Dossier */}
      <section
        id="case-explorer"
        className="scroll-mt-24 border-b border-taupe/40 bg-cream/35 py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-8">
            <div>
              <p className="text-[0.68rem] uppercase tracking-[0.28em] text-taupe">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-4xl italic text-charcoal sm:text-5xl">
                Case study dossier
              </h2>
            </div>

            {/* Country Tab Switcher */}
            <div
              className="flex flex-wrap gap-2 rounded-xl border border-taupe/50 bg-canvas p-1.5"
              role="tablist"
              aria-label="Countries"
            >
              {projects.map((project) => {
                const selected = project.id === country;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => choose(project.id)}
                    className={`relative rounded-lg px-5 py-2 text-[0.72rem] uppercase tracking-[0.2em] transition-colors ${
                      selected ? "text-cream" : "text-charcoal/75 hover:text-charcoal"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="projectCountryTab"
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.22,
                          ease: "easeOut",
                        }}
                        className="absolute inset-0 rounded-lg bg-slate"
                      />
                    )}
                    <span className="relative z-10">{project.country}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Case Sheet */}
          <div className="overflow-hidden rounded-2xl border border-taupe/55 bg-canvas shadow-[0_14px_40px_rgba(50,50,50,0.05)]">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-taupe/40 bg-cream/55 px-6 py-7 sm:px-10">
              <div>
                <p className="text-[0.66rem] uppercase tracking-[0.24em] text-slate">
                  {active.country} · {active.place}
                </p>
                <h3 className="mt-2 max-w-3xl font-display text-3xl leading-tight text-charcoal sm:text-4xl">
                  {active.title}
                </h3>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-taupe">
                  {active.industry}
                </p>
              </div>

              {active.stories.length > 1 ? (
                <div className="flex flex-wrap gap-2" aria-label="Case chapters">
                  {active.stories.map((item, index) => {
                    const isChapter = index === storyIndex;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setStoryIndex(index)}
                        className={`rounded-md border px-3.5 py-2 text-[0.66rem] uppercase tracking-[0.18em] transition-colors ${
                          isChapter
                            ? "border-slate bg-slate text-cream"
                            : "border-taupe/55 bg-canvas text-charcoal/75 hover:border-slate hover:text-charcoal"
                        }`}
                      >
                        0{index + 1} · {item.label}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <span className="border border-taupe/55 bg-canvas px-3.5 py-1.5 text-[0.64rem] uppercase tracking-[0.2em] text-slate">
                  {story.label}
                </span>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${country}-${storyIndex}`}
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
                className="grid divide-y divide-taupe/35 md:grid-cols-3 md:divide-x md:divide-y-0"
              >
                {(
                  [
                    { num: "01", label: "Challenge", copy: story.challenge, tint: "bg-canvas" },
                    { num: "02", label: "Approach", copy: story.approach, tint: "bg-canvas" },
                    { num: "03", label: "Impact", copy: story.impact, tint: "bg-cream/35" },
                  ] as const
                ).map((item) => (
                  <article key={item.label} className={`p-6 sm:p-9 ${item.tint}`}>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-slate">
                        {item.label}
                      </h4>
                      <span className="font-display text-xl italic text-taupe">
                        {item.num}
                      </span>
                    </div>
                    <p className="mt-5 text-sm leading-7 text-charcoal/85 sm:text-[0.95rem]">
                      {item.copy}
                    </p>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. Dark Slate Regional Index (All 3 Countries at a Glance) */}
      <section className="border-b border-charcoal bg-slate py-16 text-cream md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-10">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.28em] text-taupe">
                  Regional Overview
                </p>
                <h2 className="mt-2 font-display text-4xl text-cream sm:text-5xl">
                  Three contexts, <span className="italic text-taupe">one standard.</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-cream/75">
                Select any country below to load its full operational record into the dossier above.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project, index) => {
              const info = COUNTRY_MEDIA[project.id];
              const isActive = project.id === country;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => choose(project.id, true)}
                  className={`group flex h-full flex-col justify-between rounded-xl border p-7 text-left transition-all duration-300 ${
                    isActive
                      ? "border-taupe bg-canvas text-charcoal shadow-[0_18px_45px_rgba(0,0,0,0.22)]"
                      : "border-taupe/25 bg-charcoal text-cream hover:border-taupe/65"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-[0.64rem] uppercase tracking-[0.24em] ${
                          isActive ? "text-slate" : "text-taupe"
                        }`}
                      >
                        0{index + 1} · {project.country}
                      </span>
                      <span
                        className={`text-[0.62rem] uppercase tracking-[0.2em] ${
                          isActive ? "text-taupe" : "text-cream/55"
                        }`}
                      >
                        {project.stories.length}{" "}
                        {project.stories.length === 1 ? "Case" : "Cases"}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 font-display text-3xl italic ${
                        isActive ? "text-charcoal" : "text-cream"
                      }`}
                    >
                      {project.place}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-7 ${
                        isActive ? "text-charcoal/80" : "text-cream/75"
                      }`}
                    >
                      {info.highlight}
                    </p>
                  </div>

                  <div
                    className={`mt-7 flex items-center justify-between border-t pt-4 text-[0.66rem] uppercase tracking-[0.22em] ${
                      isActive
                        ? "border-taupe/35 text-slate"
                        : "border-cream/15 text-taupe"
                    }`}
                  >
                    <span>{info.scope}</span>
                    <span className="transition-transform group-hover:translate-x-1">
                      {isActive ? "Active ↑" : "Load ↑"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Compact Framed Closing Split Banner */}
      <section className="bg-canvas py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.25rem] bg-slate text-cream shadow-[0_20px_50px_rgba(50,50,50,0.12)]">
              <div
                aria-hidden
                className="pointer-events-none relative h-52 w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[54%]"
              >
                <Image
                  src="/welcome/practice.jpg"
                  alt="Field leadership and programme planning team"
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3c4442] via-[#3c4442]/35 to-transparent lg:bg-gradient-to-r lg:from-[#3c4442] lg:via-[#3c4442]/65 lg:to-transparent" />
              </div>

              <div className="relative z-10 px-7 pb-9 pt-4 sm:px-12 sm:py-11 lg:w-[58%] lg:px-14 lg:py-12">
                <p className="text-[0.64rem] font-medium uppercase tracking-[0.28em] text-taupe">
                  Field Proven
                </p>
                <h2 className="mt-3 font-display text-3xl leading-[1.06] text-cream sm:text-[2.35rem] lg:text-[2.65rem]">
                  Ready for complex
                  <span className="block italic text-taupe">
                    operating contexts.
                  </span>
                </h2>
                <p className="mt-3.5 max-w-md text-sm leading-6 text-cream/80">
                  Whether launching an emergency office, closing a country programme, or tightening
                  consortium accountability.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="rounded-full bg-taupe px-6 py-2.5 text-xs font-semibold tracking-wide text-charcoal transition-colors hover:bg-cream"
                  >
                    Let’s talk →
                  </Link>
                  <Link
                    href="/services"
                    className="rounded-full border border-cream/35 px-6 py-2.5 text-xs font-medium tracking-wide text-cream transition-colors hover:border-cream hover:bg-cream/10"
                  >
                    View services
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
