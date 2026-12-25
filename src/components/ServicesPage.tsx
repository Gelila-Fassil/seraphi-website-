"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Competencies } from "@/components/Competencies";
import { Reveal } from "@/components/Reveal";
import { email, services } from "@/lib/content";

function PracticeIcon({ id }: { id: (typeof services)[number]["id"] }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-4 w-4",
    "aria-hidden": true,
  };

  switch (id) {
    case "financial-systems":
      return (
        <svg {...common}>
          <path d="M4 19h16" />
          <path d="M7 15v-4" />
          <path d="M12 15V7" />
          <path d="M17 15v-6" />
        </svg>
      );
    case "partnership-governance":
      return (
        <svg {...common}>
          <circle cx="7" cy="8" r="2.5" />
          <circle cx="17" cy="8" r="2.5" />
          <circle cx="12" cy="17" r="2.5" />
          <path d="M9.2 9.2 14.8 9.2M8.4 10.2l2.4 4.6M15.6 10.2l-2.4 4.6" />
        </svg>
      );
    case "risk-management":
      return (
        <svg {...common}>
          <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
          <path d="m9.5 12 1.8 1.8 3.5-3.8" />
        </svg>
      );
    case "policy-governance":
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="16" rx="2" />
          <path d="M9 9h6M9 13h6M9 17h4" />
        </svg>
      );
    case "compliance-systems":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="m9 12.2 2 2 4-4.2" />
        </svg>
      );
    case "donor-management":
      return (
        <svg {...common}>
          <path d="M7 20h10" />
          <path d="M12 20v-7" />
          <path d="M12 13c0-4 3-7 7-7 0 4-3 7-7 7Z" />
          <path d="M12 15c0-3.5-2.5-6-6-6 0 3.5 2.5 6 6 6Z" />
        </svg>
      );
  }
}

const steps = [
  {
    n: "01",
    title: "Listen",
    subtitle: "Context & governance mapping",
    text: "Begin with how the office decides, reports, and answers to the people it is accountable to.",
    outcome: "Clear baseline of authority, reporting lines, and accountability.",
  },
  {
    n: "02",
    title: "Name the pressure",
    subtitle: "Friction & exposure diagnosis",
    text: "Read what can interrupt delivery before the organisation is forced to decide in real time.",
    outcome: "Early visibility into cash flow, compliance, and delivery risks.",
  },
  {
    n: "03",
    title: "Design the system",
    subtitle: "Policy, controls & standards",
    text: "Policy, controls, and coordination written for the pace and the scrutiny the work will face.",
    outcome: "Practical procedures built for real teams under scrutiny.",
  },
  {
    n: "04",
    title: "Leave it standing",
    subtitle: "Stewardship & audit readiness",
    text: "A structure the team can keep using, strong enough for the next decision and the next audit.",
    outcome: "Durable team ownership beyond the advisory engagement.",
  },
] as const;

export function ServicesPage() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [draftNote, setDraftNote] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace("#", "");
      const index = services.findIndex((service) => service.id === id);
      if (index >= 0) setActive(index);
    };
    const timer = window.setTimeout(syncFromHash, 0);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  function select(index: number) {
    setActive(index);
    const id = services[index]?.id;
    if (id) window.history.replaceState(null, "", `#${id}`);
  }

  function handleClosingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const sender = inquiryEmail.trim();
    if (!sender) {
      router.push("/contact");
      return;
    }
    const subject = encodeURIComponent("Advisory Inquiry — Seraphia Kitema");
    const body = encodeURIComponent(
      `Hello Seraphia,\n\nI would like to discuss support around ${services[active].title}.\n\nReply-to: ${sender}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setDraftNote(true);
  }

  return (
    <>
      {/* Bright Split Editorial Hero + Interactive Practice Spotlight */}
      <section className="border-b border-taupe/40 bg-canvas pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Side: Headline, Description, Actions & Practice Quick-Jump */}
            <Reveal className="lg:col-span-6">
              <span className="inline-block border border-taupe/60 bg-cream/65 px-3.5 py-1 text-[0.64rem] uppercase tracking-[0.26em] text-slate">
                My Services
              </span>

              <h1 className="mt-5 font-display text-[2.35rem] leading-[1.06] text-charcoal sm:text-5xl lg:text-[3.3rem]">
                Practices built for{" "}
                <span className="italic text-taupe">
                  scrutiny, scale, and the next decision.
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-7 text-charcoal/80">
                Practical financial, governance, risk, and compliance structures built to hold when
                programmes move quickly and the record has to stand.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="bg-slate px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.2em] text-cream transition-colors hover:bg-charcoal"
                >
                  Work together →
                </Link>
                <a
                  href="#practices-explorer"
                  className="border border-taupe bg-cream/70 px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-cream"
                >
                  Explore 06 practices ↓
                </a>
              </div>

              {/* Interactive Quick-Jump Links */}
              <div className="mt-8 border-t border-taupe/35 pt-6">
                <p className="text-[0.62rem] uppercase tracking-[0.26em] text-slate">
                  Quick jump to a practice
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {services.map((service, index) => {
                    const isActive = active === index;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          select(index);
                          document
                            .getElementById("practices-explorer")
                            ?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }}
                        className={`rounded-sm border px-3.5 py-1.5 text-[0.68rem] tracking-wide transition-colors ${
                          isActive
                            ? "border-slate bg-slate font-medium text-cream"
                            : "border-taupe/50 bg-cream/40 text-charcoal/80 hover:border-taupe hover:bg-cream"
                        }`}
                      >
                        <span
                          className={`mr-1.5 ${
                            isActive ? "text-taupe" : "text-taupe/80"
                          }`}
                        >
                          0{index + 1}
                        </span>
                        {service.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Right Side: Tailored Cream + Slate Framed Showcase */}
            <Reveal delay={90} className="lg:col-span-6">
              <div className="rounded-2xl border border-taupe/55 bg-cream/55 p-3.5 sm:p-5">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-taupe/40 bg-canvas">
                  <Image
                    src="/welcome/structure.jpg"
                    alt="Architectural structure representing durable organisational systems"
                    fill
                    priority
                    sizes="(min-width: 1024px) 46vw, 92vw"
                    className="object-cover"
                  />
                </div>

                <div className="mt-3.5 grid gap-3 sm:grid-cols-12">
                  {/* Executive Slate Credentials Block */}
                  <div className="flex flex-col justify-between rounded-xl border border-slate bg-slate p-4 text-cream sm:col-span-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-3xl text-cream">10+</span>
                      <span className="text-[0.62rem] uppercase tracking-[0.2em] text-taupe">
                        Years
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-cream/15 pt-2.5 text-[0.64rem] uppercase tracking-[0.18em] text-cream/85">
                      <span>06 Practices</span>
                      <span aria-hidden>·</span>
                      <span>03 Countries</span>
                    </div>
                  </div>

                  {/* Live Synced Practice Spotlight */}
                  <a
                    href="#practices-explorer"
                    className="group flex flex-col justify-between rounded-xl border border-taupe/60 bg-canvas p-4 transition-colors hover:border-slate sm:col-span-7"
                  >
                    <div className="flex items-center justify-between text-[0.6rem] uppercase tracking-[0.24em] text-taupe">
                      <span>Featured Practice · 0{active + 1}</span>
                      <span className="text-slate transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </div>
                    <p className="mt-2 font-display text-2xl italic text-charcoal">
                      {services[active].title}
                    </p>
                    <p className="mt-1 line-clamp-1 text-xs text-charcoal/70">
                      {services[active].focus.slice(0, 3).join(" · ")}
                    </p>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Executive 6-Practice Advisory Grid */}
      <section
        id="practices-explorer"
        className="bg-sage/35 py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-10">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate">
                  Core Practices
                </p>
                <h2 className="mt-3 font-display text-4xl italic text-charcoal sm:text-5xl">
                  Six interconnected disciplines
                </h2>
              </div>
              <Link
                href="/contact"
                className="border-b border-taupe pb-1 text-[0.72rem] uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-slate hover:text-slate"
              >
                Discuss an engagement →
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const selected = active === index;
              const isHovered = hovered === index;

              return (
                <div
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-28 relative p-1.5"
                  onMouseEnter={() => {
                    setHovered(index);
                    setActive(index);
                  }}
                  onMouseLeave={() => setHovered(null)}
                >
                  <AnimatePresence>
                    {isHovered && (
                      <motion.span
                        layoutId="servicePracticeHover"
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: 1,
                          transition: {
                            duration: prefersReducedMotion ? 0 : 0.16,
                          },
                        }}
                        exit={{
                          opacity: 0,
                          transition: {
                            duration: prefersReducedMotion ? 0 : 0.16,
                            delay: prefersReducedMotion ? 0 : 0.12,
                          },
                        }}
                        className="pointer-events-none absolute inset-0 block rounded-2xl bg-taupe/25"
                      />
                    )}
                  </AnimatePresence>

                  <article
                    onClick={() => select(index)}
                    className={`relative z-20 flex h-full cursor-pointer flex-col justify-between rounded-xl border border-t-2 p-7 transition-all duration-300 ${
                      selected
                        ? "border-taupe/70 border-t-slate bg-canvas shadow-[0_18px_42px_rgba(50,50,50,0.07)]"
                        : "border-taupe/45 border-t-taupe bg-cream/45 hover:border-taupe/75 hover:bg-canvas"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors ${
                            selected
                              ? "border-slate bg-slate text-cream"
                              : "border-taupe/55 bg-canvas text-slate"
                          }`}
                        >
                          <PracticeIcon id={service.id} />
                        </span>
                        <span className="font-display text-2xl italic text-taupe">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-3xl italic text-charcoal">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-charcoal/80 sm:text-[0.95rem]">
                        {service.text}
                      </p>
                    </div>

                    <p className="mt-7 border-t border-taupe/30 pt-4 text-[0.64rem] uppercase tracking-[0.18em] text-slate/85">
                      {service.focus.join(" · ")}
                    </p>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Dark Slate Engagement Architecture Section */}
      <section className="border-y border-charcoal bg-slate py-20 text-cream md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-cream/15 pb-10">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.28em] text-taupe">
                  How the work moves
                </p>
                <h2 className="mt-3 max-w-xl font-display text-4xl leading-[1.08] text-cream sm:text-5xl">
                  From the first conversation{" "}
                  <span className="italic text-taupe">to a system that stays.</span>
                </h2>
              </div>

              <div className="flex flex-col items-start gap-2 sm:items-end">
                <span className="text-[0.66rem] uppercase tracking-[0.24em] text-cream/70">
                  Phase {steps[step].n} / 0{steps.length}
                </span>
                <div className="h-[2px] w-40 overflow-hidden bg-cream/15">
                  <div
                    className="h-full bg-taupe transition-all duration-300"
                    style={{ width: `${((step + 1) / steps.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Vertical Stepper Rail */}
            <div className="border-l border-cream/15 lg:col-span-5">
              {steps.map((item, index) => {
                const isSelected = step === index;
                return (
                  <button
                    key={item.n}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setStep(index)}
                    onMouseEnter={() => setStep(index)}
                    onFocus={() => setStep(index)}
                    className="group relative flex w-full items-center gap-5 py-5 pl-6 pr-3 text-left transition-colors focus-visible:outline-none sm:py-6"
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="workPhaseIndicator"
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.25,
                          ease: "easeOut",
                        }}
                        className="absolute bottom-2 left-[-1.5px] top-2 w-[3px] bg-taupe"
                      />
                    )}

                    <span
                      className={`text-xs tracking-[0.22em] transition-colors ${
                        isSelected ? "text-taupe" : "text-cream/40 group-hover:text-cream/70"
                      }`}
                    >
                      {item.n}
                    </span>

                    <div className="min-w-0 flex-1">
                      <span
                        className={`block font-display text-2xl transition-colors sm:text-3xl ${
                          isSelected
                            ? "italic text-cream"
                            : "text-cream/55 group-hover:text-cream/85"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-[0.65rem] uppercase tracking-[0.2em] text-cream/45">
                        {item.subtitle}
                      </span>
                    </div>

                    <span
                      aria-hidden
                      className={`text-sm transition-all duration-300 ${
                        isSelected
                          ? "translate-x-0 text-taupe opacity-100"
                          : "-translate-x-1 text-taupe opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Elevated Light Canvas Dossier Card */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-taupe/55 bg-canvas p-8 text-charcoal shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:p-11">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={steps[step].n}
                    initial={{
                      opacity: prefersReducedMotion ? 1 : 0,
                      y: prefersReducedMotion ? 0 : 8,
                    }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{
                      opacity: prefersReducedMotion ? 1 : 0,
                      y: prefersReducedMotion ? 0 : -8,
                    }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.22,
                    }}
                    className="relative"
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[7rem] leading-none italic text-taupe/35 sm:text-[9rem]"
                    >
                      {steps[step].n}
                    </span>

                    <span className="inline-block border border-taupe/60 bg-cream/70 px-3 py-1 text-[0.62rem] uppercase tracking-[0.24em] text-slate">
                      Phase {steps[step].n} · {steps[step].subtitle}
                    </span>

                    <h3 className="mt-6 font-display text-4xl italic leading-tight text-charcoal sm:text-[2.75rem]">
                      {steps[step].title}
                    </h3>

                    <p className="mt-5 max-w-xl text-base leading-8 text-charcoal/85 sm:text-lg">
                      {steps[step].text}
                    </p>

                    <div className="mt-8 border-t border-taupe/35 pt-6">
                      <p className="text-[0.62rem] uppercase tracking-[0.24em] text-slate">
                        Key outcome
                      </p>
                      <p className="mt-2 text-sm leading-6 text-charcoal/80">
                        {steps[step].outcome}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-taupe/30 pt-5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setStep((prev) => (prev - 1 + steps.length) % steps.length)
                          }
                          className="border border-taupe/55 px-3.5 py-2 text-[0.66rem] uppercase tracking-[0.2em] text-charcoal/80 transition-colors hover:border-slate hover:bg-cream hover:text-charcoal"
                        >
                          ← Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep((prev) => (prev + 1) % steps.length)}
                          className="border border-taupe/55 px-3.5 py-2 text-[0.66rem] uppercase tracking-[0.2em] text-charcoal/80 transition-colors hover:border-slate hover:bg-cream hover:text-charcoal"
                        >
                          Next →
                        </button>
                      </div>

                      <Link
                        href="/contact"
                        className="bg-slate px-5 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-cream transition-colors hover:bg-charcoal"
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

      <Competencies />

      {/* 5. Framed Split-Atmosphere Closing Card (Compact height matching reference) */}
      <section className="bg-canvas py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.25rem] bg-slate text-cream shadow-[0_20px_50px_rgba(50,50,50,0.12)]">
              {/* Right-Half Blended Photography */}
              <div
                aria-hidden
                className="pointer-events-none relative h-52 w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[54%]"
              >
                <Image
                  src="/welcome/clarity.jpg"
                  alt="Focused advisory planning desk"
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3c4442] via-[#3c4442]/35 to-transparent lg:bg-gradient-to-r lg:from-[#3c4442] lg:via-[#3c4442]/65 lg:to-transparent" />
              </div>

              <div className="relative z-10 px-7 pb-9 pt-4 sm:px-12 sm:py-11 lg:w-[58%] lg:px-14 lg:py-12">
                <p className="text-[0.64rem] font-medium uppercase tracking-[0.28em] text-taupe">
                  Begin Here
                </p>

                <h2 className="mt-3 font-display text-3xl leading-[1.06] text-cream sm:text-[2.35rem] lg:text-[2.65rem]">
                  Systems that stand
                  <span className="block italic text-taupe">
                    up under scrutiny.
                  </span>
                </h2>

                <p className="mt-3.5 max-w-md text-sm leading-6 text-cream/80">
                  Practical advisory across finance, governance, risk, and compliance — built for
                  teams ready to move forward.
                </p>

                <form onSubmit={handleClosingSubmit} className="mt-6 max-w-md">
                  <label
                    htmlFor="services-closing-email"
                    className="block text-[0.72rem] tracking-wide text-cream/75"
                  >
                    Your email address
                  </label>
                  <div className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <input
                      id="services-closing-email"
                      type="email"
                      value={inquiryEmail}
                      onChange={(event) => {
                        setInquiryEmail(event.target.value);
                        if (draftNote) setDraftNote(false);
                      }}
                      placeholder="you@organisation.org"
                      className="w-full flex-1 rounded-full border border-cream/30 bg-charcoal/25 px-4 py-2.5 text-sm text-cream placeholder:text-cream/45 focus:border-taupe focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-full bg-taupe px-5 py-2.5 text-xs font-semibold tracking-wide text-charcoal transition-colors hover:bg-cream"
                    >
                      Let’s talk →
                    </button>
                  </div>

                  {draftNote && (
                    <p className="mt-2.5 text-xs text-sage">
                      Opening email draft to {email} — or visit{" "}
                      <Link href="/contact" className="underline hover:text-cream">
                        Contact
                      </Link>
                      .
                    </p>
                  )}
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
