"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { competencies } from "@/lib/content";

type DomainKey = "all" | "risk" | "governance" | "finance";

const DOMAIN_META: Record<string, { key: Exclude<DomainKey, "all">; label: string }> = {
  "Risk Assessment & Mitigation": { key: "risk", label: "Risk & Controls" },
  "Operational Compliance": { key: "risk", label: "Risk & Controls" },
  "Internal Controls": { key: "risk", label: "Risk & Controls" },
  "Audit Management": { key: "finance", label: "Finance & Audit" },
  "Policy Development": { key: "governance", label: "Governance & Policy" },
  "Contract Management": { key: "governance", label: "Governance & Policy" },
  "Partnership Coordination & Governance": { key: "governance", label: "Governance & Policy" },
  "Financial Management": { key: "finance", label: "Finance & Audit" },
  Procurement: { key: "finance", label: "Finance & Audit" },
};

const FILTERS: ReadonlyArray<{ key: DomainKey; label: string; count: string }> = [
  { key: "all", label: "All Capabilities", count: "09" },
  { key: "risk", label: "Risk & Controls", count: "03" },
  { key: "governance", label: "Governance & Policy", count: "03" },
  { key: "finance", label: "Finance & Audit", count: "03" },
];

export function Competencies() {
  const [filter, setFilter] = useState<DomainKey>("all");
  const prefersReducedMotion = useReducedMotion();

  const items = competencies
    .map((item, index) => {
      const domain = DOMAIN_META[item.title] ?? {
        key: "governance" as const,
        label: "Advisory",
      };
      return {
        ...item,
        number: String(index + 1).padStart(2, "0"),
        domainKey: domain.key,
        domainLabel: domain.label,
      };
    })
    .filter((item) => filter === "all" || item.domainKey === filter);

  return (
    <section id="practice" className="border-b border-taupe/40 bg-cream/45 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Executive Filter & Context */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <p className="text-[0.68rem] uppercase tracking-[0.28em] text-taupe">
              Capabilities
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.08] text-charcoal sm:text-5xl">
              Core <span className="italic text-slate">competencies</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-charcoal/80 sm:text-base">
              A proven track record across operational and financial leadership, built over a
              decade in complex, fast-paced environments.
            </p>

            {/* Domain Filter Rail */}
            <div className="mt-8 space-y-1.5" role="tablist" aria-label="Filter capabilities by domain">
              {FILTERS.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.key)}
                    className={`relative flex w-full items-center justify-between rounded-lg border px-4 py-2.5 text-left text-xs uppercase tracking-[0.18em] transition-colors ${
                      active
                        ? "border-slate text-cream"
                        : "border-taupe/45 bg-canvas/70 text-charcoal/75 hover:border-taupe hover:bg-canvas hover:text-charcoal"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="competencyDomainPill"
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.22,
                          ease: "easeOut",
                        }}
                        className="absolute inset-0 rounded-lg bg-slate"
                      />
                    )}
                    <span className="relative z-10 font-medium">{tab.label}</span>
                    <span
                      className={`relative z-10 text-[0.65rem] ${
                        active ? "text-taupe" : "text-taupe"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Compact Scope Credential Card */}
            <div className="mt-8 rounded-xl border border-taupe/55 bg-canvas p-5">
              <p className="text-[0.62rem] uppercase tracking-[0.24em] text-taupe">
                Verified Scope
              </p>
              <p className="mt-2 font-display text-xl italic text-charcoal">
                Annual country & consortium audit oversight (2019–2024)
              </p>
              <p className="mt-2 text-xs leading-6 text-charcoal/75">
                Spanning compliance, procurement bidding, statutory resolution, and policy
                architecture.
              </p>
            </div>
          </div>

          {/* Right Architectural Ledger Sheet */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-taupe/55 bg-canvas shadow-[0_14px_40px_rgba(50,50,50,0.04)]">
              <div className="flex items-center justify-between border-b border-taupe/40 bg-cream/40 px-6 py-4 text-[0.64rem] uppercase tracking-[0.24em] text-slate sm:px-8">
                <span>Capability Ledger</span>
                <span>{String(items.length).padStart(2, "0")} Disciplines</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.ul
                  key={filter}
                  initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: prefersReducedMotion ? 1 : 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                  className="divide-y divide-taupe/35"
                >
                  {items.map((item) => (
                    <li
                      key={item.title}
                      className="grid gap-3 p-6 transition-colors hover:bg-cream/35 sm:px-8 sm:py-7 md:grid-cols-12 md:items-baseline md:gap-8"
                    >
                      <div className="md:col-span-5">
                        <span className="block text-[0.62rem] uppercase tracking-[0.22em] text-taupe">
                          {item.number} · {item.domainLabel}
                        </span>
                        <h3 className="mt-1.5 font-display text-2xl italic leading-snug text-charcoal sm:text-[1.65rem]">
                          {item.title}
                        </h3>
                      </div>

                      <p className="text-sm leading-7 text-charcoal/80 sm:text-[0.95rem] md:col-span-7">
                        {item.text}
                      </p>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
