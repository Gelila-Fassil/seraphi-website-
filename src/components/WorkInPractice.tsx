"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { GinkgoMotif } from "@/components/BrandMark";

const CHAPTERS = [
  { id: "chapter-environments", number: "01", label: "Field Realities" },
  { id: "chapter-leadership", number: "02", label: "Financial Leadership" },
  { id: "chapter-lifecycle", number: "03", label: "Structure & Lifecycle" },
  { id: "chapter-pay-it-forward", number: "04", label: "Pay It Forward" },
] as const;

/**
 * Interactive editorial narrative section for the About page.
 * Preserves all narrative copy verbatim while breaking single-column prose
 * into a sticky-navigated, multi-surface editorial feature.
 */
export function WorkInPractice() {
  const prefersReducedMotion = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState(0);
  const chapterRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const elements = chapterRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = elements.indexOf(entry.target as HTMLElement);
            if (idx >= 0) {
              setActiveChapter(idx);
            }
          }
        }
      },
      {
        rootMargin: "-28% 0px -52% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToChapter = (idx: number) => {
    setActiveChapter(idx);
    const target = chapterRefs.current[idx];
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="relative border-y border-taupe/40 bg-canvas py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Sidebar & Interactive Chapter Navigator */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="inline-block border border-taupe/60 bg-cream/70 px-3.5 py-1 text-[0.64rem] uppercase tracking-[0.26em] text-slate">
                The work, in practice
              </span>

              <h2 className="mt-4 font-display text-4xl leading-[1.08] text-charcoal sm:text-[2.65rem]">
                Experience translated into{" "}
                <span className="italic text-taupe">systems that endure.</span>
              </h2>

              <div className="gold-rule mt-6" />

              {/* Chapter Quick-Jump Navigator */}
              <nav
                aria-label="Practice narrative chapters"
                className="mt-7 space-y-1.5"
              >
                {CHAPTERS.map((chapter, idx) => {
                  const isActive = activeChapter === idx;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => scrollToChapter(idx)}
                      className={`group flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-300 ${
                        isActive
                          ? "border-slate/45 bg-cream/90 shadow-[0_8px_24px_rgba(50,50,50,0.05)]"
                          : "border-transparent hover:border-taupe/45 hover:bg-cream/40"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`text-[0.62rem] tabular-nums tracking-[0.22em] transition-colors ${
                            isActive ? "font-semibold text-slate" : "text-taupe"
                          }`}
                        >
                          {chapter.number}
                        </span>
                        <span
                          className={`text-sm transition-colors ${
                            isActive
                              ? "font-medium text-charcoal"
                              : "text-charcoal/70 group-hover:text-charcoal"
                          }`}
                        >
                          {chapter.label}
                        </span>
                      </span>

                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-all ${
                          isActive
                            ? "scale-125 bg-slate"
                            : "bg-taupe/40 group-hover:bg-slate/60"
                        }`}
                      />
                    </button>
                  );
                })}
              </nav>

              {/* Subtle Architectural Mark Card */}
              <div className="mt-8 hidden items-center justify-between rounded-2xl border border-sage/75 bg-sage/25 px-5 py-4 lg:flex">
                <div className="flex flex-wrap gap-1.5">
                  {["Finance", "Governance", "Risk", "Partnerships"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate/20 bg-canvas/85 px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.18em] text-slate"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <GinkgoMotif className="h-9 w-9 shrink-0 text-slate/40" />
              </div>
            </div>
          </aside>

          {/* Right Multi-Surface Editorial Narrative Cards */}
          <div className="space-y-8 lg:col-span-8">
            {/* Chapter 01: Field Realities */}
            <motion.article
              id={CHAPTERS[0].id}
              ref={(el) => {
                chapterRefs.current[0] = el;
              }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="scroll-mt-28 rounded-2xl border border-taupe/50 bg-cream/45 p-7 sm:p-9"
            >
              <div className="flex items-center justify-between border-b border-taupe/35 pb-4">
                <span className="text-[0.62rem] uppercase tracking-[0.26em] text-slate">
                  01 · Field Realities
                </span>
                <span className="h-2 w-2 rounded-full bg-taupe/70" />
              </div>

              <p className="mt-6 text-base leading-8 text-charcoal/85 sm:text-[1.03rem]">
                Over the years, my work has engaged me in both routine and emergency operations,
                taking me into environments with various demands; progressing humanitarian
                emergencies, fast paced logistical demands, poor infrastructure, limited financial
                capacity and the responsibility is significant. I have seen how the strength,
                flexibility, adaptability and easy use of an organization&apos;s systems directly
                shapes its impact.
              </p>

              <p className="mt-6 border-l-2 border-slate pl-4 font-display text-2xl italic leading-snug text-charcoal">
                These experiences have shaped how I approach my work today.
              </p>
            </motion.article>

            {/* Chapter 02: Financial Leadership & Core Intersection */}
            <motion.article
              id={CHAPTERS[1].id}
              ref={(el) => {
                chapterRefs.current[1] = el;
              }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="scroll-mt-28 space-y-5"
            >
              <div className="rounded-2xl border border-taupe/45 bg-canvas p-7 shadow-[0_14px_38px_rgba(50,50,50,0.04)] sm:p-9">
                <div className="flex items-center justify-between border-b border-taupe/30 pb-4">
                  <span className="text-[0.62rem] uppercase tracking-[0.26em] text-slate">
                    02 · Financial Leadership
                  </span>
                  <span className="h-2 w-2 rounded-full bg-sage" />
                </div>

                <p className="mt-6 text-base leading-8 text-charcoal/85 sm:text-[1.03rem]">
                  Financial systems is a leadership tool for among others, amplifying the core
                  project value. One that brings clarity in uncertainty, strengthens accountability,
                  and enables organizations to make decisions that are both responsible and
                  sustainable. In complex environments, where resources must stretch further and
                  expectations remain high, financial leadership becomes a stabilizing force.
                </p>
              </div>

              {/* Highlighted Sage Intersection Block */}
              <div className="rounded-2xl border border-sage bg-sage/35 p-7 sm:p-9">
                <p className="text-base leading-8 text-charcoal sm:text-[1.05rem]">
                  <strong>
                    My work sits at the intersection of finance, governance, risk, and partnerships.
                    I support organizations in building systems that are not only compliant, but
                    functional. Systems that connect funding to outcomes. Systems that allow teams
                    to operate with confidence. Systems that do not rely on individuals to hold
                    them together, but are structured to endure.
                  </strong>
                </p>
              </div>
            </motion.article>

            {/* Chapter 03: Operations Under Pressure & Program Lifecycle */}
            <motion.article
              id={CHAPTERS[2].id}
              ref={(el) => {
                chapterRefs.current[2] = el;
              }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="scroll-mt-28 rounded-2xl border border-blush/75 bg-blush/20 p-7 sm:p-9"
            >
              <div className="flex items-center justify-between border-b border-blush/55 pb-4">
                <span className="text-[0.62rem] uppercase tracking-[0.26em] text-slate">
                  03 · Structure & Program Lifecycle
                </span>
                <span className="h-2 w-2 rounded-full bg-blush" />
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-taupe/40 bg-canvas/85 p-6">
                  <p className="text-[0.97rem] leading-7 text-charcoal/85">
                    A significant part of my experience has been in setting up and strengthening
                    operations in high-pressure contexts. These moments have reinforced a critical
                    lesson. Speed is often prioritized, but structure determines sustainability. The
                    organizations that succeed over time are those that embed clarity,
                    accountability, and risk awareness from the very beginning.
                  </p>
                </div>

                <div className="rounded-xl border border-taupe/40 bg-canvas/85 p-6">
                  <p className="text-[0.97rem] leading-7 text-charcoal/85">
                    <em>
                      <strong>
                        I have worked across diverse contexts and geographies, supporting
                        organizations through the full program lifecycle. From proposal development
                        and operational start-up, to financial oversight, risk management,
                        consortium coordination, and audit readiness.
                      </strong>
                    </em>{" "}
                    This breadth of experience has given me a holistic perspective, allowing me to
                    see not only individual functions, but how they connect to shape overall
                    performance.
                  </p>
                </div>
              </div>
            </motion.article>

            {/* Chapter 04: Enabling People, Pay It Forward & Closing Objective */}
            <motion.article
              id={CHAPTERS[3].id}
              ref={(el) => {
                chapterRefs.current[3] = el;
              }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="scroll-mt-28 space-y-6"
            >
              <div className="rounded-2xl border border-taupe/50 bg-canvas p-7 sm:p-9">
                <div className="flex items-center justify-between border-b border-taupe/30 pb-4">
                  <span className="text-[0.62rem] uppercase tracking-[0.26em] text-slate">
                    04 · People & Stewardship
                  </span>
                  <span className="h-2 w-2 rounded-full bg-slate" />
                </div>

                <p className="mt-6 text-base leading-8 text-charcoal/85 sm:text-[1.03rem]">
                  At the core of my work is a commitment to strengthening systems in a way that
                  enables both people and organizations to thrive. I believe that strong systems do
                  not limit teams. They empower them. They create the structure needed for better
                  decision-making, clearer accountability, and more meaningful impact.
                </p>

                {/* Guiding Principle Editorial Divider */}
                <div className="my-7 rounded-xl border border-taupe/55 bg-cream/65 px-6 py-5">
                  <p className="font-display text-2xl italic leading-snug text-charcoal sm:text-[1.65rem]">
                    This is guided by a principle that continues to shape my approach. Pay It
                    Forward.
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <p className="text-[0.97rem] leading-7 text-charcoal/85">
                    Experience becomes valuable when it is translated into systems, structures, and
                    knowledge that outlast individual roles. Whether through advisory work,
                    capacity building, or collaboration, my focus is on contributing to
                    organizations in a way that leaves them stronger, more resilient, and better
                    prepared for the future.
                  </p>
                  <p className="text-[0.97rem] leading-7 text-charcoal/85">
                    Today, I work with organizations and leadership teams seeking to strengthen
                    financial stewardship, build effective governance structures, manage risk
                    intelligently, and navigate complex funding and partnership environments.
                  </p>
                </div>
              </div>

              {/* Crisp Highlighted Closing Manifesto Box */}
              <div className="rounded-2xl border border-taupe/65 bg-cream/75 p-7 sm:p-9">
                <p className="text-sm uppercase tracking-[0.2em] text-slate sm:text-[0.82rem]">
                  The work is often complex. The environments are often demanding.
                  <br />
                  But the objective remains clear.
                </p>
                <p className="mt-4 font-display text-2xl italic leading-snug text-charcoal sm:text-[1.85rem]">
                  To build systems that sustain impact, protect trust, and enable organizations to
                  deliver with clarity, confidence, and accountability.
                </p>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
