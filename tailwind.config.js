/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        'mystic': {
          'black': '#000000',
          'white': '#ffffff',
          'gold': '#FFD700',
          'purple': '#4B0082',
          'dark-purple': '#2D1B69',
          'shadow-gold': '#B8860B',
          'silver': '#C0C0C0',
        },
      },
      fontFamily: {
        'special': ['Special Elite', 'monospace'],
        'poppins': ['Poppins', 'sans-serif'],
        'heading': ['Poppins', 'sans-serif'],
        'sans': ['Special Elite', 'monospace'],
        'serif': ['Special Elite', 'monospace'],
        'mono': ['Special Elite', 'monospace'],
      },
      fontSize: {
        'hero': ['4rem', { lineHeight: '1.1' }],
        'section': ['3rem', { lineHeight: '1.2' }],
        'subsection': ['1.5rem', { lineHeight: '1.3' }],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'pulse-gold': 'pulse-gold 2s ease-in-out infinite',
        'stars': 'stars 20s linear infinite',
        'loading-shine': 'loading-shine 1.5s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { textShadow: '0 0 5px #FFD700' },
          '50%': { textShadow: '0 0 20px #FFD700, 0 0 30px #FFD700' },
        },
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 5px #FFD700' },
          '50%': { boxShadow: '0 0 20px #FFD700, 0 0 30px #FFD700' },
        },
        stars: {
          'from': { transform: 'translateY(0px)' },
          'to': { transform: 'translateY(-100px)' },
        },
        'loading-shine': {
          '0%': { left: '-100%' },
          '100%': { left: '100%' },
        },
      },
      backgroundImage: {
        'mystic-gradient': 'linear-gradient(135deg, #000000, #2D1B69)',
        'gold-gradient': 'linear-gradient(135deg, #FFD700, #B8860B)',
        'stars': `radial-gradient(2px 2px at 20px 30px, #FFD700, transparent),
                  radial-gradient(2px 2px at 40px 70px, #ffffff, transparent),
                  radial-gradient(1px 1px at 90px 40px, #FFD700, transparent),
                  radial-gradient(1px 1px at 130px 80px, #ffffff, transparent),
                  radial-gradient(2px 2px at 160px 30px, #FFD700, transparent)`,
      },
      boxShadow: {
        'mystic': '0 10px 25px rgba(255, 215, 0, 0.3)',
        'gold': '0 8px 20px rgba(255, 215, 0, 0.4)',
        'glow': '0 0 20px rgba(255, 215, 0, 0.5)',
      },
    },
  },
  plugins: [],
};
