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