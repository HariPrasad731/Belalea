/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#7FB685",
        secondary: "#F6C453",
        dark: "#1F2937"
      }
    }
  },
  plugins: []
}