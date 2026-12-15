"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Monogram } from "@/components/BrandMark";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "My Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Referrals", href: "/referrals" },
  { label: "Contact", href: "/contact" },
];

const places = [
  { label: "Kenya", href: "/projects/kenya" },
  { label: "Uganda", href: "/projects/uganda" },
  { label: "Somalia", href: "/projects/somalia" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  const [overHero, setOverHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroEl =
        pathname === "/"
          ? document.querySelector<HTMLElement>("[data-hero-track]")
          : null;
      const inHero = heroEl
        ? heroEl.getBoundingClientRect().bottom > 88
        : false;
      setOverHero(inHero);
      setScrolled(window.scrollY > 12);
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const lightChrome = pathname === "/" && overHero && !open;
  const solidHeader = (scrolled && !lightChrome) || open || pathname !== "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solidHeader
          ? "border-b border-taupe/40 bg-canvas/95 backdrop-blur-md"
          : lightChrome
            ? "bg-gradient-to-b from-[#051d15]/65 to-transparent"
            : "bg-transparent"
      }`}
    >
      <div
        className="h-0.5 bg-taupe origin-left"
        style={{ width: `${progress}%` }}
        aria-hidden
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link
          href="/"
          className="group flex items-center"
          onClick={() => {
            setOpen(false);
            setProjectsOpen(false);
          }}
        >
          <Monogram variant="inline" tone={lightChrome ? "dark" : "light"} />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.slice(0, 3).map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-[0.78rem] uppercase tracking-[0.18em] transition-colors ${
                  lightChrome
                    ? active
                      ? "border-b border-taupe pb-0.5 text-cream"
                      : "text-cream/85 hover:text-cream"
                    : active
                      ? "border-b border-taupe pb-0.5 text-charcoal"
                      : "text-charcoal/75 hover:text-charcoal"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div
            className="relative"
            onMouseEnter={() => setProjectsOpen(true)}
            onMouseLeave={() => setProjectsOpen(false)}
          >
            <Link
              href="/projects"
              aria-current={pathname.startsWith("/projects") ? "page" : undefined}
              className={`inline-flex items-center gap-1 text-[0.78rem] uppercase tracking-[0.18em] transition-colors ${
                lightChrome
                  ? pathname.startsWith("/projects")
                    ? "border-b border-taupe pb-0.5 text-cream"
                    : "text-cream/85 hover:text-cream"
                  : pathname.startsWith("/projects")
                    ? "border-b border-taupe pb-0.5 text-charcoal"
                    : "text-charcoal/75 hover:text-charcoal"
              }`}
              aria-expanded={projectsOpen}
              aria-haspopup="true"
              onFocus={() => setProjectsOpen(true)}
              onClick={() => setProjectsOpen(false)}
            >
              Projects
              <span aria-hidden className="text-taupe">
                ▾
              </span>
            </Link>
            <div
              className={`absolute left-1/2 top-full w-44 -translate-x-1/2 pt-3 transition ${
                projectsOpen ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-xl border border-taupe/45 bg-canvas p-2 shadow-[0_16px_40px_rgba(50,50,50,0.08)]">
                {places.map((place) => (
                  <Link
                    key={place.href}
                    href={place.href}
                    className={`block px-3 py-2 text-sm transition-colors hover:bg-cream/65 hover:text-charcoal ${
                      pathname === place.href ? "bg-cream/55 text-charcoal" : "text-charcoal/80"
                    }`}
                    onClick={() => setProjectsOpen(false)}
                  >
                    {place.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {links.slice(3).map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-[0.78rem] uppercase tracking-[0.18em] transition-colors ${
                  lightChrome
                    ? active
                      ? "border-b border-taupe pb-0.5 text-cream"
                      : "text-cream/85 hover:text-cream"
                    : active
                      ? "border-b border-taupe pb-0.5 text-charcoal"
                      : "text-charcoal/75 hover:text-charcoal"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className={`hidden border px-4 py-2 text-[0.72rem] uppercase tracking-[0.2em] transition-colors lg:inline-flex ${
            lightChrome
              ? "border-cream/55 text-cream hover:bg-cream hover:text-charcoal"
              : "border-charcoal text-charcoal hover:bg-charcoal hover:text-cream"
          }`}
        >
          Let’s talk
        </Link>

        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center border lg:hidden ${
            lightChrome ? "border-cream/40" : "border-charcoal/25"
          }`}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-px transition ${
                lightChrome ? "bg-cream" : "bg-charcoal"
              } ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px transition ${
                lightChrome ? "bg-cream" : "bg-charcoal"
              } ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav className="border-t border-taupe/35 bg-canvas px-5 py-6 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="font-display text-3xl text-charcoal"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-taupe/35 pt-4">
              <Link
                href="/projects"
                className="text-[0.68rem] uppercase tracking-[0.22em] text-taupe"
                onClick={() => setOpen(false)}
              >
                Projects
              </Link>
              <div className="mt-3 flex flex-col gap-2">
                {places.map((place) => (
                  <Link
                    key={place.href}
                    href={place.href}
                    className="text-charcoal"
                    onClick={() => setOpen(false)}
                  >
                    {place.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
