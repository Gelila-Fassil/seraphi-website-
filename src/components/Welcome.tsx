import Image from "next/image";
import { GinkgoMotif } from "@/components/BrandMark";
import FlipCard from "@/components/FlipCard";
import { Reveal } from "@/components/Reveal";
import { marquee } from "@/lib/content";

const cards = [
  {
    title: "Systems",
    kicker: "The realisation",
    image: "/welcome/structure.jpg",
    alt: "A glass tower, its floors stacked in a clear vertical structure",
    line: "Vision holds when the structure behind it does.",
    body: "The success of an organisation is not only determined by the strength of its vision, but by the strength of the systems that support it.",
  },
  {
    title: "Clarity",
    kicker: "Under pressure",
    image: "/welcome/clarity.jpg",
    alt: "Hands marking a plan on a desk between open laptops",
    line: "Effort starts the work. Structure keeps it.",
    body: "When programmes must scale, funding must be managed, and decisions must be made in real time, impact is sustained by clarity and sound judgement.",
  },
  {
    title: "Practice",
    kicker: "The work",
    image: "/welcome/practice.jpg",
    alt: "People working together around a shared table",
    line: "Practical tools, not abstract ideas.",
    body: "Insights from project management where financial leadership, governance, risk, compliance, and partnership building meet.",
  },
] as const;

export function Welcome() {
  const line = [...marquee, ...marquee];

  return (
    <>
      <div className="marquee overflow-hidden border-y border-taupe/40 bg-pale-gold text-charcoal">
        <div className="marquee-track py-4">
          {line.map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center">
              <span className="px-6 font-display text-2xl italic">{item}</span>
              <span className="text-charcoal/60" aria-hidden>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      <section id="welcome" className="relative overflow-hidden bg-canvas">
        <div className="mx-auto max-w-6xl px-5 pt-20 pb-24 md:px-8 md:pt-28">
          {/* Masthead Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-taupe/45 py-3 text-[0.65rem] uppercase tracking-[0.26em] text-charcoal/70">
            <span>01 / Welcome</span>
            <span>Financial Leadership · Governance · Risk · Compliance · Partnerships</span>
          </div>

          {/* Oversized Editorial Intro */}
          <div className="mt-12 grid items-end gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <h2 className="font-display text-5xl leading-[1.02] text-charcoal sm:text-6xl lg:text-[4.25rem]">
                Welcome to{" "}
                <span className="italic text-taupe">thinking differently</span>{" "}
                and building better.
              </h2>
            </Reveal>
            <Reveal delay={90} className="lg:col-span-4">
              <p className="text-base leading-7 text-charcoal/75">
                A space shaped in complex, high-pressure environments — for leaders and organisations
                who want results that last.
              </p>
              <a
                href="#principle"
                className="mt-6 inline-flex items-center gap-3 bg-slate px-5 py-3 text-[0.7rem] uppercase tracking-[0.2em] text-cream transition-colors hover:bg-charcoal"
              >
                <span>The guiding principle</span>
                <span aria-hidden>↓</span>
              </a>
            </Reveal>
          </div>

          {/* Asymmetric Bento Spread */}
          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            {/* Left Framed Photo */}
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-taupe/50 bg-cream p-4 sm:p-5">
                <div className="relative min-h-[26rem] flex-1 overflow-hidden rounded-lg sm:min-h-[32rem]">
                  <Image
                    src="/welcome/systems.jpg"
                    alt="An ordered corridor of glass rooms, a picture of structure"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between pt-4 text-[0.65rem] uppercase tracking-[0.24em] text-charcoal/70">
                  <span>Structure & Stewardship</span>
                  <span>01</span>
                </div>
              </div>
            </Reveal>

            {/* Right 2-Row Editorial Bento */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <Reveal delay={80}>
                <div className="relative overflow-hidden rounded-xl bg-slate p-8 text-cream md:p-10">
                  <GinkgoMotif className="pointer-events-none absolute -bottom-8 -right-6 w-52 -rotate-12 text-taupe/15" />
                  <p className="text-[0.68rem] uppercase tracking-[0.26em] text-pale-gold">
                    Why this space exists
                  </p>
                  <p className="relative mt-4 font-display text-3xl leading-[1.22] italic md:text-[2.2rem]">
                    Impact is not sustained by effort alone. It is sustained by clarity, structure,
                    and the ability to decide under pressure.
                  </p>
                  <div className="mt-6 h-px w-16 bg-taupe/60" />
                  <p className="relative mt-5 max-w-xl text-sm leading-7 text-cream/80 sm:text-base">
                    This is the work I am deeply committed to: systems that let organisations
                    operate, scale, and remain accountable.
                  </p>
                </div>
              </Reveal>

              <div className="grid flex-1 gap-6 sm:grid-cols-2">
                <Reveal delay={130} className="flex">
                  <article className="flex flex-col justify-between rounded-xl border border-sage bg-sage/45 p-6 md:p-7">
                    <div>
                      <p className="text-[0.65rem] uppercase tracking-[0.26em] text-slate">
                        The practice
                      </p>
                      <h3 className="mt-3 font-display text-3xl text-charcoal">
                        Real-world tools
                      </h3>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-charcoal/85">
                      Ideas from project management at the intersection of financial leadership,
                      governance, risk, compliance, and partnership building — not as theory, but as
                      tools that shape how work actually happens.
                    </p>
                  </article>
                </Reveal>

                <Reveal delay={170} className="flex">
                  <article className="flex flex-col justify-between rounded-xl border border-taupe/55 bg-cream p-6 md:p-7">
                    <div>
                      <p className="text-[0.65rem] uppercase tracking-[0.26em] text-charcoal/70">
                        Who it serves
                      </p>
                      <h3 className="mt-3 font-display text-3xl text-charcoal">
                        Built for impact
                      </h3>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-charcoal/85">
                      For change makers, leaders, practitioners, and organisations navigating
                      complexity — people focused on results, and on the structures that make those
                      results sustainable.
                    </p>
                  </article>
                </Reveal>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Gallery Strip for Interactive Cards */}
        <div className="border-t border-taupe/40 bg-sage/25 py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="text-[0.72rem] uppercase tracking-[0.28em] text-slate">
                    Three ways in
                  </p>
                  <h3 className="mt-3 font-display text-4xl italic text-charcoal md:text-5xl">
                    Turn a card
                  </h3>
                </div>
                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <span className="border border-taupe/65 bg-canvas px-3 py-1 text-[0.64rem] uppercase tracking-[0.22em] text-charcoal">
                    Click or drag · 03 cards
                  </span>
                  <p className="max-w-xs text-sm leading-6 text-charcoal/75 sm:text-right">
                    The other side holds the idea behind each picture.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="mt-12 grid justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((card, index) => (
                <Reveal key={card.title} delay={index * 90}>
                  <FlipCard
                    ariaLabel={`${card.title}. Flip for the idea behind it.`}
                    width={340}
                    height={460}
                    radius={20}
                    background="#323232"
                    color="#efe4d5"
                    shadowColor="#323232"
                    shadowOpacity={0.22}
                    tiltMax={8}
                    glareOpacity={0.16}
                    hoverScale={1.02}
                    front={
                      <div className="relative h-full w-full">
                        <Image
                          src={card.image}
                          alt={card.alt}
                          fill
                          sizes="340px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/10" />
                        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                          <span className="text-[0.68rem] uppercase tracking-[0.24em] text-cream">
                            0{index + 1}
                          </span>
                          <span className="rounded-full border border-cream/45 bg-charcoal/35 px-3 py-1 text-[0.62rem] uppercase tracking-[0.18em] text-cream">
                            Flip ↻
                          </span>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 p-6">
                          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-pale-gold">
                            {card.kicker}
                          </p>
                          <h4 className="mt-2 font-display text-5xl italic text-cream">
                            {card.title}
                          </h4>
                          <p className="mt-3 max-w-[16rem] text-sm leading-6 text-cream/85">
                            {card.line}
                          </p>
                        </div>
                      </div>
                    }
                    back={
                      <div className="relative flex h-full flex-col justify-between overflow-hidden bg-slate p-7">
                        <div className="pointer-events-none absolute inset-3 rounded-[14px] border border-taupe/35" />
                        <GinkgoMotif className="pointer-events-none absolute -bottom-6 -right-6 w-40 -rotate-12 text-taupe/12" />
                        <div className="relative">
                          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-taupe">
                            0{index + 1} — {card.title}
                          </p>
                          <div className="mt-5 h-px w-12 bg-pale-gold" />
                        </div>
                        <p className="relative font-display text-[1.8rem] leading-snug italic text-cream">
                          {card.body}
                        </p>
                        <p className="relative text-[0.62rem] uppercase tracking-[0.2em] text-taupe">
                          Turn back ↺
                        </p>
                      </div>
                    }
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
