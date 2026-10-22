import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0B1E",
        surface: "#111236",
        surface2: "#181942",
        accent: "#C084FC",
        accentBright: "#E879F9",
        accentSoft: "#F3E8FF",
        lavender: "#A78BFA",
        textPrimary: "#F5F3FF",
        textSecondary: "#9B8EC4",
        textTertiary: "#5B5280",
        navy: "#08091A",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
