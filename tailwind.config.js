/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0A0A0C",
        surface: "#131316",
        surface2: "#1B1B1F",
        line: "#26262B",
        line2: "#333338",
        ink: "#ECECEF",
        muted: "#98989F",
        faint: "#5D5D64",
        gold: {
          DEFAULT: "#C9A468",
          soft: "#E4C88C",
          dim: "#8A7047",
        },
        cyan: {
          DEFAULT: "#54E0D0",
          soft: "#9DF0E6",
          dim: "#2E8A80",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      maxWidth: {
        content: "1240px",
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
