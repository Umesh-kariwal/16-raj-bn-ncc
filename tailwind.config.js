export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#FAF9F6",
        surface: "#FFFFFF",
        ncc: {
          navy: "#0C1E36",
          navyDark: "#071324",
          red: "#8B0000",
          redDark: "#660000",
          brass: "#B89758",
          brassLight: "#D4B87B",
          brassDark: "#8C6E35",
          olive: "#4A5546",
          border: "#E5E2D9",
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'Cambria', 'Times New Roman', 'serif']
      }
    },
  },
  plugins: [],
}
