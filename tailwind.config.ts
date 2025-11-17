import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef7ff",
          100: "#d9ebff",
          200: "#b4d3ff",
          300: "#84b5ff",
          400: "#528eff",
          500: "#2a66ff",
          600: "#1c48db",
          700: "#1a3ab0",
          800: "#192f89",
          900: "#172970"
        }
      }
    }
  },
  plugins: [typography]
};

export default config;
