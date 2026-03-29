// components/layout/SiteHeader.tsx
// ─────────────────────────────────────────────
// Shared header rendered on every page.
// Swap LogoMark for <Image> once you upload logos.
// ─────────────────────────────────────────────

import Link from "next/link";
import LogoMark from "@/components/ui/LogoMark";
import { SITE } from "@/data/site";

export default function SiteHeader() {
  return (
    <header
      className="
        relative z-10 flex-shrink-0
        flex items-center justify-center
        px-10 py-[22px]
        border-b border-white/[0.12]
        animate-fade-up
      "
    >
      <Link href="/" className="flex items-center gap-3.5 no-underline">
        {/*
          ── Logo swap instructions ─────────────────────────────
          Once you upload /public/images/logos/marshall-enterprises.svg:

          Replace <LogoMark size={48} /> with:
          <Image
            src="/images/logos/marshall-enterprises.svg"
            alt="Marshall Enterprises"
            width={48}
            height={48}
            priority
          />
          ────────────────────────────────────────────────────────
        */}
        <LogoMark size={48} />

        <div className="flex flex-col leading-none">
          <span
            className="font-display text-[26px] tracking-[0.18em] text-white"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {SITE.name}
          </span>
          <span
            className="font-condensed text-[9.5px] tracking-[0.35em] text-white/45 mt-[3px] uppercase"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {SITE.tagline}
          </span>
        </div>
      </Link>
    </header>
  );
}
