// components/sections/BusinessCard.tsx
// ─────────────────────────────────────────────────────────────────────
// The large clickable card for each business on the homepage.
//
// HOW TO ADD YOUR OWN PHOTO
//   1. Drop your image into /public/images/defense/hero.jpg
//      or  /public/images/energy/hero.jpg
//   2. Update heroImage in data/site.ts — the card reads it from there.
//
// HOW TO ADD YOUR OWN LOGO (top-left watermark)
//   1. Drop your logo into /public/images/logos/
//   2. Update logo in data/site.ts
//   3. Replace <LogoMark size={36} /> below with <Image src={business.logo} .../>
// ─────────────────────────────────────────────────────────────────────

import type { BusinessConfig } from "@/types";
import LogoMark from "@/components/ui/LogoMark";

interface BusinessCardProps {
  business: BusinessConfig;
  /** Stagger the entrance animation */
  delay?: string;
}

export default function BusinessCard({ business, delay = "0ms" }: BusinessCardProps) {
  const isDefense = business.id === "defense";

  return (
    <a
      href={business.href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group relative block rounded-[18px] overflow-hidden
        transform-gpu transition-transform duration-[400ms] ease-[cubic-bezier(0.23,1,0.32,1)]
        hover:-translate-y-1.5
        animate-fade-up
      "
      style={{
        animationDelay: delay,
        boxShadow: undefined,
      }}
      // Hover glow applied via inline style so we can branch on business id
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = isDefense
          ? "0 30px 80px rgba(26,140,255,0.22), 0 0 0 1px rgba(26,140,255,0.3)"
          : "0 30px 80px rgba(255,140,30,0.18), 0 0 0 1px rgba(255,140,30,0.25)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
      }}
    >
      {/* ── Background photo ───────────────────────────────────────── */}
      <div
        className="
          absolute inset-0 bg-cover bg-center
          transition-transform duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)]
          group-hover:scale-[1.04]
        "
        style={{ backgroundImage: `url('${business.heroImage}')` }}
      />

      {/* ── Gradient overlay ───────────────────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background: isDefense
            ? "linear-gradient(160deg, rgba(0,10,30,0.3) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.92) 100%)"
            : "linear-gradient(160deg, rgba(20,10,0,0.3) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.92) 100%)",
        }}
      />

      {/* ── Top-left logo watermark ────────────────────────────────── */}
      <div className="absolute top-[22px] left-[22px] z-10 flex items-center gap-2.5 opacity-90">
        {/*
          Replace with your actual logo:
          <Image src={business.logo} alt={business.name} width={36} height={36} />
        */}
        <LogoMark size={36} />
        <div>
          <div
            className="text-white leading-none text-[16px] tracking-[0.15em]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Marshall Enterprises
          </div>
          <div
            className="text-white/50 text-[7px] tracking-[0.3em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            — {isDefense ? "Defense" : "Energy"} —
          </div>
        </div>
      </div>

      {/* ── Bottom content ─────────────────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-7 pb-[26px]">
        {/* Eyebrow — fades in on hover */}
        <div
          className="
            text-[10px] tracking-[0.4em] uppercase mb-2
            opacity-0 translate-y-2
            transition-all duration-300
            group-hover:opacity-100 group-hover:translate-y-0
          "
          style={{
            fontFamily: "'Inter', sans-serif",
            color: isDefense ? "var(--color-defense)" : "var(--color-energy)",
          }}
        >
          {business.tagline}
        </div>

        {/* Title */}
        <h2
          className="text-white leading-[0.95] tracking-[0.06em] mb-3"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(28px, 3.2vw, 46px)",
          }}
        >
          {business.name.split(" ").map((word, i) => (
            <span key={i} className="block">{word}</span>
          ))}
        </h2>

        {/* Description */}
        <p
          className="text-white/70 font-light leading-relaxed max-w-sm mb-5"
          style={{ fontSize: "clamp(12px, 1.1vw, 14px)" }}
        >
          {business.description}
        </p>

        {/* CTA Button */}
        <span
          className={`
            inline-flex items-center gap-2.5 px-[22px] py-[11px] rounded-full
            font-semibold text-[13px] tracking-[0.12em] uppercase
            transition-all duration-200 cursor-pointer
            ${isDefense
              ? "bg-[var(--color-defense)] text-white hover:bg-[var(--color-defense-dk)]"
              : "bg-transparent text-white border-2 border-white/70 hover:bg-white/10 hover:border-white"
            }
          `}
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {business.cta}
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
      </div>
    </a>
  );
}
