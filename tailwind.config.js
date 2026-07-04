/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        fnc: {
          black: "#050607",
          ink: "#0A0E12",
          line: "rgba(255,255,255,0.12)",
          neon: "#26FF8C",
          blue: "#36A3FF",
          gold: "#F6C35B",
        },
      },
      boxShadow: {
        premium: "0 24px 80px rgba(0, 0, 0, 0.45)",
        glow: "0 0 36px rgba(38, 255, 140, 0.22)",
      },
      backgroundImage: {
        "metal-grid":
          "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
