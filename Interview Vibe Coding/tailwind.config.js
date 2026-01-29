/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'vibe-purple': '#7C5CFF',
        'vibe-dark': '#1B0F2B',
        'vibe-pink': '#F4DDFF',
        'vibe-light': '#F8F7FF',
      },
      backgroundImage: {
        'vibe-gradient': 'linear-gradient(135deg, #1B0F2B 0%, #2D1B47 100%)',
      },
      backdropBlur: {
        'xl': '20px',
      }
    },
  },
  plugins: [],
}
