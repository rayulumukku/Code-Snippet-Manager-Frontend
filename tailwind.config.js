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
        'custom-white': '#ffffff',
        'custom-grey': '#808080',
        'custom-cement': '#c0c0c0',
        'custom-black': '#000000',
        'custom-purple': '#7E3BED',
        'custom-lime': '#C6FF34',
        'custom-orangered': '#7E3BED',
        'custom-red': '#7E3BED',
        'custom-crimson': '#7E3BED',
        // 60% Light Mode Background & Surfaces (White)
        'custom-light-bg': '#ffffff',
        'custom-light-surface': '#f5f5f7',
        'custom-light-card': '#ffffff',
        'custom-light-border': '#e4e4e7',
        // 10% Light Mode Text & Contrast (Black)
        'custom-text-main': '#000000',
        'custom-text-muted': '#52525b',
        // 60% Dark Mode Background & Surfaces (Black)
        'custom-dark-bg': '#000000',
        'custom-dark-surface': '#0a0a0a',
        'custom-dark-card': '#111111',
        'custom-dark-border': '#262626',
        // 10% Dark Mode Text & Contrast (White)
        'custom-dark-text': '#ffffff',
        'custom-dark-muted': '#a1a1aa',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['League Spartan', 'sans-serif'],
        sub: ['Poppins', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
        nav: ['Montserrat', 'sans-serif'],
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'toast-slide': {
          '0%': { opacity: '0', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-left': {
          '0%': { opacity: '0', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-up': {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fade-in 0.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-in-right': 'slide-in-right 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-left': 'slide-left 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'scale-in': 'scale-in 0.18s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'scale-up': 'scale-up 0.18s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'toast-slide': 'toast-slide 0.25s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
