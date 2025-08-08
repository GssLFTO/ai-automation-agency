import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        gold: {
          50: "#FFFAE6",
          100: "#FFF3C2",
          200: "#FFE68A",
          300: "#FFD34D",
          400: "#F5C132",
          500: "#E6B325",
          600: "#C99A1E",
          700: "#A17A18",
          800: "#7A5C12",
          900: "#4D3A0B",
        },
        onyx: "#0A0A0A",
        night: "#0e0e10",
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(230,179,37,0.35), 0 8px 24px rgba(230,179,37,0.12)",
      },
      backgroundImage: {
        'gold-radial':
          "radial-gradient(1200px 600px at 50% -20%, rgba(230,179,37,0.12), transparent 60%)",
      },
    },
  },
  plugins: [],
};
export default config;
