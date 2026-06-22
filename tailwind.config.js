/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#000000',
        card: '#151515',
        'card-dark': '#101010',
        border: '#2A2A2A',
        'primary-red': '#FF4D4D',
        'primary-red-hover': '#FF3B3B',
        'text-white': '#FFFFFF',
        'text-gray': '#B5B5B5',
        'accent-blue': '#2D5BFF',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'red-glow': '0 0 20px rgba(255, 77, 77, 0.3)',
        'blue-glow': '0 0 30px rgba(45, 91, 255, 0.4)',
        'card-hover': '0 8px 30px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
