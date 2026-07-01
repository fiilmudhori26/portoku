/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0B1020',
          primary: '#4F8CFF',
          secondary: '#7C5CFF',
          accent: '#00E5A8',
          text: '#F8FAFC',
          glass: 'rgba(255, 255, 255, 0.08)',
          'glass-border': 'rgba(255, 255, 255, 0.12)',
          // Light theme equivalents
          'light-bg': '#F1F5F9',
          'light-text': '#0F172A',
          'light-glass': 'rgba(15, 23, 42, 0.04)',
          'light-glass-border': 'rgba(15, 23, 42, 0.08)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'glow-slow': 'glow 10s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
        glow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 15px rgba(79, 140, 255, 0.15))' },
          '50%': { filter: 'drop-shadow(0 0 30px rgba(124, 92, 255, 0.3))' },
        }
      },
    },
  },
  plugins: [],
}
