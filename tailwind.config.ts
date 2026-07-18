import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#f5f8ef",
          100: "#e8efd9",
          500: "#5f8f3f",
          700: "#365a25",
          900: "#203318"
        },
        ink: "#182118"
      },
      boxShadow: {
        soft: "0 20px 55px rgba(24, 33, 24, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
