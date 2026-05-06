/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#f04444',
          blue: '#2f6bff',
          charcoal: '#0d0f14',
          cream: '#f6f1e9',
          gold: '#f0be67',
        },
      },
      boxShadow: {
        glow: '0 0 35px rgba(240, 68, 68, 0.35)',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}

