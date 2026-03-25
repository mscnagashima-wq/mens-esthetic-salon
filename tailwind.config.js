/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          300: '#f5d78e',
          400: '#d4a843',
          500: '#c9952a',
          600: '#b8860b',
        },
        dark: {
          800: '#1a1a1a',
          900: '#0d0d0d',
        },
      },
    },
  },
  plugins: [],
}
