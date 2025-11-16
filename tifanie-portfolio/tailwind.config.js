/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          primary: '#7C3AED',
          600: '#7C3AED',
          700: '#6D28D9',
        },
        pink: {
          light: '#FCE7F3',
          50: '#FDF2F8',
          100: '#FCE7F3',
          200: '#FBCFE8',
        }
      },
    },
  },
  plugins: [],
}
