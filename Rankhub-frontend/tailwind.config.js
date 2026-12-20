/** @type {import('tailwindcss').Config} */
import forms from "@tailwindcss/forms";
import containerQueries from "@tailwindcss/container-queries";
import plugin from "tailwindcss/plugin";

const themeColor = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;
const paletteColor = (palette, shade) =>
  `rgb(var(--palette-${palette}-${shade}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "dark-primary": themeColor("primary"),
        "dark-first": themeColor("primary"),
        "dark-second": themeColor("secondary"),
        "dark-third": themeColor("tertiary"),
        "dark-rest": themeColor("secondary"),
        "winner-green": themeColor("winner"),
        "loser-red": themeColor("loser"),
        primary: themeColor("primary"),
        "background-light": themeColor("background-light"),
        "background-dark": themeColor("background"),
        "inverse-surface": themeColor("inverse-surface"),
        "on-secondary": themeColor("on-secondary"),
        error: themeColor("error"),
        "on-primary-fixed": themeColor("on-primary-fixed"),
        "error-container": themeColor("error-container"),
        "on-primary": themeColor("on-primary"),
        "surface-container-highest": themeColor("surface-container-highest"),
        "surface-container": themeColor("surface-container"),
        "secondary-fixed-dim": themeColor("secondary-fixed-dim"),
        "tertiary-container": themeColor("tertiary"),
        "primary-fixed": themeColor("primary"),
        "surface-variant": themeColor("surface-container-high"),
        "secondary-fixed": themeColor("secondary"),
        "surface-bright": themeColor("surface-bright"),
        "on-tertiary-container": themeColor("on-tertiary"),
        "surface-dim": themeColor("surface-dim"),
        "on-tertiary-fixed-variant": themeColor("on-tertiary-fixed-variant"),
        "tertiary-fixed-dim": themeColor("tertiary-fixed-dim"),
        "on-background": themeColor("on-surface"),
        surface: themeColor("surface"),
        "on-primary-fixed-variant": themeColor("on-primary-fixed-variant"),
        "on-surface": themeColor("on-surface"),
        "inverse-on-surface": themeColor("inverse-on-surface"),
        "on-tertiary": themeColor("on-tertiary"),
        "outline-variant": `rgb(var(--color-outline-variant) / calc(var(--color-outline-variant-opacity) * <alpha-value>))`,
        "tertiary-fixed": themeColor("tertiary"),
        "on-primary-container": themeColor("on-primary"),
        "surface-tint": themeColor("primary"),
        tertiary: themeColor("tertiary"),
        "on-error": themeColor("on-error"),
        "on-error-container": themeColor("on-error-container"),
        "surface-container-low": themeColor("surface-container-low"),
        "inverse-primary": themeColor("inverse-primary"),
        "on-secondary-container": themeColor("on-secondary-container"),
        secondary: themeColor("secondary"),
        "primary-fixed-dim": themeColor("primary-fixed-dim"),
        "on-secondary-fixed-variant": themeColor("on-secondary-fixed-variant"),
        "on-secondary-fixed": themeColor("on-secondary"),
        background: themeColor("background"),
        "on-tertiary-fixed": themeColor("on-tertiary"),
        "secondary-container": themeColor("secondary-container"),
        "primary-container": themeColor("primary"),
        outline: themeColor("outline"),
        "surface-container-high": themeColor("surface-container-high"),
        "surface-container-lowest": themeColor("surface-container-lowest"),
        "on-surface-variant": themeColor("on-surface-variant"),
        "surface-modal": themeColor("surface-modal"),
        success: themeColor("winner"),
        warning: themeColor("warning"),
        info: themeColor("info"),
        slate: {
          100: paletteColor("slate", 100),
          200: paletteColor("slate", 200),
          300: paletteColor("slate", 300),
          400: paletteColor("slate", 400),
          500: paletteColor("slate", 500),
          700: paletteColor("slate", 700),
          800: paletteColor("slate", 800),
          900: paletteColor("slate", 900),
          950: paletteColor("slate", 950),
        },
        gray: {
          400: paletteColor("gray", 400),
          500: paletteColor("gray", 500),
          600: paletteColor("gray", 600),
        },
        zinc: {
          300: paletteColor("zinc", 300),
          400: paletteColor("zinc", 400),
          500: paletteColor("zinc", 500),
          700: paletteColor("zinc", 700),
        },
        blue: {
          400: paletteColor("blue", 400),
          500: paletteColor("blue", 500),
        },
        emerald: {
          400: paletteColor("emerald", 400),
        },
        green: {
          400: paletteColor("green", 400),
          500: paletteColor("green", 500),
        },
        red: {
          300: paletteColor("red", 300),
          400: paletteColor("red", 400),
          500: paletteColor("red", 500),
          600: paletteColor("red", 600),
        },
        amber: {
          500: paletteColor("amber", 500),
          600: paletteColor("amber", 600),
          700: paletteColor("amber", 700),
        },
        orange: {
          400: paletteColor("orange", 400),
        },
        yellow: {
          200: paletteColor("yellow", 200),
        },
        black: paletteColor("black", "DEFAULT"),
        white: paletteColor("white", "DEFAULT"),
      },
      fontFamily: {
        display: ["Lexend", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
    },
  },
  plugins: [
    forms,
    containerQueries,
    plugin(({ addVariant }) => {
      addVariant("theme-light", '[data-theme="light"] &');
    }),
  ],
};
