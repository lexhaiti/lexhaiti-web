import type { Config } from 'tailwindcss'
import tailwindcssAnimate from 'tailwindcss-animate'

export default {
  // Class strategy: dark: variants apply when the `.dark` class is on
  // <html> (toggled by next-themes). The previous value `['class','dark']`
  // used `dark` as a *selector* — i.e. a nonexistent `<dark>` element —
  // so every `dark:` utility silently never applied (only the static
  // `.dark` rules in globals.css fired, darkening the body but leaving
  // every `bg-white` component white).
  darkMode: 'class',
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    screens: {
      xs: '480px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      // 27" territory. A 2560px display showed 1400px of content and
      // 580px of empty margin on each side — 45% of the screen.
      '3xl': '1920px',
    },
    container: {
      center: true,
      // Pixels, not rem, and this one is deliberate.
      //
      // The gutter is layout, not type. In rem it scaled with the
      // root font, so a reader who doubled their browser's text size
      // paid 64px a side — 128px of a 375px phone, a third of the
      // screen — and the header could no longer fit, which pushed the
      // page sideways. Measured: 461px of content in a 375px viewport,
      // WCAG 1.4.4 failed by the spacing rather than by the text.
      //
      // 32px renders identically to the old 2rem at the default font
      // size, so nothing moves for most readers; it simply stops
      // growing when the text does. Everything that carries type
      // stays in rem — see the fluid root in globals.css.
      padding: '32px',
      // No `screens` here any more. Every entry would become a
      // `@media (min-width: <value>) { max-width: <value> }` step in
      // Tailwind v4's compat layer, and steps are exactly what the
      // page is not supposed to have: the old '2xl': '1400px' froze
      // the content at 1400px from 1400 all the way to 1920, so a
      // 14" laptop showed the same column as a 13" one with 100px
      // more margin, and then the width jumped 232px at once.
      // The single cap now lives unlayered in globals.css.
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        'foreground-secondary': 'hsl(var(--foreground-secondary))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        teal: {
          DEFAULT: 'hsl(var(--teal))',
          foreground: 'hsl(var(--teal-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
        navy: {
          dark: 'hsl(var(--navy-dark))',
        },
        // Status and annotation: drafts, unreviewed Kreyol, editorial
        // notices. Never an action — that is navy's job — and never an
        // error, which is red. See docs/DESIGN_SYSTEM.md.
        gold: {
          DEFAULT: 'hsl(var(--gold))',
          surface: 'hsl(var(--gold-surface))',
          border: 'hsl(var(--gold-border))',
          // Gold for a surface that is dark in BOTH themes — the navy
          // header, the navy hero bands, the footer. It does not flip,
          // because those surfaces do not. `gold` itself measured
          // 2.4:1 on the navy /soutenir band in the light theme, where
          // this measures 8.79:1.
          // (`gold.light` stood here and had zero users across the
          // whole codebase, with the same near-white value in both
          // themes — it would have been invisible the first time
          // anyone used it in the dark.)
          ondark: 'hsl(var(--gold-ondark))',
        },
        // Brand: Haitian flag red, and the only red on the site.
        // `national` is the flag itself and stays a fixed hex in both
        // themes — marks, fills, the wordmark. `national-text` is the
        // theme-aware value for type, because #D21034 measures 3.46:1
        // on the dark card and cannot carry a sentence there.
        // See docs/DESIGN_SYSTEM.md.
        national: {
          DEFAULT: '#D21034',
          text: 'hsl(var(--national-text))',
          surface: 'hsl(var(--national-surface))',
          border: 'hsl(var(--national-border))',
          // The flag red for those same permanently dark surfaces, and
          // the very variable the dark theme's `--national-text` now
          // points at: one definition, two names, nothing to drift.
          // It was a loose `#EE5F79` here — 2/255 away from the HSL
          // triple it was meant to match, which is invisible to the
          // eye and exactly how a palette comes apart.
          // Three call sites, not the nine this comment used to claim.
          ondark: 'hsl(var(--national-ondark))',
        },
        // Ayiti Dijital surface used for status and annotation. Replaces the
        // traffic-light green most legal sites reach for.
        band: 'hsl(var(--band))',
        // Sits on a band, never directly on the page.
        panel: 'hsl(var(--panel))',
        lavender: {
          DEFAULT: 'hsl(var(--lavender))',
          foreground: 'hsl(var(--lavender-foreground))',
        },
        ground: 'hsl(var(--ground))',
        header: 'hsl(var(--header))',
      },
      // --radius is 0. The old calc(-2px)/calc(-4px) steps would resolve to
      // negative lengths, so every step now pins to the token itself.
      borderRadius: {
        lg: 'var(--radius)',
        md: 'var(--radius)',
        sm: 'var(--radius)',
      },
      // Six steps, not seventeen. The site rendered eleven different
      // sizes on the landing page alone, eight of them between 11 and
      // 18px in one-pixel increments — a collection, not a scale.
      //   12 / 14 / 16 / 20 / 28 / 40
      // `lg` and `xl` both land on 20, `2xl` and `3xl` both on 28: two
      // names for one step is the price of having a step at all. The
      // three display sizes above the ladder (48, 60, 72) are untouched;
      // a page title cannot live inside a text scale.
      // Line heights come with each step because overriding fontSize
      // without them drops Tailwind's defaults and every block inherits
      // its parent's leading.
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.25rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.75rem', { lineHeight: '2.25rem' }],
        '3xl': ['1.75rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.5rem', { lineHeight: '2.75rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
      },
      fontFamily: {
        // CSS variables set by next/font in app/layout.tsx — see
        // ``dmSans`` and ``sourceSerif4`` declarations there. Falls
        // back to the literal family names so the previous
        // ``@import url(...)`` path still works during transition or
        // if a future build skips the next/font wrap.
        sans: [
          'var(--font-albert-sans)',
          'Albert Sans',
          'system-ui',
          'sans-serif',
        ],
        serif: [
          'var(--font-source-serif-4)',
          'Source Serif 4',
          'Georgia',
          'serif',
        ],
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(20px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'slide-in-right': 'slide-in-right 0.4s ease-out forwards',
        'scale-in': 'scale-in 0.3s ease-out forwards',
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        card: 'var(--shadow-card)',
        elevated: 'var(--shadow-elevated)',
        row: 'var(--shadow-row)',
        'row-open': 'var(--shadow-row-open)',
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config
