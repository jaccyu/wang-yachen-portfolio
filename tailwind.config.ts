import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#fbf7ef",
        linen: "#fffdf8",
        sage: {
          50: "#eef5ee",
          100: "#dceadf",
          300: "#9db79f",
          500: "#6f9275",
          700: "#49674f"
        },
        bluegray: {
          50: "#f3f7f8",
          100: "#e4edf0",
          300: "#a6bbc4",
          600: "#516a75",
          800: "#2f4249"
        },
        apricot: {
          50: "#fff4e7",
          100: "#ffe4c6",
          300: "#f7bd7d",
          500: "#e89546"
        }
      },
      boxShadow: {
        soft: "0 20px 60px rgba(64, 80, 69, 0.10)",
        card: "0 12px 35px rgba(79, 98, 83, 0.08)"
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem"
      }
    }
  },
  plugins: []
};

export default config;
