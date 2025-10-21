/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Georgia', 'Times New Roman', 'serif'],
        'sans': ['Inter', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        'petrol': {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#1e3a5f',
          900: '#0f172a',
          950: '#020617',
        },
        'luxury-gold': {
          50: '#fffbeb',
          100: '#fef7e6',
          200: '#fdecc8',
          300: '#fbd89d',
          400: '#f8c572',
          500: '#CBA472',
          600: '#B8956A',
          700: '#A58662',
          800: '#92775A',
          900: '#7F6852',
        }
      }
    },
  },
  plugins: [],
};
