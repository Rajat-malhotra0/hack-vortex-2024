/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom "Orange & Black" Palette
        orange: {
          400: '#ff914d',
          500: '#ff6600', // Vibrant Primary
          600: '#e65c00',
          700: '#cc5200',
        },
        dark: {
          950: '#050505', // Deepest Black (Background)
          900: '#0a0a0a', // Surface (Cards)
          800: '#121212', // Lighter Surface (Hover)
          700: '#1c1c1c', // Borders
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
