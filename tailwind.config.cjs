/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        "main-bg": "#FFF8F3",
        "secondary-bg": "#FFF0E7",
        "peach-accent": "#FFB899",
        "soft-peach": "#FFD8C2",
        "coral-accent": "#F28C75",
        "apricot": "#FFCBA4",
        "white-card": "#FFFFFF",
        "primary-text": "#392C29",
        "secondary-text": "#927B72",
        "border": "#F2DCD0",
        "light-coral": "#FCE2DA",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
