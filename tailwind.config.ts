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
        obsidian: "#0A0A0B",
        charcoal: "#141416",
        smoke: "#2A2A2E",
        offwhite: "#EDEDED",
        accent: "#C77A2D",
        accentSoft: "#E59A4A",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["clamp(2.5rem, 6vw, 4.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "headline": ["clamp(1.5rem, 3vw, 2.25rem)", { lineHeight: "1.25" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6" }],
        "body": ["1rem", { lineHeight: "1.6" }],
        "caption": ["0.875rem", { lineHeight: "1.5" }],
        "overline": ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.12em" }],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-in-up": "fadeInUp 0.5s ease-out forwards",
        "slide-in-right": "slideInRight 0.4s ease-out forwards",
        "scale-in": "scaleIn 0.35s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(12px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.97)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-warm": "linear-gradient(135deg, #0A0A0B 0%, #141416 45%, #0A0A0B 100%)",
        "gradient-accent": "linear-gradient(135deg, #C77A2D 0%, #9B5F25 100%)",
        "gradient-smoke": "linear-gradient(180deg, rgba(20,20,22,0.9) 0%, rgba(10,10,11,0.98) 100%)",
      },
      boxShadow: {
        soft: "0 10px 40px -20px rgba(0, 0, 0, 0.6)",
        card: "0 24px 60px -40px rgba(0, 0, 0, 0.7)",
        cardHover: "0 36px 80px -40px rgba(0, 0, 0, 0.8)",
        glow: "0 0 36px -8px rgba(199, 122, 45, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
