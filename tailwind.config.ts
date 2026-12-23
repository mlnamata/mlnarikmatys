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
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        float: "0 1px 2px rgba(8, 9, 12, 0.06), 0 12px 32px -8px rgba(8, 9, 12, 0.22)",
      },
      maxWidth: {
        measure: "66ch",
      },
    },
  },
  plugins: [],
};

export default config;
