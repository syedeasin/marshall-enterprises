// data/site.ts
// ─────────────────────────────────────────────────────────────────
// Single source of truth for all site content.
// Update copy, links, and image paths here — components read from this.
// ─────────────────────────────────────────────────────────────────

import type { BusinessConfig, NavLink } from "@/types";

// ── Global site meta ───────────────────────────────────────────
export const SITE = {
  name: "Marshall Enterprises",
  tagline: "Resourcing Made Easy",
  description:
    "Marshall Enterprises operates two world-class businesses: Marshall Defense and Marshall Energy — both trusted to deliver mission-critical solutions.",
  url: "https://marshallenterprises.com", // update when live
  email: "info@marshallenterprises.com",
  phone: "",
};

// ── Navigation links (shared header/footer) ───────────────────
export const NAV_LINKS: NavLink[] = [
  { label: "Home",    href: "/" },
  { label: "Defense", href: "/defense" },
  { label: "Energy",  href: "/energy" },
  { label: "About",   href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ── Business configs ───────────────────────────────────────────
// heroImage and logo paths are relative to /public/
// Replace placeholder strings with your actual filenames after upload.
export const BUSINESSES: BusinessConfig[] = [
  {
    id: "defense",
    name: "Marshall Defense",
    tagline: "Military & Sporting Goods",
    description:
      "Trusted to meet mission-critical requirements, we deliver superior products and understand your needs — providing the highest standard of service.",
    href: "http://marshall-defense.com/",
    cta: "Visit Marshall Defense",
    heroImage: "/images/defense/marshall-defense-bg.png",         // ← upload your photo here
    logo: "/images/logos/marshallDefenseLogo.png",    // ← upload your logo here
  },
  {
    id: "energy",
    name: "Marshall Energy",
    tagline: "Energy & Industrial Supply",
    description:
      "Trusted to meet mission-critical requirements, we deliver superior products and understand your needs — providing the highest standard of service.",
    href: "http://marshallenco.com/",
    cta: "Visit Marshall Energy",
    heroImage: "/images/energy/marshall-energy-bg.png",          // ← upload your photo here
    logo: "/images/logos/marshallDefenseLogo.png",     // ← upload your logo here
  },
];

// Convenience accessors
export const DEFENSE = BUSINESSES[0];
export const ENERGY  = BUSINESSES[1];
