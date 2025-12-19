/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#3b82f6',
        success: '#22c55e',
      },
    },
  },
  plugins: [],
}
