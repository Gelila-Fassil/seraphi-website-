"use client";

import { useState, type FormEvent } from "react";
import { email } from "@/lib/content";

const expertiseAreas = [
  "Financial Management",
  "Risk and Compliance",
  "Partnership Governance",
  "Project Management",
  "Organizational Audit",
  "Donor Management",
  "Financial Quality Control (Controller)",
  "Emergency Operations",
  "General Operations / Support services",
  "Other",
] as const;

export function ReferralForm() {
  const [areas, setAreas] = useState<string[]>([]);
  const [error, setError] = useState("");

  function toggleArea(area: string) {
    setAreas((current) =>
      current.includes(area)
        ? current.filter((item) => item !== area)
        : [...current, area]
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (areas.length === 0) {
      setError("Select at least one area of expertise.");
      return;
    }

    setError("");
    const data = new FormData(event.currentTarget);
    const lines = [
      "Referral for Seraphia Kitema",
      "",
      `Area(s) of expertise: ${areas.join(", ")}`,
      `How many years have you known or worked with Seraphia?: ${data.get("years")}`,
      "",
      `My recommendation: ${data.get("recommendation")}`,
      `Relationship with Seraphia: ${data.get("relationship")}`,
      `Contact: ${data.get("contact") || "Not provided"}`,
      `Position / Title and Location: ${data.get("position") || "Not provided"}`,
      `Name / Signature / Date: ${data.get("signature")}`,
    ];
    const subject = encodeURIComponent("Professional Referral — Seraphia Kitema");
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="referral-form"
      className="scroll-mt-24 border-t border-taupe/40 bg-cream/45 py-16 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="rounded-3xl border border-taupe/55 bg-canvas p-6 shadow-[0_18px_50px_rgba(50,50,50,0.05)] sm:p-10">
          <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate">
            Referral Form
          </p>
          <h2 className="mt-3 font-display text-4xl italic text-charcoal sm:text-5xl">
            Share your professional perspective
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-charcoal/80">
            This form captures the undersigned referee&apos;s opinion of the experience,
            leadership, competencies, skills and professional conduct of Seraphia Kitema.
          </p>

          <form onSubmit={handleSubmit} className="mt-9 space-y-7">
            <fieldset>
              <legend className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-slate">
                Area(s) of expertise <span aria-hidden>*</span>
              </legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {expertiseAreas.map((area, index) => (
                  <label
                    key={area}
                    className="flex items-start gap-3 rounded-lg border border-taupe/45 bg-cream/35 px-4 py-3 text-sm leading-6 text-charcoal"
                  >
                    <input
                      type="checkbox"
                      checked={areas.includes(area)}
                      onChange={() => toggleArea(area)}
                      className="mt-1 accent-slate"
                    />
                    <span>
                      {index + 1}. {area}
                    </span>
                  </label>
                ))}
              </div>
              {error && <p className="mt-3 text-sm text-charcoal">{error}</p>}
            </fieldset>

            <label className="block">
              <span className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-slate">
                How many years have you known or worked with Seraphia? <span aria-hidden>*</span>
              </span>
              <input
                name="years"
                required
                className="mt-2 w-full rounded-lg border border-taupe/55 bg-canvas px-4 py-3 text-sm text-charcoal focus:border-slate focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-slate">
                My recommendation (Refer to &apos;Areas of expertise&apos;) <span aria-hidden>*</span>
              </span>
              <textarea
                name="recommendation"
                required
                rows={5}
                className="mt-2 w-full resize-y rounded-lg border border-taupe/55 bg-canvas px-4 py-3 text-sm leading-6 text-charcoal focus:border-slate focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-slate">
                Relationship with Seraphia. (E.g. Line manager, Colleague, Study mate...) <span aria-hidden>*</span>
              </span>
              <input
                name="relationship"
                required
                className="mt-2 w-full rounded-lg border border-taupe/55 bg-canvas px-4 py-3 text-sm text-charcoal focus:border-slate focus:outline-none"
              />
            </label>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-slate">
                  Contact (Mobile no. or email)
                </span>
                <input
                  name="contact"
                  className="mt-2 w-full rounded-lg border border-taupe/55 bg-canvas px-4 py-3 text-sm text-charcoal focus:border-slate focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-slate">
                  Position / Title and Location
                </span>
                <input
                  name="position"
                  className="mt-2 w-full rounded-lg border border-taupe/55 bg-canvas px-4 py-3 text-sm text-charcoal focus:border-slate focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-slate">
                Name / Signature / Date <span aria-hidden>*</span>
              </span>
              <textarea
                name="signature"
                required
                rows={3}
                className="mt-2 w-full resize-y rounded-lg border border-taupe/55 bg-canvas px-4 py-3 text-sm leading-6 text-charcoal focus:border-slate focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="rounded-full bg-slate px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-cream transition-colors hover:bg-charcoal"
            >
              Prepare referral email →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
