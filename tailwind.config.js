/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#A020F0',
          pink: '#FF4B8B',
          orange: '#FF8A00',
          green: '#00A03E',
        },
      },
    },
  },
  plugins: [],
}





