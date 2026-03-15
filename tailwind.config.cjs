/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        surface: "#0f172a",
        accentTarkov: "#22d3ee",
        accentHunt: "#f97316",
        accentGrayZone: "#a855f7",
        accentArenaBreakout: "#4ade80",
        accentArcRaiders: "#facc15",
        accentMarathon: "#fb7185"
      }
    }
  },
  plugins: []
};
