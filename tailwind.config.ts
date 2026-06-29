import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ecfdf5",
          100: "#d1fae5",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#022c22",
        },
        accent: {
          50: "#fff1f2",
          100: "#ffe4e6",
          500: "#f43f5e",
          600: "#e11d48",
          700: "#be123c",
        },
        paper: {
          50: "#fbfaf5",
          100: "#f4f1e8",
          200: "#e7e1d2",
        },
      },
      boxShadow: {
        soft: "0 18px 48px -30px rgba(2, 44, 34, 0.36)",
        crisp: "8px 8px 0 0 rgba(2, 44, 34, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
