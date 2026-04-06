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
        background: "#0d0e14",
        panel: "#1a1b23",
        panelHover: "#22232e",
        accent: "#F0B90B",
        accentHover: "#d9a609",
        buy: "#0ecb81",
        sell: "#f6465d",
        textPrimary: "#EAECEF",
        textSecondary: "#848E9C",
        border: "#2b3139",
      },
      fontFamily: {
        sans: ['var(--font-syne)', 'sans-serif'],
        mono: ['var(--font-ibm-plex-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;
