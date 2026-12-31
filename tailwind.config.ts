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
        primary: {
          DEFAULT: "#6D3FE0",
          dark: "#4B23B0",
          soft: "#EFE8FF",
          border: "#E3D8FF",
        },
        brandOrange: {
          DEFAULT: "#FF8A3D",
          dark: "#D9661C",
          soft: "#FFEBDD",
          text: "#B4480A",
          on: "#3A1600",
        },
        brandGreen: {
          DEFAULT: "#34C774",
          dark: "#1F9A52",
          soft: "#DDF6E8",
          text: "#157A3F",
          on: "#06331A",
        },
        ink: "#2A1F4D",
        muted: "#6B6488",
        line: "#ECE6FA",
        surfaceSubtle: "#FBF9FF",
      },
      fontFamily: {
        heading: ["var(--font-baloo)", "system-ui", "sans-serif"],
        body: ["var(--font-be-vietnam)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "btn-primary": "0 4px 0 #4B23B0, 0 10px 22px rgba(109, 63, 224, 0.28)",
        "btn-orange": "0 4px 0 #D9661C, 0 10px 22px rgba(255, 138, 61, 0.28)",
        "btn-green": "0 4px 0 #1F9A52, 0 10px 22px rgba(52, 199, 116, 0.25)",
        "btn-outline": "0 3px 0 #E3D8FF",
        "ls-card": "0 4px 0 #EDE6FF, 0 12px 28px rgba(76, 47, 160, 0.08)",
        "ls-card-lg": "0 6px 0 #E5DCFF, 0 22px 48px rgba(76, 47, 160, 0.12)",
      },
      borderRadius: {
        card: "20px",
        cardLg: "26px",
        btn: "16px",
      },
    },
  },
  plugins: [],
};

export default config;
