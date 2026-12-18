/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: { 50: '#fdfdf8', 100: '#f6f6ec', 200: '#eae9d5', 300: '#dcd9bb' },
        // primary green
        leaf: { 100: '#e3f3e8', 200: '#c4e5cf', 300: '#94ceaa', 400: '#5daf80', 500: '#2e8a56', 600: '#1e6b42' },
        gold: { 300: '#e8d29b', 400: '#d9b86c', 500: '#c49a45', 600: '#a17a2e', 700: '#7d5d22' },
        // soft mint companion
        sage: { 100: '#e5f5f0', 200: '#cbeadf', 300: '#a0d6c6', 400: '#6cbca6', 500: '#3d9983', 600: '#2a7766' },
        // deep forest for text and overlays
        forest: { 700: '#1f4a39', 800: '#163829', 900: '#0c2419' },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(22, 56, 41, 0.12), inset 0 1px 0 rgba(255,255,255,0.5)',
        glow: '0 0 40px rgba(46, 138, 86, 0.35)',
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
