// types/index.ts
// ─────────────────────────────────────────────
// Central types used across the project.
// Add to this file as the site grows.
// ─────────────────────────────────────────────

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
  /** Path inside /public/images/ */
  heroImage: string;
  /** Path inside /public/images/logos/ */
  logo: string;
}
