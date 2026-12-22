/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: { 50: '#fffdf9', 100: '#fbf6ee', 200: '#f4ead9', 300: '#eadbc2' },
        blush: { 100: '#fbe9ec', 200: '#f6d3da', 300: '#eeb4c1', 400: '#e08fa3', 500: '#c96a83', 600: '#a84d66' },
        gold: { 300: '#e8d29b', 400: '#d9b86c', 500: '#c49a45', 600: '#a17a2e', 700: '#7d5d22' },
        sage: { 100: '#e6f2ec', 200: '#cfe6db', 300: '#a9d2bf', 400: '#7fb79f', 500: '#5a957d', 600: '#3f7360' },
        cocoa: { 700: '#4a3528', 800: '#33241b', 900: '#1f1510' },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Amiri', 'serif'],
        serif: ['"Cormorant Garamond"', 'Amiri', 'serif'],
        sans: ['Inter', 'Tajawal', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', '"Aref Ruqaa"', 'cursive'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(74, 53, 40, 0.12), inset 0 1px 0 rgba(255,255,255,0.5)',
        glow: '0 0 40px rgba(217, 184, 108, 0.35)',
      },
      keyframes: {
        kenburns: {
          '0%': { transform: 'scale(1) translate(0,0)' },
          '100%': { transform: 'scale(1.15) translate(-2%, -2%)' },
        },
        blob: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(30px,-50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px,20px) scale(0.92)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        kenburns: 'kenburns 24s ease-in-out infinite alternate',
        blob: 'blob 14s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
