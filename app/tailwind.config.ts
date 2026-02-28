import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        gold: {
          DEFAULT: "hsl(var(--gold))",
          light: "hsl(var(--gold-light))",
          dark: "hsl(var(--gold-dark))",
        },
        forest: {
          DEFAULT: "hsl(var(--forest))",
          light: "hsl(var(--forest-light))",
        },
        cream: {
          DEFAULT: "hsl(var(--cream))",
          dark: "hsl(var(--cream-dark))",
        },
        urgent: {
          DEFAULT: "hsl(var(--urgent))",
          light: "hsl(var(--urgent-light))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.8s ease-out forwards",
        "fade-in": "fade-in 0.6s ease-out forwards",
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': 'hsl(160 25% 14%)',
            '--tw-prose-headings': 'hsl(160 25% 14%)',
            '--tw-prose-lead': 'hsl(160 10% 35%)',
            '--tw-prose-bold': 'hsl(160 25% 14%)',
            '--tw-prose-counters': 'hsl(38 70% 45%)',
            '--tw-prose-bullets': 'hsl(38 70% 55%)',
            '--tw-prose-hr': 'hsl(40 20% 85%)',
            '--tw-prose-quotes': 'hsl(160 25% 20%)',
            '--tw-prose-quote-borders': 'hsl(38 70% 55%)',
            '--tw-prose-links': 'hsl(38 70% 40%)',
            maxWidth: '72ch',
            fontSize: '1.075rem',
            lineHeight: '1.85',
            'h1, h2, h3, h4, h5, h6': {
              fontFamily: '"Playfair Display", serif',
              fontWeight: '600',
            },
            'p, li, td, th, blockquote': {
              fontFamily: '"DM Sans", sans-serif',
            },
            h2: {
              fontSize: '1.6rem',
              marginTop: '3rem',
              marginBottom: '1.25rem',
              lineHeight: '1.3',
              letterSpacing: '-0.01em',
            },
            h3: {
              fontSize: '1.3rem',
              marginTop: '2.25rem',
              marginBottom: '0.75rem',
              lineHeight: '1.35',
            },
            p: {
              marginTop: '1.25em',
              marginBottom: '1.25em',
            },
            blockquote: {
              fontStyle: 'normal',
              fontWeight: '400',
              borderLeftWidth: '3px',
              borderLeftColor: 'hsl(38 70% 55%)',
              backgroundColor: 'hsl(40 30% 95%)',
              borderRadius: '0 0.5rem 0.5rem 0',
              padding: '1.25rem 1.5rem',
              marginTop: '2rem',
              marginBottom: '2rem',
            },
            'blockquote p': {
              marginTop: '0',
              marginBottom: '0',
              color: 'hsl(160 20% 25%)',
              lineHeight: '1.7',
            },
            'blockquote p::before': {
              content: 'none',
            },
            'blockquote p::after': {
              content: 'none',
            },
            hr: {
              borderColor: 'transparent',
              borderTopWidth: '0',
              marginTop: '3rem',
              marginBottom: '3rem',
              height: '1px',
              backgroundImage: 'linear-gradient(to right, transparent, hsl(38 70% 55% / 0.4), transparent)',
            },
            ul: {
              marginTop: '1rem',
              marginBottom: '1rem',
            },
            'ul > li': {
              paddingLeft: '0.5rem',
              marginTop: '0.5em',
              marginBottom: '0.5em',
            },
            ol: {
              marginTop: '1rem',
              marginBottom: '1rem',
            },
            'ol > li': {
              paddingLeft: '0.5rem',
              marginTop: '0.5em',
              marginBottom: '0.5em',
            },
            strong: {
              fontWeight: '600',
              color: 'hsl(160 25% 14%)',
            },
            em: {
              color: 'hsl(160 20% 30%)',
            },
            a: {
              color: 'hsl(38 70% 40%)',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              textDecorationColor: 'hsl(38 70% 55% / 0.4)',
              fontWeight: '500',
              '&:hover': {
                color: 'hsl(38 70% 30%)',
                textDecorationColor: 'hsl(38 70% 55%)',
              },
            },
          },
        },
      }),
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
