export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#FAF8F2",
        ivory: "#F7F4EC",
        forest: {
          DEFAULT: "#17251F",
          dark: "#111C17",
          light: "#24352B",
        },
        olive: {
          DEFAULT: "#66705A",
          dark: "#4B5342",
          light: "#747A62",
        },
        brass: {
          DEFAULT: "#A88A52",
          light: "#B39A68",
          dark: "#927744",
        },
        burgundy: "#5A2528",
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'Cambria', 'Times New Roman', 'serif']
      }
    },
  },
  plugins: [],
}
