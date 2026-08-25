import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: "#08090C",
        carbon: "#0E1015",
        steel: "#14171E",
        line: "#23262F",
        smoke: "#8E95A3",
        chalk: "#F3F5F9",
        /* Neon blue carries the whole brand — it must read on black and as a
           background with black text sitting on it. */
        neon: {
          DEFAULT: "#00A3FF",
          bright: "#5CC8FF",
          deep: "#0057FF",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        signature: ["var(--font-signature)", "cursive"],
      },
      letterSpacing: {
        tight2: "-0.02em",
        wide2: "0.16em",
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      maxWidth: {
        measure: "66ch",
      },
      boxShadow: {
        neon: "0 20px 60px -20px rgba(0, 163, 255, 0.55)",
        "neon-sm": "0 12px 36px -14px rgba(0, 163, 255, 0.5)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeReverse: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        ping2: {
          "0%": { transform: "scale(1)", opacity: "0.7" },
          "70%, 100%": { transform: "scale(2.4)", opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-reverse": "marqueeReverse 38s linear infinite",
        ping2: "ping2 2.6s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
