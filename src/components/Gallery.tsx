import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const galleryImages = [
  {
    src: "/gallery/visiting-netherlands.jpg",
    alt: "Visiting Netherlands",
    caption: "Visiting Netherlands",
  },
  {
    src: "/gallery/un-in-switzerland.jpg",
    alt: "UN in Switzerland",
    caption: "UN in Switzerland",
  },
  {
    src: "/gallery/global-finance-workshop-jordan.jpg",
    alt: "Global Finance Workshop-Jordan",
    caption: "Global Finance Workshop-Jordan",
  },
  {
    src: "/gallery/berlin-workstation.jpg",
    alt: "Berlin Workstation",
    caption: "Berlin Workstation",
  },
  {
    src: "/gallery/visiting-netherlands-2.jpg",
    alt: "Visiting Netherlands",
    caption: "Visiting Netherlands",
  },
] as const;

export function Gallery() {
  return (
    <section className="border-b border-taupe/40 bg-canvas pb-20 pt-10 md:pb-28 md:pt-14">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <span className="inline-block border border-taupe/60 bg-cream/65 px-3.5 py-1 text-[0.64rem] uppercase tracking-[0.26em] text-slate">
            Work-Life
          </span>
          <h1 className="mt-5 font-display text-[2.45rem] leading-[1.04] text-charcoal sm:text-5xl lg:text-[3.5rem]">
            Moments from the work,
            <span className="block italic text-taupe">the places, and the people.</span>
          </h1>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {galleryImages.map((image, index) => (
            <Reveal
              key={`${image.src}-${index}`}
              delay={index * 55}
              className={index === 0 ? "md:col-span-2" : ""}
            >
              <figure className="overflow-hidden rounded-2xl border border-taupe/55 bg-cream p-3">
                <div
                  className={`relative overflow-hidden rounded-xl bg-sage/30 ${
                    index === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={
                      index === 0
                        ? "(min-width: 768px) 100vw, 92vw"
                        : "(min-width: 768px) 50vw, 92vw"
                    }
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-1 pt-4 text-[0.68rem] uppercase tracking-[0.22em] text-slate">
                  {image.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
