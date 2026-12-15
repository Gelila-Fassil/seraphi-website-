import Link from "next/link";
import { GinkgoMotif, Monogram } from "@/components/BrandMark";
import { email, linkedIn, phone, phoneHref } from "@/lib/content";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Projects", href: "/projects" },
  { label: "Referrals", href: "/referrals" },
  { label: "Contact", href: "/contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-taupe/30 bg-charcoal text-cream">
      <GinkgoMotif className="pointer-events-none absolute -right-10 -bottom-6 hidden w-56 -rotate-12 text-taupe/10 md:block" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 py-14 md:grid-cols-12 md:items-start">
          {/* Logo & Brand Line */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-block">
              <Monogram variant="stacked" tone="dark" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-cream/75">
              Turning experience into sustainable impactful systems.
            </p>
          </div>

          {/* Pages */}
          <div className="md:col-span-3">
            <p className="text-[0.65rem] uppercase tracking-[0.28em] text-taupe">
              Pages
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit text-cream/80 transition-colors hover:text-pale-gold"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <p className="text-[0.65rem] uppercase tracking-[0.28em] text-taupe">
              Contact
            </p>
            <div className="mt-4 flex flex-col gap-2.5 text-sm">
              <a
                href={`mailto:${email}`}
                className="w-fit text-cream transition-colors hover:text-pale-gold"
              >
                {email}
              </a>
              <a
                href={phoneHref}
                className="w-fit text-cream/80 transition-colors hover:text-pale-gold"
              >
                {phone}
              </a>
              <a
                href={linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex w-fit items-center gap-1.5 text-[0.72rem] uppercase tracking-[0.2em] text-pale-gold transition-colors hover:text-cream"
              >
                <span>LinkedIn</span>
                <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="flex flex-col justify-between gap-2 border-t border-taupe/20 py-5 text-xs text-taupe/85 sm:flex-row sm:items-center">
          <p>© 2026 Seraphia Kitema.</p>
          <p className="text-[0.66rem] uppercase tracking-[0.26em] text-taupe">
            Pay it forward
          </p>
        </div>
      </div>
    </footer>
  );
}
