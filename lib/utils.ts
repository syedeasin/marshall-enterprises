import type { Business } from "@/types";

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function businessColor(id: Business): string {
  return id === "defense" ? "var(--color-defense)" : "var(--color-energy)";
}