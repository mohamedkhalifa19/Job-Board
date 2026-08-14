import type { Config } from "tailwindcss";

// All values below are sourced directly from design.md — the single
// source of truth for HireFlow's visual design system. Do not add
// colors, spacing, or radii that aren't defined there.
const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "16px", // spacing.margin-mobile
        lg: "24px", // spacing.gutter
      },
      screens: {
        "2xl": "1280px", // spacing.container-max
      },
    },
    extend: {
      maxWidth: {
        content: "1280px",
      },
      colors: {
        surface: {
          DEFAULT: "#f8f9ff",
          dim: "#cbdbf5",
          bright: "#f8f9ff",
          "container-lowest": "#ffffff",
          "container-low": "#eff4ff",
          container: "#e5eeff",
          "container-high": "#dce9ff",
          "container-highest": "#d3e4fe",
        },
        "on-surface": "#0b1c30",
        "on-surface-variant": "#464555",
        "inverse-surface": "#213145",
        "inverse-on-surface": "#eaf1ff",
        outline: {
          DEFAULT: "#777587",
          variant: "#c7c4d8",
        },
        "surface-tint": "#4d44e3",
        primary: {
          DEFAULT: "#3525cd",
          foreground: "#ffffff",
          container: "#4f46e5",
          "on-container": "#dad7ff",
        },
        "inverse-primary": "#c3c0ff",
        secondary: {
          DEFAULT: "#0058be",
          foreground: "#ffffff",
          container: "#2170e4",
          "on-container": "#fefcff",
        },
        tertiary: {
          DEFAULT: "#005338",
          foreground: "#ffffff",
          container: "#006e4b",
          "on-container": "#67f4b7",
        },
        error: {
          DEFAULT: "#ba1a1a",
          foreground: "#ffffff",
          container: "#ffdad6",
          "on-container": "#93000a",
        },
        "primary-fixed": {
          DEFAULT: "#e2dfff",
          dim: "#c3c0ff",
          on: "#0f0069",
          "on-variant": "#3323cc",
        },
        "secondary-fixed": {
          DEFAULT: "#d8e2ff",
          dim: "#adc6ff",
          on: "#001a42",
          "on-variant": "#004395",
        },
        "tertiary-fixed": {
          DEFAULT: "#6ffbbe",
          dim: "#4edea3",
          on: "#002113",
          "on-variant": "#005236",
        },
        background: "#f8f9ff",
        "on-background": "#0b1c30",
        "surface-variant": "#d3e4fe",

        // shadcn/ui component aliases mapped onto the design.md tokens
        // above, so generated primitives (Button, Dialog, Input, ...)
        // stay on-system without a second color language.
        foreground: "#0b1c30",
        card: { DEFAULT: "#ffffff", foreground: "#0b1c30" },
        popover: { DEFAULT: "#ffffff", foreground: "#0b1c30" },
        muted: { DEFAULT: "#eff4ff", foreground: "#464555" },
        accent: { DEFAULT: "#e5eeff", foreground: "#3525cd" },
        destructive: { DEFAULT: "#ba1a1a", foreground: "#ffffff" },
        border: "#e2e8f0",
        input: "#e2e8f0",
        ring: "#3525cd",

        // Slate neutral scale + semantic status colors referenced
        // throughout design.md's component/status guidance.
        slate: {
          50: "#f8fafc",
          200: "#e2e8f0",
          500: "#64748b",
          700: "#334155",
        },
        emerald: {
          50: "#ecfdf5",
          500: "#10b981",
          700: "#047857",
        },
        amber: {
          50: "#fffbeb",
          500: "#f59e0b",
          700: "#b45309",
        },
        rose: {
          50: "#fff1f2",
          500: "#f43f5e",
          700: "#be123c",
        },
        blue: {
          50: "#eff6ff",
          700: "#1d4ed8",
        },
      },
      fontFamily: {
        heading: ["var(--font-geist)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "display-lg-mobile": ["32px", { lineHeight: "40px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-lg": ["30px", { lineHeight: "38px", letterSpacing: "-0.01em", fontWeight: "600" }],
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.05em", fontWeight: "600" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.05em", fontWeight: "500" }],
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
        "3xl": "64px",
        sidebar: "280px",
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px",
      },
      boxShadow: {
        // Level 1: cards/surfaces
        level1: "0px 1px 3px rgba(0,0,0,0.05)",
        // Level 2: overlays/popovers
        level2: "0px 10px 15px -3px rgba(0,0,0,0.1)",
        "level1-hover": "0px 4px 10px -2px rgba(0,0,0,0.08)",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
