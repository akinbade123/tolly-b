/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#173F2A', 900: '#0F2B1C', 800: '#173F2A', 700: '#285B3B', 600: '#346E4A', 100: '#DCE7DF' },
        pine: '#285B3B',
        cream: { DEFAULT: '#F7F3E9', 50: '#FBF9F3', 200: '#EFE8D8', 300: '#E4DAC4' },
        gold: { DEFAULT: '#D99A35', 400: '#E3AE57', 600: '#B97E22', 100: '#F6E6C8' },
        terracotta: { DEFAULT: '#C66A3D', 700: '#9E4E27', 100: '#F4DDD1' },
        charcoal: { DEFAULT: '#252923', 600: '#4A5047', 500: '#6B7167' },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'], // editorial serif, optical sizing
        sans: ['"DM Sans"', 'ui-sans-serif', 'sans-serif'], // body & UI
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'], // badges, codes, counters
      },
      // Type scale: [size, { lineHeight, letterSpacing }]. Headings tighten as they grow.
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.5' }],
        sm: ['0.875rem', { lineHeight: '1.55' }],
        base: ['1rem', { lineHeight: '1.65' }],
        lg: ['1.125rem', { lineHeight: '1.6' }],
        xl: ['1.3125rem', { lineHeight: '1.35', letterSpacing: '-0.005em' }],
        '2xl': ['1.5625rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        '3xl': ['1.9375rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        '4xl': ['2.4375rem', { lineHeight: '1.12', letterSpacing: '-0.025em' }],
        '5xl': ['3.125rem', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        '6xl': ['3.875rem', { lineHeight: '1.05', letterSpacing: '-0.035em' }],
      },
      // Display headings: tight leading + negative tracking. Use with arbitrary sizes (e.g. lg:text-[44px]).
      lineHeight: {
        display: '1.05', // hero & page titles
        heading: '1.12', // section headings
      },
      letterSpacing: {
        display: '-0.035em',
        heading: '-0.025em',
        tight: '-0.02em',
        label: '0.1em', // uppercase kickers, badges, table headers
      },
      boxShadow: {
        soft: '0 1px 2px rgba(23,63,42,0.04), 0 8px 24px -12px rgba(23,63,42,0.18)',
        lift: '0 2px 4px rgba(23,63,42,0.05), 0 18px 40px -18px rgba(23,63,42,0.35)',
      },
      maxWidth: { site: '1320px' },
      keyframes: {
        'slide-in': { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
        'slide-in-left': { from: { transform: 'translateX(-100%)' }, to: { transform: 'translateX(0)' } },
        'fade-in': { from: { opacity: 0 }, to: { opacity: 1 } },
        'fade-up': { from: { opacity: 0, transform: 'translateY(8px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        'slide-in': 'slide-in 0.3s cubic-bezier(0.22,1,0.36,1)',
        'slide-in-left': 'slide-in-left 0.3s cubic-bezier(0.22,1,0.36,1)',
        'fade-in': 'fade-in 0.2s ease-out',
        'fade-up': 'fade-up 0.35s ease-out',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
