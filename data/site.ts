import type { BusinessConfig, NavLink } from "@/types";

export const SITE = {
  name: "Marshall Enterprises",
  tagline: "Resourcing Made Easy",
  description: "Marshall Enterprises operates two world-class businesses: Marshall Defense and Marshall Energy.",
  url: "https://marshallenterprisesgroup.com/",
  ogImage: "/og-image.jpg",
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
    description: "Tactical superiority through advanced engineering & intelligence integration",
    href: "http://marshall-defense.com/",
    cta: "Visit Marshall Defense",
    heroImage: "/images/defense/marshall-defense-bg.png",
    logo: "/images/logos/marshallDefenseLogo.png",
  },
  {
    id: "energy",
    name: "Marshall Energy",
    tagline: "Energy & Industrial Supply",
    description: "Pioneering the next frontier of net-zero industrial infrastructure",
    href: "http://marshallenco.com/",
    cta: "Visit Marshall Energy",
    heroImage: "/images/energy/marshall-energy-bg.png",
    logo: "/images/energy/MarshallEnterprisesLogo.png",
  },
];

export const DEFENSE = BUSINESSES[0];
export const ENERGY  = BUSINESSES[1];