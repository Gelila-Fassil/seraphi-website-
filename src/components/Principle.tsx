import Image from "next/image";
import Link from "next/link";
import { GinkgoMotif } from "@/components/BrandMark";
import { Reveal } from "@/components/Reveal";

const highlights = [
  { code: "01", label: "Resilient & accountable structures" },
  { code: "02", label: "Experience translated into shared systems" },
  { code: "03", label: "Clarity for future-ready organisations" },
] as const;

export function Principle() {
  return (
    <section
      id="principle"
      className="relative overflow-hidden border-y border-taupe/40 bg-charcoal text-cream"
    >
      {/* Fluid Bronze-Taupe Background Texture */}
      <Image
        src="/principle-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
        aria-hidden
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-charcoal/65 via-charcoal/30 to-charcoal/10"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cream/25 pb-4 text-[0.65rem] uppercase tracking-[0.28em] text-cream/80">
          <span>02 / The Principle</span>
          <span>Philosophy · Pay It Forward</span>
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Statement */}
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-5xl italic leading-[1.02] text-cream sm:text-6xl lg:text-[4.6rem]">
              Pay it forward
            </h2>

            <div className="mt-5 flex items-center gap-5">
              <span className="text-[0.72rem] uppercase tracking-[0.28em] text-cream/90">
                Seraphia Kitema
              </span>
              <span className="h-px w-32 bg-cream/65 sm:w-44" aria-hidden />
            </div>

            <div className="mt-8 max-w-xl space-y-5 text-base leading-7 text-cream/90">
              <p>
                I believe that experience becomes meaningful when it is translated into systems,
                knowledge, and structures that strengthen others. This platform is an extension of
                that belief. A space to share, to reflect, and to contribute to a broader
                conversation on building organisations that are resilient, accountable, sustainable,
                and future-ready.
              </p>
              <p>
                As you explore, I invite you to engage with the ideas, reflect on your own
                experiences, and consider how the systems within your organisation are shaping the
                impact you are working to achieve.
              </p>
              <p className="pt-1 font-medium tracking-wide text-pale-gold">
                You are most welcome here.
              </p>
            </div>
          </Reveal>

          {/* Right Frosted Glass Architectural Card */}
          <Reveal delay={100} className="lg:col-span-5">
            <div className="rounded-xl border border-cream/30 bg-charcoal/40 p-7 backdrop-blur-md md:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.66rem] uppercase tracking-[0.26em] text-pale-gold">
                    Core conviction
                  </p>
                  <p className="mt-2 font-display text-2xl italic leading-snug text-cream md:text-3xl">
                    Structure outlasts effort alone.
                  </p>
                </div>
                <GinkgoMotif className="w-12 shrink-0 text-cream/70" />
              </div>

              <ul className="mt-7 divide-y divide-cream/15 border-y border-cream/15">
                {highlights.map((item) => (
                  <li key={item.code} className="flex items-baseline gap-4 py-3.5">
                    <span className="text-[0.68rem] tracking-[0.2em] text-pale-gold">
                      {item.code}
                    </span>
                    <span className="text-sm text-cream/90">{item.label}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/about"
                className="mt-7 inline-flex items-center gap-3 border border-cream/40 px-5 py-3 text-[0.7rem] uppercase tracking-[0.2em] text-cream transition-colors hover:border-pale-gold hover:bg-cream hover:text-charcoal"
              >
                <span>Read more about my approach</span>
                <span aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
