/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'palette': {
          'cream': '#F3E2D4',
          'lavender': '#C5B0CD', 
          'teal': '#415E72',
          'dark': '#17313E',
        }
      }
    },
  },
  plugins: [],
};