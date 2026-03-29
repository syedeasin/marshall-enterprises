import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { ENERGY } from "@/data/site";

export const metadata: Metadata = { title: "Marshall Energy", description: ENERGY.description };

export default function EnergyPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#050505", color: "white" }}>
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center p-10">
        <div className="text-center max-w-xl">
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--color-energy)", marginBottom: "16px" }}>
            Coming Soon
          </p>
          <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: "64px", lineHeight: 1, letterSpacing: "0.06em", marginBottom: "24px" }}>
            Marshall Energy
          </h1>
          <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: "32px" }}>{ENERGY.description}</p>
          <a href={ENERGY.href} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "12px 24px", borderRadius: "100px", border: "2px solid rgba(255,255,255,0.7)", color: "white", fontFamily: "'Inter', sans-serif", fontSize: "13px", letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none" }}>
            Visit marshallenco.com &#8594;
          </a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}