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
        display:   ["'Inter'", "sans-serif"],
        condensed: ["'Inter'", "sans-serif"],
        body:      ["'Inter'", "sans-serif"],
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