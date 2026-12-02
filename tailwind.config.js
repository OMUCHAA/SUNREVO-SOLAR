/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f3f6f9",
          100: "#e4ebf2",
          200: "#c8d6e3",
          300: "#9db4c9",
          400: "#6b8aa7",
          500: "#4a6c8a",
          600: "#385570",
          700: "#2d455c",
          800: "#1d3448",
          900: "#10263a",
          950: "#071a2b",
        },
        solar: {
          50: "#fff9ed",
          100: "#fef0d3",
          200: "#fcdda5",
          300: "#f9c46d",
          400: "#f6ab3f",
          500: "#f2a33a",
          600: "#d9881f",
          700: "#b46a18",
          800: "#90531a",
          900: "#76451a",
        },
        sand: {
          50: "#fbf8f2",
          100: "#f5efe3",
          200: "#ebe0cc",
          300: "#dcc9a8",
        },
        leaf: {
          500: "#3a8f6b",
          600: "#2f7d5b",
          700: "#27664b",
        },
      },
      fontFamily: {
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
        display: [
          '"Space Grotesk"',
          "Manrope",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      maxWidth: {
        "8xl": "90rem",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(7,26,43,0.04), 0 12px 32px -16px rgba(7,26,43,0.18)",
        lift: "0 2px 4px rgba(7,26,43,0.05), 0 24px 48px -20px rgba(7,26,43,0.28)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slow-zoom": {
          "0%": { transform: "scale(1.04)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 0.6s ease-out both",
        "slow-zoom": "slow-zoom 1.2s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};
