/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#fdfbf7',
          beige: '#f5f3ed',
          line: '#e7e2d9',
          text: '#3a3a3a',
          muted: '#6b6b6b',
        },
        ink: {
          DEFAULT: '#121212',
          soft: '#2b2520',
        },
        brand: {
          300: '#f0b4a8',
          500: '#d34e36',
          600: '#b33d27',
        },
        process: {
          cyan: '#3fa7cf',
          magenta: '#c8467f',
          yellow: '#e8c547',
        },
        night: {
          sky: '#17203a',
          surface: '#1a1817',
          card: '#211f1d',
          border: '#383430',
          lamp: '#f2c35a',
          text: '#f3ede2',
          muted: '#b5aea4',
        },
      },
      fontFamily: {
        heading: ['"Be Vietnam Pro"', 'sans-serif'],
        sans: ['"Montserrat"', 'sans-serif'],
        quote: ['"Montserrat"', 'sans-serif'],
        hand: ['"Birthstone"', 'cursive'],
      },
      boxShadow: {
        proof: '4px 4px 0 #121212',
        'proof-lg': '6px 6px 0 #121212',
        'proof-sm': '2px 2px 0 #121212',
        'proof-night': '4px 4px 0 #f2c35a',
      },
    },
  },
  plugins: [],
};
