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
      },
      maxWidth: {
        measure: "66ch",
      },
    },
  },
  plugins: [],
};

export default config;
