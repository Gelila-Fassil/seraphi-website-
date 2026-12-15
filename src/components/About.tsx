import Image from "next/image";
import Link from "next/link";
import { AboutLenses, PracticeStage } from "@/components/AboutInteractive";
import { GinkgoMotif } from "@/components/BrandMark";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <>
      {/* 1. Bright Editorial Hero: Description Left + Single Photo Right */}
      <section className="relative overflow-hidden border-b border-taupe/40 bg-canvas pb-20 pt-8 md:pb-28 md:pt-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-blush/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 bottom-10 h-96 w-96 rounded-full bg-sage/35 blur-3xl"
        />
        <GinkgoMotif className="pointer-events-none absolute left-1/2 top-16 hidden w-52 -translate-x-1/2 rotate-12 text-taupe/20 lg:block" />

        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-10 pt-2 lg:grid-cols-12 lg:gap-12">
            {/* Left Side: Headline & Concise Description */}
            <Reveal className="lg:col-span-6">
              <span className="inline-block border border-blush bg-blush/35 px-3.5 py-1 text-[0.64rem] uppercase tracking-[0.26em] text-charcoal">
                Leadership · Governance · Systems
              </span>

              <h1 className="mt-5 font-display text-[2.15rem] leading-[1.08] text-charcoal sm:text-[2.6rem] lg:text-[3.2rem]">
                Turning lived experience into{" "}
                <span className="italic text-taupe">structures that last.</span>
              </h1>

              <p className="mt-5 max-w-md text-base leading-7 text-charcoal/85">
                Over a decade building clear financial and operational systems across Kenya,
                Uganda, and Somalia.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="bg-charcoal px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.2em] text-cream transition-colors hover:bg-slate"
                >
                  Work together →
                </Link>
                <Link
                  href="/services"
                  className="border border-taupe bg-cream/65 px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-cream"
                >
                  View services
                </Link>
              </div>
            </Reveal>

            {/* Right Side: Single Eye-Catching Photo */}
            <Reveal delay={90} className="lg:col-span-6">
              <div className="rounded-t-[15rem] rounded-b-xl border border-blush/80 bg-blush/30 p-3 pb-4 sm:p-4 sm:pb-5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[14rem] rounded-b-lg bg-cream shadow-[0_20px_50px_rgba(50,50,50,0.1)]">
                  <Image
                    src="/welcome/practice.jpg"
                    alt="Teams collaborating around a shared planning table"
                    fill
                    priority
                    sizes="(min-width: 1024px) 46vw, 92vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between px-2 text-[0.66rem] uppercase tracking-[0.24em] text-charcoal/80">
                  <span>10+ Years Practice</span>
                  <span className="text-slate">Kenya · Uganda · Somalia</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. About Me Section (with Seraphia's Portrait) */}
      <section className="bg-cream/35 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Seraphia's Picture */}
            <Reveal className="lg:col-span-5">
              <div className="rounded-[2.25rem] border border-taupe/60 bg-canvas p-4 sm:p-5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.6rem] bg-cream">
                  <Image
                    src="/about/IMG_3471-2-scaled.jpg"
                    alt="Seraphia Kitema"
                    fill
                    sizes="(min-width: 1024px) 38vw, 92vw"
                    className="object-cover object-[center_18%]"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between px-1 text-[0.65rem] uppercase tracking-[0.24em] text-charcoal/75">
                  <span>Seraphia Kitema</span>
                  <span className="text-taupe">Pay it forward</span>
                </div>
              </div>
            </Reveal>

            {/* About Me Bio & Practice Metadata */}
            <Reveal delay={80} className="lg:col-span-7">
              <h2 className="font-display text-4xl italic text-charcoal sm:text-5xl">
                About me
              </h2>
              <div className="gold-rule mt-6" />

              <p className="mt-8 font-display text-2xl leading-[1.32] text-charcoal sm:text-3xl">
                I am a self-driven individual who values clarity, perspective, purpose and the
                pursuit of meaningful impact.
              </p>

              <div className="mt-6 space-y-5 text-base leading-8 text-charcoal/80">
                <p>
                  I take a deliberate approach to understanding systems, challenging assumptions,
                  and shaping solutions that are necessary, effective and sustainable.
                </p>
                <p>
                  I believe that value is not only created, it is extended. The principle of{" "}
                  <em>paying it forward</em> underpins how I think, engage, and contribute: building
                  work that strengthens others, informs better decisions, and leaves a lasting
                  foundation beyond the immediate outcome.
                </p>
                <p>
                  My dad was a community development champion. For nearly two (2) decades, he led
                  various entities that worked with vast local communities to among others, boost
                  resilient livelihoods. From my teenage years, I felt that I was doing my part to
                  contribute within the community through registered entities such as the Kenya
                  Redcross Society as a volunteer between 2002 &amp; 2004, the Rotaract Club of
                  Machakos between 2004 to 2005 and others such as Friends of projects Kenya between
                  2021 &amp; 2022 and annual community service through a family group.
                </p>
                <p>
                  While on personal time, I enjoy late mornings, appreciate quiet time, enjoy
                  salads, occasionally watch the World Rally Championship (WRC) with fans,
                  travelling and recently, hiking.
                </p>
              </div>

              <dl className="mt-9 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-taupe/55 bg-canvas p-4">
                  <dt className="text-[0.6rem] uppercase tracking-[0.24em] text-taupe">
                    Core Focus
                  </dt>
                  <dd className="mt-1.5 text-sm leading-6 text-charcoal/85">
                    Finance, governance, risk & partnerships
                  </dd>
                </div>
                <div className="rounded-xl border border-sage bg-sage/40 p-4">
                  <dt className="text-[0.6rem] uppercase tracking-[0.24em] text-slate">
                    Method
                  </dt>
                  <dd className="mt-1.5 text-sm leading-6 text-charcoal/85">
                    Diagnosis & durable design
                  </dd>
                </div>
                <div className="rounded-xl border border-blush/75 bg-blush/30 p-4">
                  <dt className="text-[0.6rem] uppercase tracking-[0.24em] text-slate">
                    Standard
                  </dt>
                  <dd className="mt-1.5 text-sm leading-6 text-charcoal/85">
                    Built for operational scrutiny
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Full Older-Site Story */}
      <section className="border-y border-taupe/40 bg-canvas py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal>
            <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate">
              The work, in practice
            </p>
            <h2 className="mt-3 font-display text-4xl italic text-charcoal sm:text-5xl">
              Experience translated into systems that endure.
            </h2>
          </Reveal>

          <Reveal delay={80} className="mt-10 space-y-6 text-base leading-8 text-charcoal/80">
            <p>
              Over the years, my work has engaged me in both routine and emergency operations,
              taking me into environments with various demands; progressing humanitarian emergencies,
              fast paced logistical demands, poor infrastructure, limited financial capacity and the
              responsibility is significant. I have seen how the strength, flexibility, adaptability
              and easy use of an organization&apos;s systems directly shapes its impact.
            </p>
            <p>These experiences have shaped how I approach my work today.</p>
            <p>
              Financial systems is a leadership tool for among others, amplifying the core project
              value. One that brings clarity in uncertainty, strengthens accountability, and enables
              organizations to make decisions that are both responsible and sustainable. In complex
              environments, where resources must stretch further and expectations remain high,
              financial leadership becomes a stabilizing force.
            </p>
            <p>
              <strong>
                My work sits at the intersection of finance, governance, risk, and partnerships. I
                support organizations in building systems that are not only compliant, but
                functional. Systems that connect funding to outcomes. Systems that allow teams to
                operate with confidence. Systems that do not rely on individuals to hold them
                together, but are structured to endure.
              </strong>
            </p>
            <p>
              A significant part of my experience has been in setting up and strengthening operations
              in high-pressure contexts. These moments have reinforced a critical lesson. Speed is
              often prioritized, but structure determines sustainability. The organizations that
              succeed over time are those that embed clarity, accountability, and risk awareness
              from the very beginning.
            </p>
            <p>
              <em>
                <strong>
                  I have worked across diverse contexts and geographies, supporting organizations
                  through the full program lifecycle. From proposal development and operational
                  start-up, to financial oversight, risk management, consortium coordination, and
                  audit readiness.
                </strong>
              </em>{" "}
              This breadth of experience has given me a holistic perspective, allowing me to see not
              only individual functions, but how they connect to shape overall performance.
            </p>
            <p>
              At the core of my work is a commitment to strengthening systems in a way that enables
              both people and organizations to thrive. I believe that strong systems do not limit
              teams. They empower them. They create the structure needed for better decision-making,
              clearer accountability, and more meaningful impact.
            </p>
            <p>
              This is guided by a principle that continues to shape my approach. Pay It Forward.
            </p>
            <p>
              Experience becomes valuable when it is translated into systems, structures, and
              knowledge that outlast individual roles. Whether through advisory work, capacity
              building, or collaboration, my focus is on contributing to organizations in a way that
              leaves them stronger, more resilient, and better prepared for the future.
            </p>
            <p>
              Today, I work with organizations and leadership teams seeking to strengthen financial
              stewardship, build effective governance structures, manage risk intelligently, and
              navigate complex funding and partnership environments.
            </p>
            <p>
              The work is often complex. The environments are often demanding.
              <br />
              But the objective remains clear.
            </p>
            <p className="font-display text-2xl italic text-charcoal">
              To build systems that sustain impact, protect trust, and enable organizations to
              deliver with clarity, confidence, and accountability.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. Next-Step Feature Banner Card (Slate #3c4442 from brand palette) */}
      <section className="border-t border-taupe/35 bg-canvas py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] bg-slate px-7 py-12 shadow-[0_24px_60px_rgba(50,50,50,0.12)] sm:px-12 sm:py-14 lg:px-16 lg:py-16">
              {/* Subtle architectural ring arcs on the right */}
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-44 -right-20 h-[34rem] w-[34rem] rounded-full border-[30px] border-cream/[0.045]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-24 right-16 h-[22rem] w-[22rem] rounded-full border border-cream/[0.06]"
              />

              <div className="relative grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.26em] text-cream/75">
                    Next step
                  </p>
                  <h2 className="mt-4 font-display text-4xl leading-[1.06] text-cream sm:text-5xl lg:text-[3.1rem]">
                    Explore the services
                    <span className="mt-1 block italic text-sage">
                      or start a conversation.
                    </span>
                  </h2>
                </div>

                <div className="lg:col-span-6 lg:pl-8">
                  <p className="max-w-md text-sm leading-7 text-cream/80 sm:text-[0.95rem]">
                    Review our advisory services, examine field work across East Africa, or reach
                    out directly to talk through what your organisation needs.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href="/services"
                      className="rounded-[2px] bg-taupe px-6 py-3.5 text-sm font-medium text-charcoal transition-colors hover:bg-cream"
                    >
                      My Services →
                    </Link>
                    <Link
                      href="/contact"
                      className="rounded-[2px] border border-cream/35 px-6 py-3.5 text-sm font-medium text-cream transition-colors hover:border-cream/70 hover:bg-cream/10"
                    >
                      Let’s talk →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Interactive Expanding 3-Pillar Values Accordion */}
      <AboutLenses />

      {/* 6. Bright Interactive Practice Stage & Geometric Diagrams */}
      <PracticeStage />
    </>
  );
}
