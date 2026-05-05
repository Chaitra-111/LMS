import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17212b",
        mist: "#eef3f4",
        lagoon: "#0f766e",
        coral: "#e85d4f",
        maize: "#f4b740",
      },
      boxShadow: {
        soft: "0 18px 55px rgba(23, 33, 43, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
