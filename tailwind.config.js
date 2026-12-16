/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        carbon: '#0b0b0d',
        steel: '#16161a',
        crimson: {
          DEFAULT: '#e0142e',
          bright: '#ff2740',
          soft: '#ff5c6e',
          dim: '#8f0d1f',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 14s linear infinite',
      },
    },
  },
  plugins: [],
};
