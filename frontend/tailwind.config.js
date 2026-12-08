/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy': '#090B16',
        'dark-navy': '#0D1020',
        'dark-gray': '#111827',
        'gold': '#F4C20D',
        'red-accent': '#EF4438',
        'purple': '#6544C8',
        'blue': '#334BFF',
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(135deg, #090B16 0%, #0D1020 100%)',
        'gradient-accent': 'linear-gradient(135deg, #EF4438 0%, #334BFF 100%)',
      },
    },
  },
  plugins: [],
}
