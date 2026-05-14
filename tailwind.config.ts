import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8F7F5",
        foreground: "#0F172A",
        primary: "#0D9488",
        "primary-dark": "#0F766E",
        accent: "#D4AF37",
        neutral: "#6B7280",
        "border-light": "#E5E7EB",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
      },
      spacing: {
        "safe-left": "max(1.5rem, env(safe-area-inset-left))",
        "safe-right": "max(1.5rem, env(safe-area-inset-right))",
      },
    },
  },
  plugins: [],
} satisfies Config;
