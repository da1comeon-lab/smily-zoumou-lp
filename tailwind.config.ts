import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#f7f4ee",
        linen: "#ede8dd",
        almond: "#d9d0bd",
        cocoa: "#575046",
        walnut: "#21312a",
        blush: "#b98a5e",
        sage: "#52705c",
        line: "#06c755",
        gold: "#b08d57"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic UI", "Yu Gothic", "Meiryo", "sans-serif"],
        serif: ["var(--font-serif)", "Hiragino Mincho ProN", "Hiragino Mincho Pro", "Yu Mincho", "YuMincho", "serif"]
      },
      boxShadow: {
        soft: "0 10px 30px rgba(33, 49, 42, 0.08)",
        card: "0 1px 2px rgba(33, 49, 42, 0.05), 0 8px 24px rgba(33, 49, 42, 0.05)"
      }
    }
  },
  plugins: []
};

export default config;
