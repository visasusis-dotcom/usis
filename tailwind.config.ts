import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eaf2fb",
          100: "#cfe0f4",
          200: "#a6c5e8",
          300: "#6ea2d6",
          400: "#3a82c5",
          500: "#1976d2",
          600: "#0a4b8c",
          700: "#083b6f",
          800: "#062c52",
          900: "#041d36",
        },
        accent: {
          400: "#ffc233",
          500: "#f0a500",
          600: "#d99100",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system", "BlinkMacSystemFont", "Segoe UI",
          "Roboto", "Helvetica Neue", "Arial", "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
