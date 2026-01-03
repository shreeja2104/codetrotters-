import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "brand-ink": "#0f1c2d",
        "brand-amber": "#f5a524",
        "brand-sand": "#f7f1e8",
        "brand-teal": "#198f8b"
      },
      fontFamily: {
        display: ["\"Playfair Display\"", "serif"],
        sans: ["\"Space Grotesk\"", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 20px 45px -20px rgba(25, 143, 139, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;
