export function Monogram({
  variant = "inline",
  tone = "light",
}: {
  variant?: "inline" | "stacked";
  tone?: "light" | "dark";
}) {
  const markColor = tone === "dark" ? "text-cream" : "text-charcoal";
  const dotColor = tone === "dark" ? "text-pale-gold" : "text-taupe";
  const nameColor = tone === "dark" ? "text-taupe" : "text-charcoal/70";

  if (variant === "stacked") {
    return (
      <div className="inline-flex flex-col items-start">
        <span className={`font-monogram text-5xl leading-[0.82] font-normal ${markColor}`}>
          SK<span className={dotColor}>.</span>
        </span>
        <span className={`mt-2 text-[0.64rem] uppercase tracking-[0.34em] ${nameColor}`}>
          Seraphia Kitema
        </span>
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-3">
      <span className={`font-monogram text-[2.1rem] leading-none font-normal ${markColor}`}>
        SK<span className={dotColor}>.</span>
      </span>
      <span className={`hidden text-[0.64rem] uppercase tracking-[0.28em] sm:block ${nameColor}`}>
        Seraphia
        <br />
        Kitema
      </span>
    </span>
  );
}

export function GinkgoMotif({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 280"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Left fan lobe */}
      <path
        d="M132 186 C110 158 58 148 34 114 C22 96 28 72 48 64 C74 54 102 68 128 96"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Right fan lobe */}
      <path
        d="M132 186 C154 158 206 148 228 114 C240 96 234 72 214 64 C188 54 160 68 134 96"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Center cleft */}
      <path
        d="M128 96 C130 112 131 124 131 132 C131 124 132 112 134 96"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Delicate radiating veins */}
      <path
        d="M131 182 C116 146 82 114 48 74 M131 182 C118 140 96 106 72 64 M131 182 C122 138 110 102 98 68 M131 182 C146 146 180 114 214 74 M131 182 C144 140 166 106 190 64 M131 182 C140 138 152 102 164 68"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Twin stems */}
      <path
        d="M132 186 C128 214 120 242 108 268 M134 186 C134 214 132 242 124 270"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
