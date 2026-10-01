/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ncc: {
          navy: "#0a192f",
          darkNavy: "#060d19",
          deepRed: "#8b0000",
          crimson: "#991b1b",
          lightBlue: "#0284c7",
          skyBlue: "#38bdf8",
          gold: "#d97706",
          goldLight: "#f59e0b",
          parchment: "#f8fafc",
          khaki: "#e2e8f0"
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif']
      }
    },
  },
  plugins: [],
}
