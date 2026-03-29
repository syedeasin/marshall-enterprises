// lib/utils.ts
// ─────────────────────────────────────────
// Shared utility / helper functions.
// ─────────────────────────────────────────

import type { Business } from "@/types";

/** Merge class names (lightweight clsx replacement) */
export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Return accent color CSS variable name for a given business */
export function businessColor(id: Business): string {
  return id === "defense" ? "var(--color-defense)" : "var(--color-energy)";
}
