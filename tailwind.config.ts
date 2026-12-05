import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/layout/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/ui/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        graphite: {
          950: "#171A1F",
          900: "#1D2026",
          850: "#23272E",
          800: "#2A2F38",
          750: "#323843",
          700: "#3D4451",
        },
        metallic: {
          100: "#F4F6F9",
          200: "#DFE3EA",
          300: "#B8C0CC",
          400: "#8F98A8",
          500: "#6B7484",
        },
        steel: {
          400: "#F2C14E",
          500: "#D9A93A",
        },
      },
      backgroundImage: {
        "metallic-sheen":
          "linear-gradient(135deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.03) 48%, rgba(255,255,255,0.08) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
