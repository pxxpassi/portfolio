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
        cream: "#FAF6EF",
        peach: "#F4A96A",
        "peach-light": "#FDD5A8",
        "peach-pale": "#FEECD3",
        sky: "#89C4E1",
        "sky-light": "#C5E3F0",
        "sky-pale": "#E3F2F9",
        navy: "#1B3A5C",
        "navy-mid": "#2C5282",
        "navy-light": "#4A7FA5",
        "off-white": "#FFFDF8",
        "warm-white": "#FFF8F0",
      },
      fontFamily: {
        display: ["var(--font-display)", "cursive"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "float": "float 3s ease-in-out infinite",
        "float-slow": "float 5s ease-in-out infinite",
        "float-fast": "float 2s ease-in-out infinite",
        "wiggle": "wiggle 1s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "bounce-slow": "bounce 2s infinite",
        "twinkle": "twinkle 2s ease-in-out infinite",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "slide-in-left": "slideInLeft 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "pop-in": "popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards",
        "marquee": "marquee 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(0.85)" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          from: { opacity: "0", transform: "translateX(-30px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        popIn: {
          from: { opacity: "0", transform: "scale(0.8)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      backgroundImage: {
        "dot-pattern": "radial-gradient(circle, #F4A96A22 1px, transparent 1px)",
        "star-pattern": "radial-gradient(circle, #89C4E133 2px, transparent 2px)",
      },
      backgroundSize: {
        "dot-sm": "20px 20px",
        "dot-md": "30px 30px",
        "star-md": "40px 40px",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        "sticker": "3px 3px 0px #1B3A5C",
        "sticker-sm": "2px 2px 0px #1B3A5C",
        "sticker-lg": "5px 5px 0px #1B3A5C",
        "soft": "0 8px 32px rgba(27, 58, 92, 0.12)",
        "glow-peach": "0 0 20px rgba(244, 169, 106, 0.4)",
        "glow-sky": "0 0 20px rgba(137, 196, 225, 0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
