import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#1f2937",
          accent: "#b38b59",
          bg: "#f8f7f4"
        }
      }
    }
  },
  plugins: []
};

export default config;
