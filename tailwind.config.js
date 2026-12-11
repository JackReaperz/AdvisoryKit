/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          crimson: '#be123c',
          crimsonDark: '#9f1239',
          emerald: '#047857',
          emeraldDark: '#065f46',
          slate: '#0f172a',
        },
      },
    },
  },
  plugins: [],
};
