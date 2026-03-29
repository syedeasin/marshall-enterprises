// app/page.tsx  ←  This IS the homepage (Next.js App Router)
// ─────────────────────────────────────────────────────────────────
// Single-section landing: 100vw × 100vh with two business cards.
// ─────────────────────────────────────────────────────────────────

import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import BusinessCard from "@/components/sections/BusinessCard";
import { BUSINESSES, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: SITE.name,
  description: SITE.description,
};

export default function HomePage() {
  return (
    <div
      className="
        relative w-screen h-screen overflow-hidden
        flex flex-col
        /* mobile / tablet: allow scrolling */
        max-[600px]:h-auto max-[600px]:min-h-screen max-[600px]:overflow-auto
        max-[900px]:h-auto max-[900px]:min-h-screen max-[900px]:overflow-auto
      "
      style={{
        background: `
          radial-gradient(ellipse 60% 50% at 25% 50%, rgba(26,140,255,0.07) 0%, transparent 70%),
          radial-gradient(ellipse 60% 50% at 75% 50%, rgba(255,140,30,0.05) 0%, transparent 70%),
          #050505
        `,
      }}
    >
      <SiteHeader />

      {/* ── Business cards ─────────────────────────────────────── */}
      <main className="
        relative z-10 flex-1 flex items-center justify-center min-h-0
        px-10 py-7
        max-[900px]:px-6 max-[900px]:py-5
        max-[600px]:px-4 max-[600px]:py-4
      ">
        <div className="
          grid grid-cols-2 gap-5 w-full max-w-[1200px] h-full max-h-[580px]
          max-[900px]:max-h-none max-[900px]:h-auto max-[900px]:gap-3.5
          max-[600px]:grid-cols-1
        ">
          {BUSINESSES.map((biz, i) => (
            <BusinessCard
              key={biz.id}
              business={biz}
              delay={`${i * 130 + 150}ms`}
            />
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
