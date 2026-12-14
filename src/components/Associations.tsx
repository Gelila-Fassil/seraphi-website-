"use client";

import { motion, useReducedMotion } from "motion/react";

function TimeIsNowLogo() {
  return (
    <div className="flex flex-col items-center text-center leading-tight">
      <span className="font-display text-2xl tracking-tight text-charcoal sm:text-[1.65rem]">
        Time Is Now
      </span>
      <span className="font-display text-2xl italic tracking-tight text-slate sm:text-[1.65rem]">
        Africa
      </span>
    </div>
  );
}

function FinanceProfessionalsLogo() {
  return (
    <div className="flex items-center gap-3.5">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="h-11 w-11 shrink-0"
      >
        {/* Rising arrow */}
        <path
          d="M9 17 L21 9 L26 12 L38 5"
          stroke="#bea693"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 4.5 L38.5 4.8 L36.5 11"
          stroke="#bea693"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Three ascending bars */}
        <rect x="8" y="25" width="8" height="17" rx="2" fill="#323232" />
        <rect x="20" y="20" width="8" height="22" rx="2" fill="#363e3b" />
        <rect x="32" y="14" width="8" height="28" rx="2" fill="#323232" />
      </svg>
      <div className="text-left leading-none">
        <span className="block text-sm font-semibold tracking-[0.06em] text-charcoal">
          FINANCE
        </span>
        <span className="mt-1 block text-[0.62rem] font-medium tracking-[0.08em] text-charcoal/75">
          PROFESSIONALS<span className="text-slate font-semibold">KE</span>
        </span>
      </div>
    </div>
  );
}

function IcpakLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg
        viewBox="0 0 64 54"
        fill="none"
        aria-hidden="true"
        className="h-12 w-14 shrink-0"
      >
        {/* Arched globe grid */}
        <path
          d="M16 24 C20 10 44 10 56 24"
          stroke="#bea693"
          strokeWidth="1.8"
        />
        <path
          d="M21 24 C25 14 42 14 51 24"
          stroke="#bea693"
          strokeWidth="1.2"
        />
        <path
          d="M36 12 C34 16 34 20 35 24 M42 13 C41 17 41 20 42 24 M48 16 C48 19 48 21 49 24"
          stroke="#bea693"
          strokeWidth="1.2"
        />
        <path d="M18 19 H53" stroke="#bea693" strokeWidth="1.2" />
        {/* Shield emblem */}
        <path
          d="M15 16 C21 21 23 30 22 39 C20 45 17 48 15 50 C13 48 10 45 8 39 C7 30 9 21 15 16 Z"
          fill="#bea693"
        />
        <path
          d="M12.5 23 H17.5 L16 32 L17.5 41 H12.5 L14 32 Z"
          fill="#323232"
        />
      </svg>
      <div className="text-left leading-none">
        <span className="font-display text-3xl tracking-[0.06em] text-charcoal">
          ICPAK
        </span>
        <span className="mt-1.5 block bg-taupe/45 px-1.5 py-0.5 text-[0.52rem] font-medium tracking-[0.05em] text-charcoal">
          Credibility · Professionalism · Accountability
        </span>
      </div>
    </div>
  );
}

const memberships = [
  {
    name: "Time Is Now Africa",
    render: <TimeIsNowLogo />,
  },
  {
    name: "Finance Professionals KE",
    render: <FinanceProfessionalsLogo />,
  },
  {
    name: "ICPAK — Institute of Certified Public Accountants of Kenya",
    render: <IcpakLogo />,
  },
] as const;

export function Associations() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="associations"
      aria-labelledby="associations-heading"
      className="border-t border-taupe/40 bg-cream/40 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="text-center">
          <p className="text-[0.65rem] uppercase tracking-[0.3em] text-slate">
            Professional Affiliations
          </p>
          <h2
            id="associations-heading"
            className="mt-2 font-display text-3xl italic text-charcoal sm:text-4xl"
          >
            Associations / Memberships
          </h2>
        </div>

        {/* Single-Row Logo Cloud */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 items-center gap-y-8 divide-y divide-taupe/35 sm:grid-cols-3 sm:gap-y-0 sm:divide-x sm:divide-y-0">
          {memberships.map((item, index) => (
            <motion.div
              key={item.name}
              aria-label={item.name}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 12, filter: "blur(6px)" }
              }
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.45,
                delay: reduceMotion ? 0 : index * 0.1,
                ease: "easeOut",
              }}
              className="flex items-center justify-center px-6 pt-8 first:pt-0 sm:py-4 sm:first:pt-4"
            >
              <div className="opacity-85 transition-opacity duration-200 hover:opacity-100">
                {item.render}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
