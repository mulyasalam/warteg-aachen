import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        cream: {
          50: "#FBF7EF",
          100: "#F5EFE2",
          200: "#EBE1CB",
          300: "#DDCDA8",
        },
        cocoa: {
          400: "#2D8F66",
          500: "#0F7A4B",
          600: "#00693E",
          700: "#003D24",
        },
        terra: {
          400: "#D08A55",
          500: "#B86A3C",
          600: "#9A5530",
        },
        turmeric: {
          400: "#E2B860",
          500: "#D4A547",
          600: "#B3892F",
        },
        sage: {
          400: "#A8B89A",
          500: "#8FA37D",
        },
        border: "rgb(var(--border) / <alpha-value>)",
        input: "rgb(var(--border) / <alpha-value>)",
        ring: "rgb(var(--terra-500) / <alpha-value>)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slow-pan": {
          "0%": { transform: "scale(1.08) translateX(0)" },
          "100%": { transform: "scale(1.15) translateX(-2%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fade-in 1.2s ease-out forwards",
        "slow-pan": "slow-pan 18s ease-in-out infinite alternate",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
