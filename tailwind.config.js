/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        netflix: {
          red: '#E50914',
          black: '#141414',
          gray: '#303030', // For cards/hover
          light: '#e5e5e5',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Or similar modern font
      },
      backgroundImage: {
        'gradient-to-b': 'linear-gradient(to bottom, rgba(20,20,20,0) 0%, rgba(20,20,20,1) 100%)',
      }
    },
  },
  plugins: [],
}
