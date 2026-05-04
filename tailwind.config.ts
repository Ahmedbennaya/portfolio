import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1400px" }
    },
    extend: {
      colors: {
        background: "#05050a",
        foreground: "#f5f5f5",
        accent: {
          DEFAULT: "#ff2a3d",
          glow: "#ff4d5e",
          dark: "#7a0010"
        },
        surface: {
          DEFAULT: "rgba(255,255,255,0.04)",
          border: "rgba(255,255,255,0.08)"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-orbitron)", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(255,42,61,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,42,61,0.08) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(ellipse at top, rgba(255,42,61,0.18), transparent 60%)"
      },
      boxShadow: {
        "glow-red": "0 0 40px rgba(255,42,61,0.35)",
        "glow-soft": "0 0 80px rgba(255,42,61,0.15)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255,42,61,0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(255,42,61,0.8)" }
        },
        spotlight: {
          "0%": { opacity: "0", transform: "translate(-72%, -62%) scale(0.5)" },
          "100%": { opacity: "1", transform: "translate(-50%, -40%) scale(1)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        scan: "scan 4s linear infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        spotlight: "spotlight 2s ease 0.5s 1 forwards"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
