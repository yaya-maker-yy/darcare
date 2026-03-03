import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5ED",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          900: "#1E3A8A",
        },
        gold: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#D97706",
          700: "#B45309",
        },
        medical: {
          teal: "#0D9488",
          "teal-light": "#CCFBF1",
        },
        provider: {
          primary: "#4F46E5",
          light: "#EEF2FF",
          dark: "#3730A3",
        },
        surface: "#F8FAFC",
      },
      fontFamily: {
        sans: ["Inter", "Noto Sans Arabic", "sans-serif"],
        arabic: ["Noto Sans Arabic", "Tajawal", "sans-serif"],
      },
      borderRadius: {
        card: "16px",
        button: "12px",
      },
      keyframes: {
        pulse_ring: {
          "0%, 100%": { transform: "scale(0.8)", opacity: "0.5" },
          "50%": { transform: "scale(1.2)", opacity: "0.2" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(245,158,11,0.3)" },
          "50%": { boxShadow: "0 0 0 8px rgba(245,158,11,0)" },
        },
      },
      animation: {
        pulse_ring: "pulse_ring 2s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
