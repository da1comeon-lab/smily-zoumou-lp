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
        cream: "#faf7f1",
        linen: "#f2ebdf",
        almond: "#ddd2bf",
        cocoa: "#4a4239",
        walnut: "#3e362e",
        blush: "#a98a68",
        sage: "#7d8471",
        line: "#06c755",
        gold: "#a98a68"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic UI", "Yu Gothic", "Meiryo", "sans-serif"],
        serif: ["var(--font-serif)", "Hiragino Mincho ProN", "Hiragino Mincho Pro", "Yu Mincho", "YuMincho", "serif"]
      },
      boxShadow: {
        soft: "0 10px 30px rgba(62, 54, 46, 0.08)",
        card: "0 1px 2px rgba(62, 54, 46, 0.05), 0 8px 24px rgba(62, 54, 46, 0.05)"
      }
    }
  },
  plugins: []
};

export default config;
