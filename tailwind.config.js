/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0d0d0d',
        surface: '#141414',
        'surface-card': '#1a1a1a',
        'surface-elevated': '#222222',
        border: '#282828',
        'border-light': '#363636',
        orange: {
          DEFAULT: '#F24E1E',
          glow: 'rgba(242, 78, 30, 0.15)',
          light: '#FF6E42',
          dark: '#D43C10'
        },
        green: {
          DEFAULT: '#22c55e',
          glow: 'rgba(34, 197, 94, 0.15)'
        }
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
