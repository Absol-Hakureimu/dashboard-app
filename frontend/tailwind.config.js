/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0B1120",
        surface: "#141B2D",
        surfaceHover: "#1B2438",
        border: "#232B3D",
        ink: "#E2E8F0",
        muted: "#7B8AA6",
        gain: "#3ECF8E",
        loss: "#F2545B",
        highlight: "#F5B942",
      },
      fontFamily: {
        mono: ["IBM Plex Mono", "monospace"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
