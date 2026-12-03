/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    screens: {
      xs: '360px',
      mobile: '390px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
    },
    extend: {
      colors: {
        charcoal: 'rgb(var(--color-charcoal-rgb) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
          elevated: 'rgb(var(--color-surface-elevated-rgb) / <alpha-value>)',
          subtle: 'rgb(var(--color-surface-subtle-rgb) / <alpha-value>)',
        },
        ember: {
          DEFAULT: 'rgb(var(--color-ember-rgb) / <alpha-value>)',
          deep: 'rgb(var(--color-ember-deep-rgb) / <alpha-value>)',
          glow: 'rgb(var(--color-ember-glow-rgb) / <alpha-value>)',
        },
        flame: 'rgb(var(--color-flame-rgb) / <alpha-value>)',
        gold: 'rgb(var(--color-gold-rgb) / <alpha-value>)',
        ash: 'rgb(var(--color-ash-rgb) / <alpha-value>)',
        smoke: 'rgb(var(--color-smoke-rgb) / <alpha-value>)',
        stone: {
          muted: 'rgb(var(--color-stone-muted-rgb) / <alpha-value>)',
          light: 'rgb(var(--color-stone-light-rgb) / <alpha-value>)',
        },
        status: {
          success: 'rgb(var(--color-success-rgb) / <alpha-value>)',
          warning: 'rgb(var(--color-warning-rgb) / <alpha-value>)',
          danger: 'rgb(var(--color-danger-rgb) / <alpha-value>)',
          info: 'rgb(var(--color-info-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        xs: ['var(--text-xs)', { lineHeight: '1.4' }],
        sm: ['var(--text-sm)', { lineHeight: '1.5' }],
        base: ['var(--text-base)', { lineHeight: '1.6' }],
        lg: ['var(--text-lg)', { lineHeight: '1.55' }],
        xl: ['var(--text-xl)', { lineHeight: '1.4' }],
        '2xl': ['var(--text-2xl)', { lineHeight: '1.3' }],
        '3xl': ['var(--text-3xl)', { lineHeight: '1.2' }],
        '4xl': ['var(--text-4xl)', { lineHeight: '1.15' }],
        '5xl': ['var(--text-5xl)', { lineHeight: '1.1' }],
        '6xl': ['var(--text-6xl)', { lineHeight: '1.06' }],
        '7xl': ['var(--text-7xl)', { lineHeight: '1.04' }],
        '8xl': ['var(--text-8xl)', { lineHeight: '1.0' }],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        full: 'var(--radius-full)',
      },
      maxWidth: {
        'container-sm': 'var(--container-sm)',
        'container-md': 'var(--container-md)',
        'container-lg': 'var(--container-lg)',
        'container-xl': 'var(--container-xl)',
        'container-2xl': 'var(--container-2xl)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        elevated: 'var(--shadow-elevated)',
        'ember-sm': 'var(--shadow-ember-sm)',
        'ember-md': 'var(--shadow-ember-md)',
        'ember-lg': 'var(--shadow-ember-lg)',
        focus: 'var(--shadow-focus)',
      },
      transitionTimingFunction: {
        angaar: 'var(--ease-angaar)',
      },
      transitionDuration: {
        fast: '150ms',
        base: '250ms',
        slow: '500ms',
      },
      backgroundImage: {
        'ember-radial':
          'radial-gradient(circle at 50% 0%, rgba(242, 102, 10, 0.18), rgba(124, 45, 18, 0.08) 45%, transparent 72%)',
        'ember-gradient': 'linear-gradient(135deg, #FF8A1E 0%, #F2660A 55%, #C2410C 100%)',
        'surface-sheen':
          'linear-gradient(180deg, rgba(245, 245, 244, 0.04) 0%, rgba(245, 245, 244, 0) 100%)',
      },
    },
  },
  plugins: [],
};
