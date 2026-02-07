import type { Config } from "tailwindcss";


const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#edbc1d",
        "background-light": "#fcfbf8",
        "background-dark": "#1a1814",
        "cream-sidebar": "#f8f5ee",
        "text-dark": "#1b180d",
        "text-accent": "#9a884c",
        "border-light": "#e7e2cf",
        "border-dark": "#3d3828",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"],
        "serif": ["Playfair Display", "serif"],
      },
      borderRadius: {
        "lg": "0.5rem", 
        "xl": "0.75rem", 
        "2xl": "1rem"
      }
    },
  },
  plugins: [],
};
export default config;
