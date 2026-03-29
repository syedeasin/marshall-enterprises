# setup.ps1
# Run this from your project root:
#   F:\Client Projects\Marshall\Marshall Enterprises> .\setup.ps1
#
# It creates every folder and file the project needs.
# Safe to re-run — existing files will be overwritten.

$root = $PSScriptRoot

# ── Create all directories ─────────────────────────────────────
$dirs = @(
  "app\defense",
  "app\energy",
  "app\about",
  "app\contact",
  "components\ui",
  "components\layout",
  "components\sections",
  "components\defense",
  "components\energy",
  "data",
  "types",
  "lib",
  "hooks",
  "styles",
  "public\images\logos",
  "public\images\defense",
  "public\images\energy",
  "public\images\shared",
  "public\fonts",
  "public\icons"
)

foreach ($d in $dirs) {
  $path = Join-Path $root $d
  if (-not (Test-Path $path)) {
    New-Item -ItemType Directory -Path $path -Force | Out-Null
    Write-Host "  created  $d" -ForegroundColor DarkGray
  }
}

# ── Helper: write file ─────────────────────────────────────────
function Write-File($rel, $content) {
  $full = Join-Path $root $rel
  [System.IO.File]::WriteAllText($full, $content, [System.Text.Encoding]::UTF8)
  Write-Host "  wrote    $rel" -ForegroundColor Cyan
}

# ══════════════════════════════════════════════════════════════
# styles/globals.css
# ══════════════════════════════════════════════════════════════
Write-File "styles\globals.css" @'
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --color-black:      #050505;
  --color-white:      #ffffff;
  --color-defense:    #1a8cff;
  --color-defense-dk: #0f6fd4;
  --color-energy:     #ff9d2a;
  --color-energy-dk:  #e07800;
  --color-gray-line:  rgba(255,255,255,0.12);
  --radius-card:      18px;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background-color: var(--color-black);
  color: var(--color-white);
  font-family: 'Barlow', sans-serif;
  -webkit-font-smoothing: antialiased;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

.animate-fade-up { animation: fadeUp 0.7s ease both; }

.grain-overlay {
  position: fixed; inset: 0; pointer-events: none; z-index: 1; opacity: 0.035;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  background-size: 180px;
}
'@

# ══════════════════════════════════════════════════════════════
# types/index.ts
# ══════════════════════════════════════════════════════════════
Write-File "types\index.ts" @'
export type Business = "defense" | "energy";

export interface NavLink {
  label: string;
  href: string;
}

export interface BusinessConfig {
  id: Business;
  name: string;
  tagline: string;
  description: string;
  href: string;
  cta: string;
  heroImage: string;
  logo: string;
}
'@

# ══════════════════════════════════════════════════════════════
# data/site.ts
# ══════════════════════════════════════════════════════════════
Write-File "data\site.ts" @'
import type { BusinessConfig, NavLink } from "@/types";

export const SITE = {
  name: "Marshall Enterprises",
  tagline: "Resourcing Made Easy",
  description: "Marshall Enterprises operates two world-class businesses: Marshall Defense and Marshall Energy.",
  url: "https://marshallenterprises.com",
  email: "info@marshallenterprises.com",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home",    href: "/" },
  { label: "Defense", href: "/defense" },
  { label: "Energy",  href: "/energy" },
  { label: "About",   href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const BUSINESSES: BusinessConfig[] = [
  {
    id: "defense",
    name: "Marshall Defense",
    tagline: "Military & Sporting Goods",
    description: "Trusted to meet mission-critical requirements, we deliver superior products and understand your needs — providing the highest standard of service.",
    href: "http://marshall-defense.com/",
    cta: "Visit Marshall Defense",
    heroImage: "/images/defense/hero.jpg",
    logo: "/images/logos/marshall-defense.svg",
  },
  {
    id: "energy",
    name: "Marshall Energy",
    tagline: "Energy & Industrial Supply",
    description: "Trusted to meet mission-critical requirements, we deliver superior products and understand your needs — providing the highest standard of service.",
    href: "http://marshallenco.com/",
    cta: "Visit Marshall Energy",
    heroImage: "/images/energy/hero.jpg",
    logo: "/images/logos/marshall-energy.svg",
  },
];

export const DEFENSE = BUSINESSES[0];
export const ENERGY  = BUSINESSES[1];
'@

# ══════════════════════════════════════════════════════════════
# lib/utils.ts
# ══════════════════════════════════════════════════════════════
Write-File "lib\utils.ts" @'
import type { Business } from "@/types";

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function businessColor(id: Business): string {
  return id === "defense" ? "var(--color-defense)" : "var(--color-energy)";
}
'@

# ══════════════════════════════════════════════════════════════
# components/ui/LogoMark.tsx
# ══════════════════════════════════════════════════════════════
Write-File "components\ui\LogoMark.tsx" @'
interface LogoMarkProps {
  size?: number;
  className?: string;
}

export default function LogoMark({ size = 48, className = "" }: LogoMarkProps) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 48 48"
      fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true" className={className}
    >
      <circle cx="24" cy="24" r="23" stroke="white" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="19" stroke="white" strokeWidth="0.6" opacity="0.35" />
      <text x="24" y="30" textAnchor="middle"
        fontFamily="'Bebas Neue', sans-serif" fontSize="18" fill="white" letterSpacing="1">
        ME
      </text>
    </svg>
  );
}
'@

# ══════════════════════════════════════════════════════════════
# components/layout/SiteHeader.tsx
# ══════════════════════════════════════════════════════════════
Write-File "components\layout\SiteHeader.tsx" @'
import Link from "next/link";
import LogoMark from "@/components/ui/LogoMark";
import { SITE } from "@/data/site";

export default function SiteHeader() {
  return (
    <header className="relative z-10 flex-shrink-0 flex items-center justify-center px-10 py-[22px] border-b border-white/[0.12] animate-fade-up">
      <Link href="/" className="flex items-center gap-3.5 no-underline">
        {/*
          LOGO SWAP: once you upload /public/images/logos/marshall-enterprises.svg, replace
          <LogoMark size={48} /> with:
          <Image src="/images/logos/marshall-enterprises.svg" alt="Marshall Enterprises" width={48} height={48} priority />
        */}
        <LogoMark size={48} />
        <div className="flex flex-col leading-none">
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "26px", letterSpacing: "0.18em", color: "white" }}>
            {SITE.name}
          </span>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "9.5px", letterSpacing: "0.35em", color: "rgba(255,255,255,0.45)", marginTop: "3px", textTransform: "uppercase" }}>
            {SITE.tagline}
          </span>
        </div>
      </Link>
    </header>
  );
}
'@

# ══════════════════════════════════════════════════════════════
# components/layout/SiteFooter.tsx
# ══════════════════════════════════════════════════════════════
Write-File "components\layout\SiteFooter.tsx" @'
import { SITE } from "@/data/site";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 flex-shrink-0 text-center px-5 py-[10px] pb-3.5" style={{ animation: "fadeUp 0.6s 400ms ease both" }}>
      <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)" }}>
        &copy; {year} {SITE.name} &nbsp;&middot;&nbsp; All Rights Reserved
      </p>
    </footer>
  );
}
'@

# ══════════════════════════════════════════════════════════════
# components/sections/BusinessCard.tsx
# ══════════════════════════════════════════════════════════════
Write-File "components\sections\BusinessCard.tsx" @'
"use client";
import type { BusinessConfig } from "@/types";
import LogoMark from "@/components/ui/LogoMark";

interface BusinessCardProps {
  business: BusinessConfig;
  delay?: string;
}

export default function BusinessCard({ business, delay = "0ms" }: BusinessCardProps) {
  const isDefense = business.id === "defense";

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.boxShadow = isDefense
      ? "0 30px 80px rgba(26,140,255,0.22), 0 0 0 1px rgba(26,140,255,0.3)"
      : "0 30px 80px rgba(255,140,30,0.18), 0 0 0 1px rgba(255,140,30,0.25)";
    e.currentTarget.style.transform = "translateY(-6px)";
  };
  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.boxShadow = "none";
    e.currentTarget.style.transform = "translateY(0)";
  };

  return (
    <a
      href={business.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative block overflow-hidden animate-fade-up"
      style={{
        borderRadius: "18px",
        animationDelay: delay,
        transition: "transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease",
        minHeight: "280px",
      }}
    >
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
        style={{
          backgroundImage: `url('${business.heroImage}')`,
          backgroundColor: isDefense ? "#0a0f1e" : "#1a0e00",
        }}
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: isDefense
            ? "linear-gradient(160deg, rgba(0,10,30,0.35) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.92) 100%)"
            : "linear-gradient(160deg, rgba(20,10,0,0.35) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.92) 100%)",
        }}
      />

      {/* Top-left logo watermark */}
      <div className="absolute top-[22px] left-[22px] z-10 flex items-center gap-2.5 opacity-90">
        <LogoMark size={36} />
        <div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "16px", letterSpacing: "0.15em", color: "white", lineHeight: 1 }}>
            Marshall Enterprises
          </div>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "7px", letterSpacing: "0.3em", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>
            — {isDefense ? "Defense" : "Energy"} —
          </div>
        </div>
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-7 pb-[26px]">
        {/* Eyebrow */}
        <div
          className="opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 mb-2"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "10px",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: isDefense ? "var(--color-defense)" : "var(--color-energy)",
          }}
        >
          {business.tagline}
        </div>

        {/* Title */}
        <h2
          className="text-white leading-[0.95] tracking-[0.06em] mb-3"
          style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(28px, 3.2vw, 46px)" }}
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

        {/* CTA */}
        <span
          className="inline-flex items-center gap-2.5 rounded-full font-semibold uppercase cursor-pointer transition-all duration-200"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "13px",
            letterSpacing: "0.12em",
            padding: "11px 22px",
            ...(isDefense
              ? { background: "var(--color-defense)", color: "white", border: "none" }
              : { background: "transparent", color: "white", border: "2px solid rgba(255,255,255,0.7)" }),
          }}
        >
          {business.cta}
          <span className="transition-transform duration-200 group-hover:translate-x-1">&#8594;</span>
        </span>
      </div>
    </a>
  );
}
'@

# ══════════════════════════════════════════════════════════════
# app/layout.tsx
# ══════════════════════════════════════════════════════════════
Write-File "app\layout.tsx" @'
import type { Metadata } from "next";
import "@/styles/globals.css";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="grain-overlay" aria-hidden />
        {children}
      </body>
    </html>
  );
}
'@

# ══════════════════════════════════════════════════════════════
# app/page.tsx  (homepage)
# ══════════════════════════════════════════════════════════════
Write-File "app\page.tsx" @'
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
      className="relative flex flex-col"
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: "radial-gradient(ellipse 60% 50% at 25% 50%, rgba(26,140,255,0.07) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 75% 50%, rgba(255,140,30,0.05) 0%, transparent 70%), #050505",
      }}
    >
      <SiteHeader />

      <main className="relative z-10 flex-1 flex items-center justify-center min-h-0 px-10 py-7 max-md:px-6 max-md:py-5 max-sm:px-4 max-sm:py-4">
        <div
          className="grid w-full max-md:gap-3"
          style={{
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "20px",
            maxWidth: "1200px",
            height: "100%",
            maxHeight: "580px",
          }}
        >
          {BUSINESSES.map((biz, i) => (
            <BusinessCard key={biz.id} business={biz} delay={`${i * 130 + 150}ms`} />
          ))}
        </div>
      </main>

      <SiteFooter />

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 900px) {
          body { overflow: auto !important; }
          div[style*="height: 100vh"] { height: auto !important; min-height: 100vh !important; overflow: visible !important; }
          main > div { max-height: none !important; height: auto !important; }
        }
        @media (max-width: 600px) {
          main > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
'@

# ══════════════════════════════════════════════════════════════
# app/defense/page.tsx
# ══════════════════════════════════════════════════════════════
Write-File "app\defense\page.tsx" @'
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
'@

# ══════════════════════════════════════════════════════════════
# app/energy/page.tsx
# ══════════════════════════════════════════════════════════════
Write-File "app\energy\page.tsx" @'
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
          <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "11px", letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--color-energy)", marginBottom: "16px" }}>
            Coming Soon
          </p>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "64px", lineHeight: 1, letterSpacing: "0.06em", marginBottom: "24px" }}>
            Marshall Energy
          </h1>
          <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: "32px" }}>{ENERGY.description}</p>
          <a href={ENERGY.href} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "12px 24px", borderRadius: "100px", border: "2px solid rgba(255,255,255,0.7)", color: "white", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none" }}>
            Visit marshallenco.com &#8594;
          </a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
'@

# ══════════════════════════════════════════════════════════════
# app/about/page.tsx
# ══════════════════════════════════════════════════════════════
Write-File "app\about\page.tsx" @'
import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "About", description: `About ${SITE.name}` };

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#050505", color: "white" }}>
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center p-10">
        <div className="text-center max-w-2xl">
          <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "11px", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "16px" }}>
            Our Story
          </p>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "64px", lineHeight: 1, letterSpacing: "0.06em", marginBottom: "24px" }}>
            About {SITE.name}
          </h1>
          <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>
            Marshall Enterprises operates two world-class businesses trusted to deliver
            mission-critical solutions across defense and energy sectors.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
'@

# ══════════════════════════════════════════════════════════════
# app/contact/page.tsx
# ══════════════════════════════════════════════════════════════
Write-File "app\contact\page.tsx" @'
import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: `Contact ${SITE.name}` };

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#050505", color: "white" }}>
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center p-10">
        <div className="text-center max-w-xl">
          <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "11px", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "16px" }}>
            Get In Touch
          </p>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "64px", lineHeight: 1, letterSpacing: "0.06em", marginBottom: "24px" }}>
            Contact Us
          </h1>
          {SITE.email && (
            <a href={`mailto:${SITE.email}`} style={{ color: "rgba(255,255,255,0.6)", fontSize: "18px", textDecoration: "none" }}>
              {SITE.email}
            </a>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
'@

# ══════════════════════════════════════════════════════════════
# tailwind.config.ts
# ══════════════════════════════════════════════════════════════
Write-File "tailwind.config.ts" @'
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        defense: { primary: "#1a8cff", dark: "#0f6fd4" },
        energy:  { primary: "#ff9d2a", dark: "#e07800" },
      },
      fontFamily: {
        display:   ["'Bebas Neue'", "sans-serif"],
        condensed: ["'Barlow Condensed'", "sans-serif"],
        body:      ["'Barlow'", "sans-serif"],
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
'@

# ══════════════════════════════════════════════════════════════
# next.config.js
# ══════════════════════════════════════════════════════════════
Write-File "next.config.js" @'
/** @type {import("next").NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
  },
};
module.exports = nextConfig;
'@

# ══════════════════════════════════════════════════════════════
# postcss.config.js
# ══════════════════════════════════════════════════════════════
Write-File "postcss.config.js" @'
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
'@

# ══════════════════════════════════════════════════════════════
# public/images/UPLOAD_GUIDE.md
# ══════════════════════════════════════════════════════════════
Write-File "public\images\UPLOAD_GUIDE.md" @'
# Asset Upload Guide

Drop your files into the folders below, then update `data/site.ts` if filenames differ.

## Logos  →  public/images/logos/
- marshall-enterprises.svg   (main header logo)
- marshall-defense.svg       (defense card watermark)
- marshall-energy.svg        (energy card watermark)

## Defense photos  →  public/images/defense/
- hero.jpg   (card background, 1400x900px recommended)

## Energy photos  →  public/images/energy/
- hero.jpg   (card background, 1400x900px recommended)

## Shared  →  public/images/shared/
- og-image.jpg   (1200x630px, for social sharing)
- favicon.ico    (place directly at /public/favicon.ico)

After uploading logos, swap <LogoMark /> for <Image /> in:
- components/layout/SiteHeader.tsx
- components/sections/BusinessCard.tsx
'@

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Setup complete! All files created." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "  Next steps:" -ForegroundColor Yellow
Write-Host "  1. npm run dev" -ForegroundColor White
Write-Host "  2. Open http://localhost:3000" -ForegroundColor White
Write-Host ""
