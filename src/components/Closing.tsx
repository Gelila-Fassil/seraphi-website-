"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { GinkgoMotif } from "@/components/BrandMark";
import { Reveal } from "@/components/Reveal";
import { ReferralForm } from "@/components/ReferralForm";
import { email, gmail, linkedIn, partners, phone, phoneHref, referralForm } from "@/lib/content";

const partnerDetails: Record<string, string> = {
  "Brand Founders Foundry": "Founder strategy & venture advisory network",
  "Business Clinic": "Enterprise diagnostics & growth advisory",
  "Friends of Projects Kenya": "Project leadership & community delivery",
  "Ng'endo Kariuki Consultants": "Organisational & institutional consulting",
};

const memberships = [
  {
    name: "Time Is Now Africa",
    role: "Active Membership",
    note: "Extending leadership and practical governance beyond a single office or programme.",
  },
  {
    name: "ICPAK",
    role: "Credibility · Professionalism · Accountability",
    note: "Certified public accounting standards grounded in financial rigour and integrity.",
  },
  {
    name: "Finance Professionals KE",
    role: "Practitioner Network",
    note: "Peer community of finance leaders advancing sound reporting and institutional stewardship.",
  },
] as const;

const evaluationTraits = [
  "Experience",
  "Leadership",
  "Competencies",
  "Practical Skills",
  "Professional Conduct",
] as const;

export function Networks() {
  const [copiedForm, setCopiedForm] = useState(false);

  async function copyReferralLink() {
    const referralUrl = new URL(referralForm, window.location.origin).toString();
    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopiedForm(true);
      window.setTimeout(() => setCopiedForm(false), 1800);
    } catch {
      window.open(referralUrl, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <>
      {/* 1. Editorial Asymmetric Hero + Peer Standing Plate */}
      <section className="border-b border-taupe/40 bg-canvas pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left: Crisp Typographic Lead */}
            <Reveal className="lg:col-span-6">
              <span className="inline-block border border-taupe/60 bg-cream/60 px-3.5 py-1 text-[0.64rem] uppercase tracking-[0.26em] text-slate">
                Referrals & Networks
              </span>

              <h1 className="mt-5 font-display text-[2.45rem] leading-[1.04] text-charcoal sm:text-5xl lg:text-[3.5rem]">
                Built alongside partners,{" "}
                <span className="italic text-taupe">vouched for by peers.</span>
              </h1>

              <p className="mt-5 max-w-md text-base leading-7 text-charcoal/80">
                Collaborating firms, professional associations, and direct referee evaluations from
                over a decade of financial and operational delivery.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#referral-form"
                  className="rounded-full bg-slate px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.18em] text-cream transition-colors hover:bg-charcoal"
                >
                  Complete referral form ↓
                </a>
                <button
                  type="button"
                  onClick={copyReferralLink}
                  className="rounded-full border border-taupe/65 bg-cream/40 px-5 py-3.5 text-[0.72rem] uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-cream"
                >
                  {copiedForm ? "Link copied ✓" : "Copy link"}
                </button>
              </div>
            </Reveal>

            {/* Right: Warm Editorial Endorsement & Standing Plate */}
            <Reveal delay={80} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-taupe/55 bg-cream p-7 shadow-[0_20px_50px_rgba(50,50,50,0.06)] sm:p-10">
                <GinkgoMotif className="pointer-events-none absolute -right-10 -top-10 w-44 rotate-12 text-taupe/20" />

                <div className="relative">
                  <span
                    aria-hidden
                    className="block font-display text-5xl leading-none text-taupe"
                  >
                    “
                  </span>

                  <p className="mt-2 font-display text-2xl italic leading-snug text-charcoal sm:text-[1.65rem]">
                    Experience, leadership, competencies, and conduct — assessed by those who
                    worked beside the work.
                  </p>

                  <div className="mt-7 border-t border-taupe/40 pt-5">
                    <p className="text-[0.62rem] uppercase tracking-[0.24em] text-slate">
                      Associations & Memberships
                    </p>
                    <ul className="mt-3 divide-y divide-taupe/30">
                      {memberships.map((item) => (
                        <li
                          key={item.name}
                          className="flex flex-wrap items-baseline justify-between gap-2 py-2.5"
                        >
                          <span className="font-display text-xl text-charcoal">
                            {item.name}
                          </span>
                          <span className="text-[0.62rem] uppercase tracking-[0.18em] text-slate/80">
                            {item.role}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between rounded-xl border border-sage/75 bg-sage/35 px-4 py-3 text-[0.65rem] uppercase tracking-[0.2em] text-charcoal">
                    <span>04 Partners · 03 Bodies</span>
                    <a
                      href="#partners-roll"
                      className="font-medium text-slate hover:text-charcoal"
                    >
                      View roll ↓
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Open Typographic Partner Directory */}
      <section id="partners-roll" className="scroll-mt-24 border-b border-taupe/40 bg-cream/35 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate">
                  Networks
                </p>
                <h2 className="mt-2 font-display text-4xl italic text-charcoal sm:text-5xl">
                  Collaborating partners
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-6 text-charcoal/75">
                Organisations extending advisory and project delivery where systems matter most.
              </p>
            </div>
          </Reveal>

          <ul className="divide-y divide-taupe/40 border-y border-taupe/45">
            {partners.map((name, index) => (
              <Reveal key={name} delay={index * 50}>
                <li className="group flex flex-col justify-between gap-3 py-7 transition-all duration-300 hover:bg-canvas/75 hover:px-5 md:flex-row md:items-center md:py-8">
                  <div className="flex items-baseline gap-6">
                    <span className="font-display text-xl italic text-taupe">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-3xl text-charcoal transition-colors group-hover:text-slate sm:text-4xl">
                      {name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 pl-10 md:pl-0">
                    <p className="text-sm text-charcoal/70">
                      {partnerDetails[name] ?? "Strategic advisory partner"}
                    </p>
                    <span className="hidden rounded-full border border-taupe/50 bg-canvas px-3 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-slate sm:inline-block">
                      Partner
                    </span>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Serene Centered Editorial Referral Invitation */}
      <section id="referrals" className="bg-canvas py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-taupe/55 bg-cream/55 px-6 py-12 text-center sm:px-14 sm:py-16">
              <GinkgoMotif className="pointer-events-none absolute -bottom-10 -right-10 w-52 rotate-12 text-taupe/15" />

              <div className="relative z-10 mx-auto max-w-2xl">
                <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate">
                  Referrals · Where else can we connect?
                </p>

                <h2 className="mt-4 font-display text-4xl italic leading-tight text-charcoal sm:text-5xl">
                  A word from those who have worked with me
                </h2>

                <p className="mt-5 text-base leading-8 text-charcoal/80">
                  The referral form captures a referee’s honest perspective on five core aspects
                  of Seraphia Kitema’s work:
                </p>

                <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
                  {evaluationTraits.map((trait) => (
                    <li
                      key={trait}
                      className="rounded-full border border-taupe/55 bg-canvas px-4 py-1.5 text-xs tracking-wide text-charcoal"
                    >
                      {trait}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="#referral-form"
                    className="rounded-full bg-slate px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-cream transition-colors hover:bg-charcoal"
                  >
                    Complete referral form ↓
                  </a>
                  <Link
                    href="/contact"
                    className="rounded-full border border-taupe bg-canvas px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-cream"
                  >
                    Contact directly →
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <ReferralForm />
    </>
  );
}

const inquiryTopics = [
  "New Office Setup",
  "Financial Systems",
  "Governance & Policy",
  "Risk Matrix",
  "Procurement Criteria",
  "General Advisory",
] as const;

export function Collaborate() {
  const [topic, setTopic] = useState<string>(inquiryTopics[0]);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | "draft" | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  async function copyText(value: string, field: "email" | "phone" | "draft", fallbackHref?: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      if (fallbackHref) window.location.href = fallbackHref;
    }
  }

  function buildBodyText() {
    return [
      `Hello Seraphia,`,
      ``,
      `Topic: ${topic}`,
      senderName.trim() ? `From: ${senderName.trim()}` : null,
      senderEmail.trim() ? `Reply-to: ${senderEmail.trim()}` : null,
      ``,
      message.trim() || "I would welcome an initial conversation about strengthening our systems.",
    ]
      .filter((line) => line !== null)
      .join("\n");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`${topic} — Inquiry for Seraphia Kitema`);
    const body = encodeURIComponent(buildBodyText());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setStatusNote(`Opening email draft addressed to ${email}.`);
  }

  return (
    <>
      {/* 1. Bright Editorial Contact Studio */}
      <section id="contact" className="bg-canvas pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Side: Narrative & Direct Channels */}
            <Reveal className="lg:col-span-5">
              <span className="inline-block border border-taupe/60 bg-cream/65 px-3.5 py-1 text-[0.64rem] uppercase tracking-[0.26em] text-slate">
                A Conversation
              </span>

              <h1 className="mt-5 font-display text-[2.45rem] leading-[1.04] text-charcoal sm:text-5xl lg:text-[3.4rem]">
                Let’s work <span className="italic text-taupe">together.</span>
              </h1>

              <p className="mt-5 text-base leading-7 text-charcoal/80">
                If you are establishing systems for a new office, testing financial controls,
                refining governance, building a risk matrix, or setting financial criteria for
                high-value procurements, I welcome the opportunity to connect.
              </p>

              <p className="mt-4 font-display text-xl italic text-slate">
                Together, we can build systems that sustain your work into the future.
              </p>

              {/* Direct Channels Directory */}
              <div className="mt-8 space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-taupe/55 bg-cream/45 px-5 py-4">
                  <div className="min-w-0">
                    <p className="text-[0.6rem] uppercase tracking-[0.22em] text-taupe">
                      Primary Email
                    </p>
                    <a
                      href={`mailto:${email}`}
                      className="mt-1 block truncate font-display text-xl text-charcoal hover:text-slate"
                    >
                      {email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(email, "email", `mailto:${email}`)}
                    className="shrink-0 rounded-full border border-taupe/60 bg-canvas px-3.5 py-1.5 text-[0.64rem] uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-cream"
                  >
                    {copiedField === "email" ? "Copied ✓" : "Copy"}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-taupe/55 bg-canvas px-5 py-4">
                  <div className="min-w-0">
                    <p className="text-[0.6rem] uppercase tracking-[0.22em] text-taupe">
                      Direct Phone
                    </p>
                    <a
                      href={phoneHref}
                      className="mt-1 block truncate font-display text-xl text-charcoal hover:text-slate"
                    >
                      {phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(phone, "phone", phoneHref)}
                    className="shrink-0 rounded-full border border-taupe/60 bg-cream/40 px-3.5 py-1.5 text-[0.64rem] uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-cream"
                  >
                    {copiedField === "phone" ? "Copied ✓" : "Copy"}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-taupe/45 bg-canvas px-5 py-3.5 text-xs">
                  <a
                    href={`mailto:${gmail}`}
                    className="text-charcoal/75 underline-offset-4 hover:text-charcoal hover:underline"
                  >
                    {gmail}
                  </a>
                  <a
                    href={linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium uppercase tracking-[0.18em] text-slate hover:text-charcoal"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Right Side: Interactive Inquiry Composer Card */}
            <Reveal delay={80} className="lg:col-span-7">
              <div className="rounded-2xl border border-taupe/55 bg-cream/55 p-6 shadow-[0_18px_50px_rgba(50,50,50,0.05)] sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-taupe/35 pb-5">
                  <div>
                    <p className="text-[0.64rem] uppercase tracking-[0.26em] text-slate">
                      Start an Inquiry
                    </p>
                    <h2 className="mt-1 font-display text-3xl italic text-charcoal">
                      Prepare a structured note
                    </h2>
                  </div>
                  <span className="font-display text-xl italic text-taupe">Direct</span>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {/* Engagement Focus Selector */}
                  <div>
                    <p className="text-[0.64rem] uppercase tracking-[0.22em] text-slate">
                      Area of focus
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {inquiryTopics.map((item) => {
                        const selected = topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTopic(item)}
                            className={`rounded-full border px-3.5 py-1.5 text-xs tracking-wide transition-colors ${
                              selected
                                ? "border-slate bg-slate font-medium text-cream"
                                : "border-taupe/55 bg-canvas text-charcoal/80 hover:border-taupe hover:bg-cream"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[0.64rem] uppercase tracking-[0.22em] text-slate"
                      >
                        Name or Organisation
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(event) => setSenderName(event.target.value)}
                        placeholder="Jane Doe · Organisation"
                        className="mt-2 w-full rounded-lg border border-taupe/55 bg-canvas px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-slate focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[0.64rem] uppercase tracking-[0.22em] text-slate"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(event) => setSenderEmail(event.target.value)}
                        placeholder="you@organisation.org"
                        className="mt-2 w-full rounded-lg border border-taupe/55 bg-canvas px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-slate focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[0.64rem] uppercase tracking-[0.22em] text-slate"
                    >
                      Context & Scope
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="Briefly describe the programme, timeline, or system challenge..."
                      className="mt-2 w-full resize-none rounded-lg border border-taupe/55 bg-canvas px-4 py-3 text-sm leading-6 text-charcoal placeholder:text-charcoal/40 focus:border-slate focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="rounded-full bg-slate px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-cream transition-colors hover:bg-charcoal"
                    >
                      Prepare email draft →
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        copyText(`To: ${email}\nSubject: ${topic}\n\n${buildBodyText()}`, "draft");
                        setStatusNote(`Note copied — paste into webmail addressed to ${email}.`);
                      }}
                      className="rounded-full border border-taupe/65 bg-canvas px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-cream"
                    >
                      {copiedField === "draft" ? "Message copied ✓" : "Copy note"}
                    </button>
                  </div>

                  {statusNote && (
                    <p className="text-xs leading-6 text-slate">{statusNote}</p>
                  )}
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Light Editorial Assurance Strip */}
      <section className="border-t border-taupe/40 bg-cream/45 py-16 text-charcoal md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
            <div>
              <p className="text-[0.68rem] uppercase tracking-[0.28em] text-taupe">
                What to expect
              </p>
              <h2 className="mt-2 font-display text-3xl italic text-charcoal sm:text-4xl">
                A clear, grounded start
              </h2>
            </div>
            <Link
              href="/referrals"
              className="border-b border-taupe pb-1 text-[0.7rem] uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-slate hover:text-slate"
            >
              Read peer referrals →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "East Africa Experience",
                text: "Field and regional operations across Kenya, Uganda, and Somalia.",
                href: "/projects",
                linkLabel: "See field projects",
              },
              {
                num: "02",
                title: "Audit-Ready Standards",
                text: "Financial controls, procurement vetting, and consortium compliance.",
                href: "/services",
                linkLabel: "Explore practices",
              },
              {
                num: "03",
                title: "Senior Advisory Focus",
                text: "Direct collaboration grounded in clarity, perspective, and purpose.",
                href: "/about",
                linkLabel: "About Seraphia",
              },
            ].map((item) => (
              <Link
                key={item.num}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-taupe/55 bg-canvas p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate/55 hover:shadow-[0_14px_34px_rgba(50,50,50,0.06)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-taupe/55 bg-cream/65 font-display text-sm italic text-slate">
                      {item.num}
                    </span>
                    <span className="h-px flex-1 bg-taupe/30" aria-hidden />
                  </div>
                  <h3 className="mt-5 font-display text-2xl italic text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-charcoal/75">{item.text}</p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-slate transition-colors group-hover:text-charcoal">
                  <span>{item.linkLabel}</span>
                  <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
