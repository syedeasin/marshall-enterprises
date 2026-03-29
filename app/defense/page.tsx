import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { DEFENSE } from "@/data/site";

export const metadata: Metadata = { title: "Marshall Defense", description: DEFENSE.description };

export default function DefensePage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#050505", color: "white" }}>
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center p-10">
        <div className="text-center max-w-xl">
          <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "11px", letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--color-defense)", marginBottom: "16px" }}>
            Coming Soon
          </p>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "64px", lineHeight: 1, letterSpacing: "0.06em", marginBottom: "24px" }}>
            Marshall Defense
          </h1>
          <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: "32px" }}>{DEFENSE.description}</p>
          <a href={DEFENSE.href} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "12px 24px", borderRadius: "100px", background: "var(--color-defense)", color: "white", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none" }}>
            Visit marshall-defense.com &#8594;
          </a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}