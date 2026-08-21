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
        cedar: {
          primary: "#164E45",
          "primary-dark": "#0F3A33",
          secondary: "#8FB9A8",
          mint: "#EAF5F0",
          cream: "#FCFAF5",
          charcoal: "#172321",
          white: "#FFFFFF",
          slate: "#3D4F4B",
          muted: "#5C6E6A",
          border: "rgba(22, 78, 69, 0.12)",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Libre Baskerville", "Georgia", "serif"],
      },
      fontSize: {
        "cw-body": ["1.0625rem", { lineHeight: "1.7" }],
        "cw-lead": ["1.1875rem", { lineHeight: "1.65" }],
        "cw-h1": [
          "clamp(2.5rem, 4.5vw + 1rem, 3.75rem)",
          { lineHeight: "1.08", letterSpacing: "-0.02em" },
        ],
        "cw-h2": [
          "clamp(1.875rem, 3vw + 0.75rem, 2.625rem)",
          { lineHeight: "1.12", letterSpacing: "-0.02em" },
        ],
        "cw-h3": [
          "clamp(1.25rem, 1.5vw + 0.75rem, 1.5rem)",
          { lineHeight: "1.3" },
        ],
      },
      maxWidth: {
        content: "1280px",
      },
      borderRadius: {
        card: "1.25rem",
        image: "1.75rem",
      },
      boxShadow: {
        soft: "0 4px 24px -6px rgba(22, 78, 69, 0.08)",
        card: "0 12px 40px -12px rgba(22, 78, 69, 0.12)",
        lift: "0 20px 48px -16px rgba(22, 78, 69, 0.14)",
        float: "0 16px 48px -12px rgba(22, 78, 69, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
