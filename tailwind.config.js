/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon': '#1be6ff',
        'neon-dark': '#0fb8d4',
        'bg-dark': '#0a0e1a',
        'bg-darker': '#050810',
        'glass': 'rgba(15, 20, 35, 0.6)',
        'text-primary': '#ffffff',
        'text-secondary': '#b8c5d6',
        'text-muted': '#6b7a8f',
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'monospace'],
        'inter': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 30px rgba(27, 230, 255, 0.5)',
        'neon-intense': '0 0 60px rgba(27, 230, 255, 0.8), 0 0 120px rgba(27, 230, 255, 0.4)',
        'glass': '0 8px 32px 0 rgba(27, 230, 255, 0.1)',
      },
      backdropBlur: {
        'glass': '20px',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { 
            textShadow: '0 0 30px rgba(27, 230, 255, 0.5)',
            boxShadow: '0 0 30px rgba(27, 230, 255, 0.5)'
          },
          '50%': { 
            textShadow: '0 0 80px rgba(27, 230, 255, 1), 0 0 160px rgba(27, 230, 255, 0.6)',
            boxShadow: '0 0 60px rgba(27, 230, 255, 0.8), 0 0 120px rgba(27, 230, 255, 0.4)'
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}

