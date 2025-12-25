/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Helvetica', 'Arial'],
        display: ['Bungee', 'Outfit', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: []
};

