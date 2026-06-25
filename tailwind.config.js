/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFFBF5",
        brand: {
          50: "#FFF1EE",
          100: "#FFE2DB",
          200: "#FFC6B8",
          300: "#FFA08A",
          400: "#FF7E63",
          500: "#FF6B5C",
          600: "#F0503D",
          700: "#C83C2B",
          800: "#9E3024",
          900: "#7E2A21",
        },
      },
      fontFamily: {
        sans: ["Nunito", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 28px -10px rgba(200, 60, 43, 0.22)",
      },
    },
  },
  plugins: [],
};
