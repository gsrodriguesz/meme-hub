/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bungee"', 'cursive'],
        body: ['"Nunito"', 'sans-serif'],
      },
      colors: {
        meme: {
          dark: '#0a0a0f',
          darker: '#06060a',
          surface: '#12121a',
          card: '#1a1a2e',
          green: '#00ff41',
          pink: '#ff007f',
          cyan: '#00d4ff',
          yellow: '#ffd700',
          text: '#f0f0f0',
          'text-muted': '#888899',
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
        'pulse-glow': 'pulseGlow 2s infinite alternate',
        float: 'float 3s infinite ease-in-out',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 255, 65, 0.2), 0 0 10px rgba(0, 255, 65, 0.1)' },
          '100%': { boxShadow: '0 0 15px rgba(0, 255, 65, 0.4), 0 0 30px rgba(0, 255, 65, 0.2)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
