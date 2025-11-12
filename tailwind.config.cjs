/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {},
  },
  // Development convenience: generate utilities used only in @apply
  safelist: [
    { pattern: /.*/ },
  ],
  plugins: [],
}
