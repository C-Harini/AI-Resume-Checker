/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: 'rgba(255,255,255,0.04)',
        'surface-hover': 'rgba(255,255,255,0.07)',
        primary: '#6EE7B7',
        'primary-dim': '#34D399',
        accent: '#818CF8',
        'accent-dim': '#6366F1',
        danger: '#F87171',
        warn: '#FCD34D',
      },
      fontFamily: {
        display: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        glow: '0 0 20px rgba(110,231,183,0.15)',
        'glow-accent': '0 0 20px rgba(129,140,248,0.2)',
        card: '0 4px 32px rgba(0,0,0,0.4)',
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'fade-up': 'fadeUp 0.5s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'dash': 'dash 1.5s ease-in-out forwards',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(16px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        dash: {
          from: { strokeDashoffset: '502' },
          to: { strokeDashoffset: 'var(--dash-offset)' },
        },
      },
    },
  },
  plugins: [],
};
