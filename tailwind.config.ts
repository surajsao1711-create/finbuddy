import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      colors: {
        surface: {
          DEFAULT: "#faf8ff",
          dim: "#d2d9f4",
          bright: "#faf8ff",
          container: {
            lowest: "#ffffff",
            low: "#f2f3ff",
            DEFAULT: "#eaedff",
            high: "#e2e7ff",
            highest: "#dae2fd",
          },
          variant: "#dae2fd",
          tint: "#006c49",
        },
        primary: {
          DEFAULT: "#006c49",
          container: "#10b981",
          fixed: {
            DEFAULT: "#6ffbbe",
            dim: "#4edea3",
          },
        },
        secondary: {
          DEFAULT: "#00668a",
          container: "#40c2fd",
          fixed: {
            DEFAULT: "#c4e7ff",
            dim: "#7bd0ff",
          },
        },
        tertiary: {
          DEFAULT: "#795900",
          container: "#ce9a00",
          fixed: {
            DEFAULT: "#ffdf9f",
            dim: "#f9bd22",
          },
        },
        error: {
          DEFAULT: "#ba1a1a",
          container: "#ffdad6",
        },
        on: {
          surface: {
            DEFAULT: "#131b2e",
            variant: "#3c4a42",
          },
          primary: {
            DEFAULT: "#ffffff",
            container: "#00422b",
            fixed: "#002113",
            "fixed-variant": "#005236",
          },
          secondary: {
            DEFAULT: "#ffffff",
            container: "#004d6a",
            fixed: "#001e2c",
            "fixed-variant": "#004c69",
          },
          tertiary: {
            DEFAULT: "#ffffff",
            container: "#4a3500",
            fixed: "#261a00",
            "fixed-variant": "#5c4300",
          },
          error: {
            DEFAULT: "#ffffff",
            container: "#93000a",
          },
          background: "#131b2e",
        },
        inverse: {
          surface: "#283044",
          "on-surface": "#eef0ff",
          primary: "#4edea3",
        },
        outline: {
          DEFAULT: "#6c7a71",
          variant: "#bbcabf",
        },
        background: "#faf8ff",
        // Simplified aliases for common use
        emerald: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ffbbe",
          400: "#4edea3",
          500: "#10b981",
          600: "#006c49",
          700: "#005236",
          800: "#00422b",
          900: "#002113",
        },
        sky: {
          50: "#f0f9ff",
          100: "#c4e7ff",
          200: "#7bd0ff",
          300: "#40c2fd",
          400: "#38bdf8",
          500: "#00668a",
          600: "#004d6a",
          700: "#004c69",
          800: "#001e2c",
        },
        amber: {
          50: "#fffbeb",
          100: "#ffdf9f",
          200: "#f9bd22",
          300: "#fbbf24",
          400: "#ce9a00",
          500: "#795900",
          600: "#5c4300",
          700: "#4a3500",
          800: "#261a00",
        },
        navy: {
          DEFAULT: "#0f172a",
          50: "#eef0ff",
          100: "#dae2fd",
          200: "#d2d9f4",
          300: "#283044",
          400: "#131b2e",
        },
      },
      borderRadius: {
        sm: "0.5rem",
        DEFAULT: "1rem",
        md: "1.5rem",
        lg: "2rem",
        xl: "3rem",
        full: "9999px",
      },
      spacing: {
        "unit": "4px",
        "xs": "4px",
        "sm-space": "8px",
        "md-space": "16px",
        "lg-space": "24px",
        "xl-space": "32px",
        "gutter": "16px",
        "margin-mobile": "20px",
        "margin-desktop": "40px",
      },
      boxShadow: {
        glass: "0 20px 40px rgba(15, 23, 42, 0.05)",
        "glass-lg": "0 30px 60px rgba(15, 23, 42, 0.08)",
        emerald: "0 20px 40px rgba(16, 185, 129, 0.1)",
        sky: "0 20px 40px rgba(56, 189, 248, 0.1)",
        card: "0 4px 20px rgba(15, 23, 42, 0.04)",
      },
      backdropBlur: {
        glass: "20px",
        "glass-lg": "40px",
      },
      animation: {
        "float": "float 3s ease-in-out infinite",
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
        "slide-up": "slide-up 0.3s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "bounce-in": "bounce-in 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        "shimmer": "shimmer 2s infinite linear",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        "slide-up": {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "bounce-in": {
          "0%": { transform: "scale(0.3)", opacity: "0" },
          "50%": { transform: "scale(1.05)" },
          "70%": { transform: "scale(0.9)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
