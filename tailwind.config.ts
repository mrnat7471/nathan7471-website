import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f6efe4",
        card: "#fffaf3",
        line: "#e6d6c2",
        ink: "#3a2a22",
        soft: "#5b463b",
        faint: "#7a6253",
        // darker than the mockup's #b5552f so text links pass WCAG AA on paper
        clay: "#a3471f",
        biro: "#2b3f6b",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
    },
  },
};

export default config;
