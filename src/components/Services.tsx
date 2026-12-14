import { services } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <p className="text-[0.72rem] uppercase tracking-[0.28em] text-taupe">What I do</p>
        <h2 className="mt-3 max-w-xl font-display text-5xl italic text-charcoal md:text-6xl">
          My services
        </h2>
        <p className="mt-6 max-w-2xl leading-7 text-charcoal/80">
          Practical support for offices that need systems strong enough for scale, scrutiny, and
          the next decision.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 60}>
            <article className="group flex h-full flex-col rounded-xl border border-taupe/55 bg-cream/45 p-6 transition duration-300 hover:-translate-y-1 hover:border-slate hover:bg-slate hover:text-cream">
              <span className="text-[0.68rem] uppercase tracking-[0.22em] text-taupe group-hover:text-pale-gold">
                0{index + 1}
              </span>
              <h3 className="mt-6 font-display text-3xl">{service.title}</h3>
              <p className="mt-4 leading-7 text-charcoal/75 group-hover:text-cream/85">{service.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
