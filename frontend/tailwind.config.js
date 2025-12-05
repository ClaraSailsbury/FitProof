/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep space black series
        dark: {
          900: '#0a0e1a',
          800: '#0f1420',
          700: '#1a1f2e',
          600: '#252b3d',
          500: '#2f3647',
        },
        // Neon blue series
        'neon-blue': '#00f0ff',
        'neon-blue-dark': '#0099cc',
        'neon-blue-light': '#66f3ff',
        // Electric purple series
        'electric-purple': '#b537ff',
        'electric-purple-dark': '#8e2bc8',
        'electric-purple-light': '#d07aff',
        // Status colors
        success: '#00ff88',
        warning: '#ffaa00',
        error: '#ff3366',
        info: '#00ccff',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #b537ff 0%, #00f0ff 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #8e2bc8 0%, #0099cc 100%)',
        'gradient-dark': 'linear-gradient(180deg, #0a0e1a 0%, #1a1f2e 100%)',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 240, 255, 0.5)',
        'purple': '0 0 20px rgba(181, 55, 255, 0.5)',
        'card': '0 10px 40px rgba(0, 0, 0, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
    },
  },
  plugins: [],
}

