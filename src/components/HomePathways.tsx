import Link from "next/link";
import { BackgroundCubesGrid } from "@/components/BackgroundCubesGrid";
import { Monogram } from "@/components/BrandMark";
import { Reveal } from "@/components/Reveal";

const destinations = [
  {
    number: "01",
    title: "About",
    href: "/about",
    summary: "Philosophy, values, and the deliberate approach behind resilient systems.",
    cta: "Read approach",
  },
  {
    number: "02",
    title: "Services",
    href: "/services",
    summary: "Financial systems, governance, risk, compliance, and donor stewardship.",
    cta: "View services",
  },
  {
    number: "03",
    title: "Projects",
    href: "/projects",
    summary: "Field start-ups, close-outs, and consortium finance in Kenya, Uganda, and Somalia.",
    cta: "Explore work",
  },
  {
    number: "04",
    title: "Referrals",
    href: "/referrals",
    summary: "Partners, memberships, and professional endorsements from collaborative work.",
    cta: "See networks",
  },
] as const;

export function HomePathways() {
  return (
    <section
      id="explore"
      className="relative overflow-hidden border-t border-taupe/40 bg-canvas py-24 md:py-32"
    >
      {/* Interactive 3D Isometric Cubes Background */}
      <BackgroundCubesGrid />

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        {/* Simple Editorial Header */}
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-taupe/40 pb-10">
            <div>
              <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate">
                03 / Explore the practice
              </p>
              <h2 className="mt-3 font-display text-5xl italic text-charcoal md:text-6xl">
                Where the work lives
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-charcoal/75 sm:text-base">
              Four dedicated spaces — from philosophy and services to field delivery and networks.
            </p>
          </div>
        </Reveal>

        {/* Simple Architectural Cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((item, index) => (
            <Reveal key={item.href} delay={index * 60}>
              <Link
                href={item.href}
                className="group flex h-full flex-col justify-between rounded-xl border border-taupe/50 bg-canvas/95 p-6 transition duration-300 hover:-translate-y-1 hover:border-slate hover:bg-slate hover:text-cream"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[0.66rem] uppercase tracking-[0.24em] text-taupe group-hover:text-pale-gold">
                      {item.number}
                    </span>
                    <span
                      className="text-taupe transition-transform duration-300 group-hover:translate-x-1 group-hover:text-pale-gold"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl text-charcoal transition-colors group-hover:text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-charcoal/75 group-hover:text-cream/85">
                    {item.summary}
                  </p>
                </div>
                <span className="mt-8 inline-flex w-fit border-b border-taupe/70 pb-1 text-[0.68rem] uppercase tracking-[0.2em] text-charcoal group-hover:border-pale-gold group-hover:text-pale-gold">
                  {item.cta}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Clean Closing Invitation */}
        <Reveal delay={140}>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-xl border border-taupe/55 bg-cream p-7 md:flex-row md:items-center md:p-9">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
              <div className="border-b border-taupe/40 pb-4 sm:border-r sm:border-b-0 sm:pr-7 sm:pb-0">
                <Monogram variant="stacked" tone="light" />
              </div>
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate">
                  A conversation
                </p>
                <h3 className="mt-1.5 font-display text-3xl italic text-charcoal md:text-4xl">
                  Ready to build stronger systems?
                </h3>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 bg-charcoal px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.2em] text-cream transition-colors hover:bg-slate"
            >
              <span>Let’s work together</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
