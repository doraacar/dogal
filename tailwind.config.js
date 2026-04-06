/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'forest': {
          DEFAULT: '#1a6e38',
          dark: '#145028',
          light: '#228b4a',
        },
        'lime': {
          DEFAULT: '#9ac43c',
          light: '#b5d966',
          pale: '#d4e89d',
        },
        'sunshine': {
          DEFAULT: '#f5c711',
          light: '#f7d84a',
          pale: '#fef3d0',
        },
        'earth': {
          DEFAULT: '#8b6f47',
          light: '#a38964',
        }
      },
      fontFamily: {
        'barlow': ['Barlow', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
